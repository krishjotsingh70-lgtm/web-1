import { NextRequest, NextResponse } from 'next/server';
import {
  checkDuplicateOrRateLimit,
  createPendingReview,
  getApprovedReviews,
  hashRequester,
  ReviewSort,
} from '../../../lib/reviewsDb';

export const dynamic = 'force-dynamic';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAFE_AVATAR_REGEX = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;
const MAX_AVATAR_LENGTH = 300_000;

export async function GET(request: NextRequest) {
  try {
    const sortParam = request.nextUrl.searchParams.get('sort');
    const sort: ReviewSort = sortParam === 'highest' ? 'highest' : 'newest';
    const data = await getApprovedReviews(sort);

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('GET /api/reviews error:', err);
    return NextResponse.json(
      { error: 'Unable to load customer reviews.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    // Anti-spam honeypot check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: 'Spam check failed. Please try again.' },
        { status: 400 }
      );
    }

    // Anti-bot minimum fill duration check (1.2 seconds)
    if (typeof body.formLoadedAt === 'number' && Number.isFinite(body.formLoadedAt)) {
      if (Date.now() - body.formLoadedAt < 1200) {
        return NextResponse.json(
          { error: 'Please take a moment to complete your review before submitting.' },
          { status: 400 }
        );
      }
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const rating = Number(body.rating);
    const rawAvatar = typeof body.avatar === 'string' ? body.avatar.trim() : '';

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: 'Please enter your name (between 2 and 80 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 120) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Please select a star rating between 1 and 5.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { error: 'Please write a review between 10 and 1000 characters.' },
        { status: 400 }
      );
    }

    let avatar: string | null = null;
    if (rawAvatar.length > 0) {
      if (rawAvatar.length > MAX_AVATAR_LENGTH || !SAFE_AVATAR_REGEX.test(rawAvatar)) {
        return NextResponse.json(
          { error: 'Profile photo must be a valid PNG, JPG, or WebP image under 220 KB.' },
          { status: 400 }
        );
      }
      avatar = rawAvatar;
    }

    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const ip = forwardedFor.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'local';
    const ua = request.headers.get('user-agent') || 'unknown';
    const ipHash = hashRequester(ip, ua);

    const limitError = await checkDuplicateOrRateLimit({ email, message, ipHash });
    if (limitError) {
      return NextResponse.json({ error: limitError }, { status: 429 });
    }

    const created = await createPendingReview({
      name,
      email,
      rating,
      message,
      avatar,
      ipHash,
    });

    return NextResponse.json(
      {
        message:
          'Thank you! Your review has been submitted and is pending admin approval before appearing publicly.',
        review: {
          id: created.id,
          name: created.name,
          rating: created.rating,
          status: created.status,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/reviews error:', err);
    return NextResponse.json(
      { error: 'Unable to submit review right now. Please try again.' },
      { status: 500 }
    );
  }
}
