'use server';

import { auth } from '@/lib/auth';
import connectDB from '@/lib/db';
import Brand from '@/models/Brand';
import { revalidateTag } from 'next/cache';

async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== 'admin') throw new Error('Unauthorized');
}

export async function createBrand(formData: FormData) {
  await requireAdmin();
  await connectDB();

  const name = (formData.get('name') as string).trim();
  const modelsRaw = (formData.get('models') as string).trim();
  const models = modelsRaw
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean);

  await Brand.create({ name, models });
  revalidateTag('brands');
  return { success: true };
}

export async function updateBrand(id: string, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const name = (formData.get('name') as string).trim();
  const modelsRaw = (formData.get('models') as string).trim();
  const models = modelsRaw
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean);

  await Brand.findByIdAndUpdate(id, { name, models });
  revalidateTag('brands');
  return { success: true };
}

export async function deleteBrand(id: string) {
  await requireAdmin();
  await connectDB();
  await Brand.findByIdAndDelete(id);
  revalidateTag('brands');
  return { success: true };
}
