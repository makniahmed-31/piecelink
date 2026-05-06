"use client";

import { useState, useRef } from "react";
import { useRouter } from "@/i18n/navigation";
import { createPart, updatePart } from "@/actions/part";

interface Brand {
  _id: string;
  name: string;
  models: string[];
}

interface PartData {
  _id?: string;
  title?: string;
  description?: string;
  type?: string;
  category?: string;
  condition?: string;
  year?: number;
  carBrand?: string;
  carModel?: string;
  askingPrice?: number;
  minimumPrice?: number;
  images?: string[];
  contact?: { name: string; phone: string; email: string; address: string };
}

const CATEGORIES = [
  "Engine",
  "Brakes",
  "Suspension",
  "Electrical",
  "Body",
  "Transmission",
  "Cooling",
  "Lighting",
  "AC",
  "Fuel System",
  "Steering",
  "Exhaust",
  "Other",
];

export default function PartForm({
  brands,
  part,
}: {
  brands: Brand[];
  part?: PartData;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedBrand, setSelectedBrand] = useState(part?.carBrand ?? "");
  const [previews, setPreviews] = useState<string[]>([]);
  const [keepImages, setKeepImages] = useState<string[]>(part?.images ?? []);
  const fileRef = useRef<HTMLInputElement>(null);

  const brandObj = brands.find((b) => b.name === selectedBrand);
  const isEdit = !!part?._id;

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  }

  function removeExisting(url: string) {
    setKeepImages((prev) => prev.filter((u) => u !== url));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    keepImages.forEach((url) => fd.append("keepImages", url));

    try {
      if (isEdit) {
        await updatePart(part!._id!, fd);
      } else {
        await createPart(fd);
      }
      router.push("/admin/parts");
    } catch (err: any) {
      setError(err.message ?? "Erreur");
      setLoading(false);
    }
  }

  const inputCls =
    "w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none";
  const labelCls = "block text-sm font-medium text-zinc-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      {/* Basic info */}
      <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-800">Informations générales</h2>
        <div>
          <label className={labelCls}>Titre *</label>
          <input
            name="title"
            required
            defaultValue={part?.title}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Description *</label>
          <textarea
            name="description"
            required
            rows={3}
            defaultValue={part?.description}
            className={inputCls}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Type *</label>
            <select
              name="type"
              required
              defaultValue={part?.type}
              className={inputCls}
            >
              <option value="">Choisir...</option>
              <option value="electrical">Électrique</option>
              <option value="mechanical">Mécanique</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Catégorie *</label>
            <select
              name="category"
              required
              defaultValue={part?.category}
              className={inputCls}
            >
              <option value="">Choisir...</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>État *</label>
            <select
              name="condition"
              required
              defaultValue={part?.condition}
              className={inputCls}
            >
              <option value="">Choisir...</option>
              <option value="new">Neuf</option>
              <option value="used">Occasion</option>
              <option value="refurbished">Reconditionné</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Année *</label>
            <input
              name="year"
              type="number"
              required
              min={1950}
              max={2030}
              defaultValue={part?.year}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Vehicle */}
      <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-800">Véhicule</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Marque *</label>
            <select
              name="carBrand"
              required
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className={inputCls}
            >
              <option value="">Choisir...</option>
              {brands.map((b) => (
                <option key={b._id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Modèle *</label>
            <select
              name="carModel"
              required
              defaultValue={part?.carModel}
              className={inputCls}
              disabled={!brandObj}
            >
              <option value="">Choisir...</option>
              {brandObj?.models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-800">Prix</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Prix affiché (TND) *</label>
            <input
              name="askingPrice"
              type="number"
              required
              min={0}
              defaultValue={part?.askingPrice}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Prix minimum secret (TND) *</label>
            <input
              name="minimumPrice"
              type="number"
              required
              min={0}
              defaultValue={part?.minimumPrice}
              className={inputCls}
            />
            <p className="text-xs text-zinc-400 mt-1">
              Jamais montré aux acheteurs
            </p>
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold text-zinc-800">Images (max 10)</h2>

        {/* Existing images (edit mode) */}
        {keepImages.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {keepImages.map((url) => (
              <div key={url} className="relative w-20 h-20">
                <img
                  src={url}
                  className="w-full h-full object-cover rounded-lg"
                  alt=""
                />
                <button
                  type="button"
                  onClick={() => removeExisting(url)}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* New images */}
        {previews.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {previews.map((url, i) => (
              <div
                key={i}
                className="w-20 h-20 border-2 border-primary rounded-lg overflow-hidden"
              >
                <img src={url} className="w-full h-full object-cover" alt="" />
              </div>
            ))}
          </div>
        )}

        <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-zinc-300 rounded-xl p-4 hover:border-primary transition-colors cursor-pointer">
          <span className="text-sm text-zinc-500">
            Cliquer pour ajouter des images
          </span>
          <input
            ref={fileRef}
            name="images"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFiles}
            className="hidden"
          />
        </label>
      </div>

      {/* Contact */}
      <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-800">Contact vendeur</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Nom *</label>
            <input
              name="contactName"
              required
              defaultValue={part?.contact?.name}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Téléphone / WhatsApp *</label>
            <input
              name="contactPhone"
              required
              defaultValue={part?.contact?.phone}
              placeholder="+213..."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Email *</label>
            <input
              name="contactEmail"
              type="email"
              required
              defaultValue={part?.contact?.email}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Adresse *</label>
            <input
              name="contactAddress"
              required
              defaultValue={part?.contact?.address}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="bg-accent text-white px-6 py-2.5 rounded-lg font-medium hover:bg-accent-hover transition-colors cursor-pointer disabled:opacity-50"
        >
          {loading
            ? "Enregistrement..."
            : isEdit
              ? "Mettre à jour"
              : "Créer la pièce"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/parts")}
          className="border border-zinc-300 text-zinc-600 px-6 py-2.5 rounded-lg font-medium hover:bg-zinc-50 transition-colors cursor-pointer"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
