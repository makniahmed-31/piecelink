"use client";

import { useState, useRef } from "react";
import { createBrand } from "@/actions/brand";
import { useRouter } from "@/i18n/navigation";

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export default function BrandForm({ cloudName }: { cloudName: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [cloudinaryFound, setCloudinaryFound] = useState(false);
  const [hasCustomFile, setHasCustomFile] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setName(val);
    if (fileRef.current) fileRef.current.value = "";
    setHasCustomFile(false);
    const slug = toSlug(val);
    setPreviewUrl(
      slug
        ? `https://res.cloudinary.com/${cloudName}/image/upload/piecelink/brand-logos/${slug}.png`
        : "",
    );
    setCloudinaryFound(false);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setHasCustomFile(true);
    } else {
      setHasCustomFile(false);
    }
  }
  console.log("previewUrl", previewUrl);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    await createBrand(fd);
    router.refresh();
    setLoading(false);
    setName("");
    setPreviewUrl("");
    setCloudinaryFound(false);
    setHasCustomFile(false);
    if (fileRef.current) fileRef.current.value = "";
    (e.target as HTMLFormElement).reset();
  }

  const inputCls =
    "w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none";
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Brand name + live logo preview */}
      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1">
          Brand name *
        </label>
        <div className="flex items-center gap-3">
          {/* Logo preview */}
          <div className="w-12 h-12 shrink-0 border border-zinc-200 rounded-lg bg-zinc-50 flex items-center justify-center overflow-hidden">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt=""
                className="w-10 h-10 object-contain"
                onLoad={() => setCloudinaryFound(true)}
                onError={() => {
                  setCloudinaryFound(false);
                  if (!previewUrl.startsWith("blob:")) setPreviewUrl("");
                }}
              />
            ) : (
              <span className="text-zinc-300 text-xs text-center leading-tight px-1">
                logo
              </span>
            )}
          </div>
          <input
            name="name"
            required
            value={name}
            onChange={handleNameChange}
            placeholder="e.g. Toyota"
            className={inputCls + " flex-1"}
          />
        </div>
        {name && !previewUrl && !cloudinaryFound && (
          <p className="text-xs text-zinc-400 mt-1">
            No logo found automatically — upload one below.
          </p>
        )}
        {cloudinaryFound && !hasCustomFile && (
          <p className="text-xs text-green-600 mt-1">
            Logo found automatically ✓
          </p>
        )}
      </div>

      {/* Custom logo upload */}
      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1">
          Custom logo{" "}
          <span className="text-zinc-400 font-normal">
            (optional — overrides auto)
          </span>
        </label>
        <input
          ref={fileRef}
          name="logoFile"
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="w-full text-sm text-zinc-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
        />
      </div>

      {/* Models */}
      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1">
          Models (one per line) *
        </label>
        <textarea
          name="models"
          required
          rows={5}
          placeholder={"Corolla\nCamry\nRAV4\nHilux"}
          className={inputCls + " font-mono"}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-accent text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors cursor-pointer disabled:opacity-60"
      >
        {loading ? "Saving…" : "Add Brand"}
      </button>
    </form>
  );
}
