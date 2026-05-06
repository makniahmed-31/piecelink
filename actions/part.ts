'use server';

import { auth } from '@/lib/auth';
import { uploadImage, deleteImage, extractPublicId } from '@/lib/cloudinary';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import { revalidatePath } from 'next/cache';

async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== 'admin') throw new Error('Unauthorized');
}

export async function createPart(formData: FormData) {
  await requireAdmin();
  await connectDB();

  const imageFiles = formData.getAll('images') as File[];
  const imageUrls: string[] = [];

  for (const file of imageFiles) {
    if (file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const base64 = `data:${file.type};base64,${buffer.toString('base64')}`;
      const url = await uploadImage(base64);
      imageUrls.push(url);
    }
  }

  await Part.create({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
    category: formData.get('category'),
    condition: formData.get('condition'),
    year: Number(formData.get('year')),
    carBrand: formData.get('carBrand'),
    carModel: formData.get('carModel'),
    askingPrice: Number(formData.get('askingPrice')),
    minimumPrice: Number(formData.get('minimumPrice')),
    images: imageUrls,
    contact: {
      name: formData.get('contactName'),
      phone: formData.get('contactPhone'),
      email: formData.get('contactEmail'),
      address: formData.get('contactAddress'),
    },
  });

  revalidatePath('/', 'layout');
  return { success: true };
}

export async function updatePart(id: string, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const part = await Part.findById(id).select('+minimumPrice');
  if (!part) throw new Error('Part not found');

  const imageFiles = formData.getAll('images') as File[];
  const newImages: string[] = [];

  for (const file of imageFiles) {
    if (file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const base64 = `data:${file.type};base64,${buffer.toString('base64')}`;
      const url = await uploadImage(base64);
      newImages.push(url);
    }
  }

  // Existing images kept unless new ones replace them
  const keepImages = formData.getAll('keepImages') as string[];
  const allImages = [...keepImages, ...newImages];

  await Part.findByIdAndUpdate(id, {
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
    category: formData.get('category'),
    condition: formData.get('condition'),
    year: Number(formData.get('year')),
    carBrand: formData.get('carBrand'),
    carModel: formData.get('carModel'),
    askingPrice: Number(formData.get('askingPrice')),
    minimumPrice: Number(formData.get('minimumPrice')),
    images: allImages.length ? allImages : part.images,
    contact: {
      name: formData.get('contactName'),
      phone: formData.get('contactPhone'),
      email: formData.get('contactEmail'),
      address: formData.get('contactAddress'),
    },
  });

  revalidatePath('/', 'layout');
  return { success: true };
}

export async function deletePart(id: string) {
  await requireAdmin();
  await connectDB();

  const part = await Part.findById(id);
  if (!part) throw new Error('Part not found');

  for (const url of part.images) {
    await deleteImage(extractPublicId(url)).catch(() => null);
  }

  await Part.findByIdAndDelete(id);
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function markPartSold(id: string) {
  await requireAdmin();
  await connectDB();
  await Part.findByIdAndUpdate(id, { status: 'sold' });
  revalidatePath('/', 'layout');
}
