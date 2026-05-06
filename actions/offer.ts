'use server';

import { auth } from '@/lib/auth';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import Offer from '@/models/Offer';
import { revalidatePath } from 'next/cache';

export async function makeOffer(partId: string, amount: number, buyerPhone: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthenticated');

  await connectDB();

  const part = await Part.findById(partId).select('+minimumPrice');
  if (!part || part.status !== 'active') throw new Error('Part not available');

  if (amount < part.minimumPrice) {
    return { rejected: true };
  }

  const existing = await Offer.findOne({
    partId,
    buyerId: session.user.email,
    status: 'pending',
  });
  if (existing) return { alreadyExists: true };

  await Offer.create({
    partId,
    partTitle: part.title,
    buyerId: session.user.email,
    buyerName: session.user.name ?? '',
    buyerEmail: session.user.email ?? '',
    buyerPhone,
    amount,
    sellerPhone: part.contact.phone,
  });

  revalidatePath('/', 'layout');
  return { success: true };
}

export async function acceptOffer(offerId: string) {
  const session = await auth();
  if (session?.user?.role !== 'admin') throw new Error('Unauthorized');

  await connectDB();
  const offer = await Offer.findById(offerId);
  if (!offer) throw new Error('Offer not found');

  await Offer.findByIdAndUpdate(offerId, { status: 'accepted' });
  await Part.findByIdAndUpdate(offer.partId, { status: 'sold' });

  const sellerPhone = offer.sellerPhone.replace(/\D/g, '');
  const waUrl = `https://wa.me/${sellerPhone}?text=${encodeURIComponent(
    `Bonjour, j'ai accepté votre offre de ${offer.amount} TND pour la pièce "${offer.partTitle}". Acheteur: ${offer.buyerName} (${offer.buyerPhone})`
  )}`;

  revalidatePath('/', 'layout');
  return { success: true, waUrl };
}

export async function rejectOffer(offerId: string) {
  const session = await auth();
  if (session?.user?.role !== 'admin') throw new Error('Unauthorized');

  await connectDB();
  await Offer.findByIdAndUpdate(offerId, { status: 'rejected' });
  revalidatePath('/', 'layout');
  return { success: true };
}
