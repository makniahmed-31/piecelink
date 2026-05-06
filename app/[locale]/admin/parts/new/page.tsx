import connectDB from '@/lib/db';
import Brand from '@/models/Brand';
import PartForm from '@/components/admin/PartForm';
import { Link } from '@/i18n/navigation';

async function getBrands() {
  await connectDB();
  const brands = await Brand.find().sort({ name: 1 }).lean();
  return JSON.parse(JSON.stringify(brands));
}

export default async function NewPartPage() {
  const brands = await getBrands();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/parts" className="text-zinc-400 hover:text-zinc-600 text-sm cursor-pointer">← Retour</Link>
        <h1 className="text-2xl font-bold text-zinc-900">Nouvelle Pièce</h1>
      </div>
      <PartForm brands={brands} />
    </div>
  );
}
