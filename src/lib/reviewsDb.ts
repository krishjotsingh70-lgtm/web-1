import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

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

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'reviews.db');

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      message TEXT NOT NULL,
      avatar TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      ip_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_reviews_status_created ON reviews (status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_reviews_email_created ON reviews (email, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_reviews_ip_created ON reviews (ip_hash, created_at DESC);
  `);

  dbInstance = db;
  return db;
}

export function hashRequester(ip: string, userAgent: string): string {
  return crypto.createHash('sha256').update(`${ip}|${userAgent}`).digest('hex');
}

function mapPublicRow(row: Record<string, unknown>): PublicReview {
  return {
    id: String(row.id),
    name: String(row.name),
    rating: Number(row.rating),
    message: String(row.message),
    avatar: row.avatar ? String(row.avatar) : null,
    createdAt: String(row.created_at),
  };
}

function mapAdminRow(row: Record<string, unknown>): AdminReview {
  return {
    ...mapPublicRow(row),
    email: String(row.email),
    status: String(row.status) as ReviewStatus,
    updatedAt: String(row.updated_at),
  };
}

export function getApprovedReviews(sort: ReviewSort = 'newest'): {
  reviews: PublicReview[];
  stats: ReviewStats;
} {
  const db = getDb();
  const orderClause =
    sort === 'highest'
      ? 'ORDER BY rating DESC, created_at DESC'
      : 'ORDER BY created_at DESC';

  const rows = db
    .prepare(
      `SELECT id, name, rating, message, avatar, created_at
       FROM reviews
       WHERE status = 'approved'
       ${orderClause}`
    )
    .all();

  const statsRow = db
    .prepare(
      `SELECT COUNT(*) AS totalCount, COALESCE(AVG(rating), 0) AS averageRating
       FROM reviews
       WHERE status = 'approved'`
    )
    .get();

  const totalCount = Number(statsRow?.totalCount ?? 0);
  const rawAvg = Number(statsRow?.averageRating ?? 0);

  return {
    reviews: rows.map(mapPublicRow),
    stats: {
      totalCount,
      averageRating: totalCount > 0 ? Math.round(rawAvg * 10) / 10 : 0,
    },
  };
}

export function checkDuplicateOrRateLimit(params: {
  email: string;
  message: string;
  ipHash: string;
}): string | null {
  const db = getDb();
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const recentByIp = db
    .prepare(
      `SELECT COUNT(*) AS cnt FROM reviews WHERE ip_hash = ? AND created_at >= ?`
    )
    .get(params.ipHash, oneHourAgo);

  if (Number(recentByIp?.cnt ?? 0) >= 5) {
    return 'Too many review submissions from your network. Please try again later.';
  }

  const normalizedEmail = params.email.trim().toLowerCase();
  const normalizedMsg = params.message.trim().toLowerCase();

  const recentByEmail = db
    .prepare(
      `SELECT message, status, created_at FROM reviews WHERE LOWER(email) = ? AND created_at >= ?`
    )
    .all(normalizedEmail, oneDayAgo);

  for (const row of recentByEmail) {
    if (String(row.message).trim().toLowerCase() === normalizedMsg) {
      return 'A duplicate review with the same message has already been submitted.';
    }
    if (String(row.status) === 'pending') {
      return 'You already have a review pending approval. Thank you for your patience!';
    }
  }

  return null;
}

export function createPendingReview(input: {
  name: string;
  email: string;
  rating: number;
  message: string;
  avatar: string | null;
  ipHash: string;
}): AdminReview {
  const db = getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO reviews (id, name, email, rating, message, avatar, status, ip_hash, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)`
  ).run(
    id,
    input.name.trim(),
    input.email.trim().toLowerCase(),
    input.rating,
    input.message.trim(),
    input.avatar,
    input.ipHash,
    now,
    now
  );

  return {
    id,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    rating: input.rating,
    message: input.message.trim(),
    avatar: input.avatar,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
}

export function getAllReviewsForAdmin(statusFilter?: ReviewStatus): {
  reviews: AdminReview[];
  counts: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
} {
  const db = getDb();
  const whereClause = statusFilter ? 'WHERE status = ?' : '';
  const stmt = db.prepare(
    `SELECT id, name, email, rating, message, avatar, status, created_at, updated_at
     FROM reviews
     ${whereClause}
     ORDER BY created_at DESC`
  );
  const rows = statusFilter ? stmt.all(statusFilter) : stmt.all();

  const countsRow = db
    .prepare(
      `SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending,
        SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) AS approved,
        SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected
       FROM reviews`
    )
    .get();

  return {
    reviews: rows.map(mapAdminRow),
    counts: {
      total: Number(countsRow?.total ?? 0),
      pending: Number(countsRow?.pending ?? 0),
      approved: Number(countsRow?.approved ?? 0),
      rejected: Number(countsRow?.rejected ?? 0),
    },
  };
}

export function updateReviewById(
  id: string,
  updates: {
    name?: string;
    rating?: number;
    message?: string;
    status?: ReviewStatus;
  }
): AdminReview | null {
  const db = getDb();
  const existing = db
    .prepare(
      `SELECT id, name, email, rating, message, avatar, status, created_at, updated_at
       FROM reviews WHERE id = ?`
    )
    .get(id);

  if (!existing) return null;

  const nextName = updates.name !== undefined ? updates.name.trim() : String(existing.name);
  const nextRating =
    updates.rating !== undefined ? updates.rating : Number(existing.rating);
  const nextMessage =
    updates.message !== undefined ? updates.message.trim() : String(existing.message);
  const nextStatus =
    updates.status !== undefined
      ? updates.status
      : (String(existing.status) as ReviewStatus);
  const updatedAt = new Date().toISOString();

  db.prepare(
    `UPDATE reviews
     SET name = ?, rating = ?, message = ?, status = ?, updated_at = ?
     WHERE id = ?`
  ).run(nextName, nextRating, nextMessage, nextStatus, updatedAt, id);

  return {
    id,
    name: nextName,
    email: String(existing.email),
    rating: nextRating,
    message: nextMessage,
    avatar: existing.avatar ? String(existing.avatar) : null,
    status: nextStatus,
    createdAt: String(existing.created_at),
    updatedAt,
  };
}

export function deleteReviewById(id: string): boolean {
  const db = getDb();
  const result = db.prepare(`DELETE FROM reviews WHERE id = ?`).run(id);
  return result.changes > 0;
}
