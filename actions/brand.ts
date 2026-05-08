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

const GITHUB_BASE =
  'https://raw.githubusercontent.com/filippofilip95/car-logos-dataset/master/logos/thumb';

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

async function fetchBrandLogo(name: string): Promise<string> {
  const slug = toSlug(name);
  const githubUrl = `${GITHUB_BASE}/${slug}.png`;
  const check = await fetch(githubUrl, { method: 'HEAD' }).catch(() => null);
  if (!check?.ok) return '';
  try {
    const result = await cloudinary.uploader.upload(githubUrl, {
      folder: 'piecelink/brand-logos',
      public_id: slug,
      overwrite: false,
    });
    return result.secure_url;
  } catch {
    return '';
  }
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
    logo = await fetchBrandLogo(name);
  }
  await Brand.create({ name, models, logo });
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

export async function deleteBrand(id: string) {
  await requireAdmin();
  await connectDB();
  await Brand.findByIdAndDelete(id);
  revalidatePath('/', 'layout');
}
