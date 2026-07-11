'use server';

import { auth } from '@/lib/auth';
import connectDB from '@/lib/db';
import Brand from '@/models/Brand';
import { revalidatePath } from 'next/cache';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function buildCloudinaryUrl(name: string): string {
  const slug = toSlug(name);
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME!;
  return `https://res.cloudinary.com/${cloudName}/image/upload/piecelink/brand-logos/${slug}.png`;
}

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

  let logo = '';
  const logoFile = formData.get('logoFile') as File | null;
  if (logoFile && logoFile.size > 0) {
    const arrayBuffer = await logoFile.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    const dataUri = `data:${logoFile.type};base64,${base64}`;
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: 'piecelink/brand-logos',
      public_id: toSlug(name),
      overwrite: true,
    });
    logo = result.secure_url;
  } else {
    logo = buildCloudinaryUrl(name);
  }
  const brand = await Brand.create({ name, models });
  if (logo) await Brand.collection.updateOne({ _id: brand._id }, { $set: { logo } });
  revalidatePath('/', 'layout');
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
  revalidatePath('/', 'layout');
}

export async function updateBrandLogo(id: string, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const logoFile = formData.get('logoFile') as File | null;
  if (!logoFile || logoFile.size === 0) return;

  const brand = await Brand.findById(id).lean() as { name: string } | null;
  if (!brand) return;

  const arrayBuffer = await logoFile.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString('base64');
  const dataUri = `data:${logoFile.type};base64,${base64}`;
  const result = await cloudinary.uploader.upload(dataUri, {
    folder: 'piecelink/brand-logos',
    public_id: toSlug(brand.name),
    overwrite: true,
  });
  await Brand.findByIdAndUpdate(id, { logo: result.secure_url });
  revalidatePath('/', 'layout');
}

export async function deleteBrand(id: string) {
  await requireAdmin();
  await connectDB();
  await Brand.findByIdAndDelete(id);
  revalidatePath('/', 'layout');
}
