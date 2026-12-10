import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '../../../../../lib/adminAuth';
import {
  deleteReviewById,
  ReviewStatus,
  updateReviewById,
} from '../../../../../lib/reviewsDb';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const updates: {
      name?: string;
      rating?: number;
      message?: string;
      status?: ReviewStatus;
    } = {};

    if (body.name !== undefined) {
      if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 80) {
        return NextResponse.json(
          { error: 'Name must be between 2 and 80 characters.' },
          { status: 400 }
        );
      }
      updates.name = body.name;
    }

    if (body.rating !== undefined) {
      const rating = Number(body.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return NextResponse.json(
          { error: 'Rating must be an integer between 1 and 5.' },
          { status: 400 }
        );
      }
      updates.rating = rating;
    }

    if (body.message !== undefined) {
      if (
        typeof body.message !== 'string' ||
        body.message.trim().length < 10 ||
        body.message.trim().length > 1000
      ) {
        return NextResponse.json(
          { error: 'Message must be between 10 and 1000 characters.' },
          { status: 400 }
        );
      }
      updates.message = body.message;
    }

    if (body.status !== undefined) {
      if (
        body.status !== 'pending' &&
        body.status !== 'approved' &&
        body.status !== 'rejected'
      ) {
        return NextResponse.json({ error: 'Invalid status value.' }, { status: 400 });
      }
      updates.status = body.status;
    }

    const updated = await updateReviewById(params.id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    return NextResponse.json({ review: updated });
  } catch (err) {
    console.error('PATCH /api/admin/reviews/[id] error:', err);
    return NextResponse.json(
      { error: 'Failed to update review.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const deleted = await deleteReviewById(params.id);
    if (!deleted) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error('DELETE /api/admin/reviews/[id] error:', err);
    return NextResponse.json(
      { error: 'Failed to delete review.' },
      { status: 500 }
    );
  }
}
