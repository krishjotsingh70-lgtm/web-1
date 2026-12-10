import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '../../../../lib/adminAuth';
import { getAllReviewsForAdmin, ReviewStatus } from '../../../../lib/reviewsDb';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const statusParam = request.nextUrl.searchParams.get('status');
    const validStatus: ReviewStatus | undefined =
      statusParam === 'pending' || statusParam === 'approved' || statusParam === 'rejected'
        ? statusParam
        : undefined;

    const data = await getAllReviewsForAdmin(validStatus);
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('GET /api/admin/reviews error:', err);
    return NextResponse.json(
      { error: 'Failed to load reviews.' },
      { status: 500 }
    );
  }
}
