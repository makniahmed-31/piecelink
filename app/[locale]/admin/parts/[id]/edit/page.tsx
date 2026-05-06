import { notFound } from 'next/navigation';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import Brand from '@/models/Brand';
import PartForm from '@/components/admin/PartForm';
import { Link } from '@/i18n/navigation';

async function getData(id: string) {
  await connectDB();
  const [part, brands] = await Promise.all([
    Part.findById(id).select('+minimumPrice').lean(),
    Brand.find().sort({ name: 1 }).lean(),
  ]);
  return {
    part: part ? JSON.parse(JSON.stringify(part)) : null,
    brands: JSON.parse(JSON.stringify(brands)),
  };
}

export default async function EditPartPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { part, brands } = await getData(id);
  if (!part) notFound();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/parts" className="text-zinc-400 hover:text-zinc-600 text-sm cursor-pointer">← Retour</Link>
        <h1 className="text-2xl font-bold text-zinc-900">Modifier la Pièce</h1>
      </div>
      <PartForm brands={brands} part={part} />
    </div>
  );
}
