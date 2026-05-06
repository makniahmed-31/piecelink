import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Part from '@/models/Part';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim();
  if (!q || q.length < 2) return NextResponse.json([]);

  await connectDB();

  const rx = { $regex: q, $options: 'i' };
  const parts = await Part.find({
    status: 'active',
    $or: [{ title: rx }, { carBrand: rx }, { carModel: rx }, { category: rx }],
  })
    .limit(5)
    .select('title carBrand carModel year askingPrice images')
    .lean();

  return NextResponse.json(JSON.parse(JSON.stringify(parts)));
}
