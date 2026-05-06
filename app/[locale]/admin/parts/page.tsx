import connectDB from "@/lib/db";
import Part from "@/models/Part";
import { Link } from "@/i18n/navigation";
import { markPartSold } from "@/actions/part";
import DeletePartButton from "@/components/admin/DeletePartButton";

async function getParts() {
  await connectDB();
  const parts = await Part.find().sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(parts));
}

export default async function AdminPartsPage() {
  const parts = await getParts();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-zinc-900">Gestion des Pièces</h1>
        <Link
          href="/admin/parts/new"
          className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors cursor-pointer"
        >
          + Ajouter une Pièce
        </Link>
      </div>

      {parts.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl p-12 text-center text-zinc-400">
          Aucune pièce. Commencez par en ajouter une.
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr className="text-left text-zinc-500 text-xs uppercase tracking-wider">
                <th className="px-4 py-3">Titre</th>
                <th className="px-4 py-3">Véhicule</th>
                <th className="px-4 py-3">Prix</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {parts.map((part: any) => (
                <tr
                  key={part._id}
                  className="hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-zinc-900 max-w-48 truncate">
                      {part.title}
                    </div>
                    <div className="text-xs text-zinc-400 capitalize">
                      {part.type} · {part.condition}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-600">
                    {part.carBrand} {part.carModel}{" "}
                    <span className="text-zinc-400">({part.year})</span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-zinc-900">
                    {part.askingPrice.toLocaleString()} TND
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        part.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      {part.status === "active" ? "Actif" : "Vendu"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/parts/${part._id}/edit`}
                        className="text-xs text-blue-600 hover:underline cursor-pointer font-medium"
                      >
                        Modifier
                      </Link>
                      <DeletePartButton id={part._id} />
                      {part.status === "active" && (
                        <form action={markPartSold.bind(null, part._id)}>
                          <button
                            type="submit"
                            className="text-xs text-zinc-500 hover:text-zinc-700 hover:underline cursor-pointer cursor-pointer"
                          >
                            Marquer vendu
                          </button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
