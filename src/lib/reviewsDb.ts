import crypto from 'node:crypto';
import dns from 'node:dns';
import { Collection, MongoClient } from 'mongodb';

export type ReviewStatus = 'pending' | 'approved' | 'rejected';
export type ReviewSort = 'newest' | 'highest';

export interface PublicReview {
  id: string;
  name: string;
  rating: number;
  message: string;
  avatar: string | null;
  createdAt: string;
}

export interface AdminReview extends PublicReview {
  email: string;
  status: ReviewStatus;
  updatedAt: string;
}

export interface ReviewStats {
  averageRating: number;
  totalCount: number;
}

interface ReviewDocument {
  id: string;
  name: string;
  email: string;
  rating: number;
  message: string;
  avatar: string | null;
  status: ReviewStatus;
  ipHash: string;
  createdAt: string;
  updatedAt: string;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  // eslint-disable-next-line no-var
  var _reviewsIndexesEnsured: boolean | undefined;
}

async function connectWithSrvFallback(uri: string): Promise<MongoClient> {
  try {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    return await client.connect();
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (uri.startsWith('mongodb+srv://') && message.includes('querySrv')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      const retryClient = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
      return await retryClient.connect();
    }
    throw err;
  }
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not defined.');
  }

  if (!global._mongoClientPromise) {
    global._mongoClientPromise = connectWithSrvFallback(uri).catch((err) => {
      global._mongoClientPromise = undefined;
      throw err;
    });
  }

  return global._mongoClientPromise;
}

async function getReviewsCollection(): Promise<Collection<ReviewDocument>> {
  const client = await getClientPromise();
  const dbName = process.env.MONGODB_DB || 'krishjot_portfolio';
  const collection = client.db(dbName).collection<ReviewDocument>('reviews');

  if (!global._reviewsIndexesEnsured) {
    await Promise.all([
      collection.createIndex({ id: 1 }, { unique: true }),
      collection.createIndex({ status: 1, createdAt: -1 }),
      collection.createIndex({ email: 1, createdAt: -1 }),
      collection.createIndex({ ipHash: 1, createdAt: -1 }),
    ]);
    global._reviewsIndexesEnsured = true;
  }

  return collection;
}

export function hashRequester(ip: string, userAgent: string): string {
  return crypto.createHash('sha256').update(`${ip}|${userAgent}`).digest('hex');
}

function mapPublicDoc(doc: ReviewDocument): PublicReview {
  return {
    id: doc.id,
    name: doc.name,
    rating: doc.rating,
    message: doc.message,
    avatar: doc.avatar ?? null,
    createdAt: doc.createdAt,
  };
}

function mapAdminDoc(doc: ReviewDocument): AdminReview {
  return {
    ...mapPublicDoc(doc),
    email: doc.email,
    status: doc.status,
    updatedAt: doc.updatedAt,
  };
}

export async function getApprovedReviews(sort: ReviewSort = 'newest'): Promise<{
  reviews: PublicReview[];
  stats: ReviewStats;
}> {
  const collection = await getReviewsCollection();
  const sortSpec: Record<string, 1 | -1> =
    sort === 'highest' ? { rating: -1, createdAt: -1 } : { createdAt: -1 };

  const docs = await collection
    .find({ status: 'approved' }, { projection: { _id: 0, email: 0, ipHash: 0 } })
    .sort(sortSpec)
    .toArray();

  const totalCount = docs.length;
  const averageRating =
    totalCount > 0
      ? Math.round((docs.reduce((sum, d) => sum + d.rating, 0) / totalCount) * 10) / 10
      : 0;

  return {
    reviews: docs.map(mapPublicDoc),
    stats: {
      totalCount,
      averageRating,
    },
  };
}

export async function getApprovedReviewsSafe(sort: ReviewSort = 'newest'): Promise<{
  reviews: PublicReview[];
  stats: ReviewStats;
}> {
  if (!process.env.MONGODB_URI) {
    console.warn('[reviewsDb] MONGODB_URI is not set; returning empty reviews list.');
    return {
      reviews: [],
      stats: { totalCount: 0, averageRating: 0 },
    };
  }

  try {
    return await getApprovedReviews(sort);
  } catch (err) {
    console.error('[reviewsDb] Failed to load approved reviews:', err);
    return {
      reviews: [],
      stats: { totalCount: 0, averageRating: 0 },
    };
  }
}

export async function checkDuplicateOrRateLimit(params: {
  email: string;
  message: string;
  ipHash: string;
}): Promise<string | null> {
  const collection = await getReviewsCollection();
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const recentByIp = await collection.countDocuments({
    ipHash: params.ipHash,
    createdAt: { $gte: oneHourAgo },
  });

  if (recentByIp >= 5) {
    return 'Too many review submissions from your network. Please try again later.';
  }

  const normalizedEmail = params.email.trim().toLowerCase();
  const normalizedMsg = params.message.trim().toLowerCase();

  const recentByEmail = await collection
    .find({
      email: normalizedEmail,
      createdAt: { $gte: oneDayAgo },
    })
    .toArray();

  for (const doc of recentByEmail) {
    if (doc.message.trim().toLowerCase() === normalizedMsg) {
      return 'A duplicate review with the same message has already been submitted.';
    }
    if (doc.status === 'pending') {
      return 'You already have a review pending approval. Thank you for your patience!';
    }
  }

  return null;
}

export async function createPendingReview(input: {
  name: string;
  email: string;
  rating: number;
  message: string;
  avatar: string | null;
  ipHash: string;
}): Promise<AdminReview> {
  const collection = await getReviewsCollection();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  const doc: ReviewDocument = {
    id,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    rating: input.rating,
    message: input.message.trim(),
    avatar: input.avatar,
    status: 'pending',
    ipHash: input.ipHash,
    createdAt: now,
    updatedAt: now,
  };

  await collection.insertOne(doc);
  return mapAdminDoc(doc);
}

export async function getAllReviewsForAdmin(statusFilter?: ReviewStatus): Promise<{
  reviews: AdminReview[];
  counts: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
}> {
  const collection = await getReviewsCollection();

  const [allDocs, filteredDocs] = await Promise.all([
    collection.find({}, { projection: { _id: 0, status: 1 } }).toArray(),
    collection
      .find(statusFilter ? { status: statusFilter } : {}, { projection: { _id: 0, ipHash: 0 } })
      .sort({ createdAt: -1 })
      .toArray(),
  ]);

  let pending = 0;
  let approved = 0;
  let rejected = 0;
  for (const d of allDocs) {
    if (d.status === 'pending') pending++;
    else if (d.status === 'approved') approved++;
    else if (d.status === 'rejected') rejected++;
  }

  return {
    reviews: filteredDocs.map(mapAdminDoc),
    counts: {
      total: allDocs.length,
      pending,
      approved,
      rejected,
    },
  };
}

export async function updateReviewById(
  id: string,
  updates: {
    name?: string;
    rating?: number;
    message?: string;
    status?: ReviewStatus;
  }
): Promise<AdminReview | null> {
  const collection = await getReviewsCollection();
  const existing = await collection.findOne({ id });
  if (!existing) return null;

  const nextFields: Partial<ReviewDocument> = {
    updatedAt: new Date().toISOString(),
  };

  if (updates.name !== undefined) nextFields.name = updates.name.trim();
  if (updates.rating !== undefined) nextFields.rating = updates.rating;
  if (updates.message !== undefined) nextFields.message = updates.message.trim();
  if (updates.status !== undefined) nextFields.status = updates.status;

  await collection.updateOne({ id }, { $set: nextFields });

  return mapAdminDoc({
    ...existing,
    ...nextFields,
  });
}

export async function deleteReviewById(id: string): Promise<boolean> {
  const collection = await getReviewsCollection();
  const result = await collection.deleteOne({ id });
  return result.deletedCount > 0;
}
