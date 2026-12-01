"use client";

import Image from "next/image";
import { useState } from "react";
import { Images, X } from "reicon-react";

const MAX_IMAGES = 8;
const MAX_SIZE = 5 * 1024 * 1024;

// Uzmi ove vrednosti iz .env.local fajla
const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = "listing-images"; // Ime koje si napravio na sajtu

type ImageUploadProps = {
  images: string[]; // Sada čuvamo URL-ove, ne File objekte
  setImages: (urls: string[]) => void;
};

export function ImageUpload({ images, setImages }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).filter(
      (f) => f.type.startsWith("image/") && f.size <= MAX_SIZE,
    );

    if (files.length === 0) return;

    setIsUploading(true);
    const newUrls: string[] = [];

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

      try {
        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
          { method: "POST", body: formData },
        );
        const data = await res.json();
        if (data.secure_url) {
          newUrls.push(data.secure_url);
        }
      } catch (err) {
        console.error("Upload failed:", err);
      }
    }

    setImages([...images, ...newUrls].slice(0, MAX_IMAGES));
    setIsUploading(false);
    e.target.value = "";
  }

  function removeImage(url: string) {
    setImages(images.filter((img) => img !== url));
  }

  return (
    <div className="flex flex-col gap-3 w-full bg-surface3 rounded-lg p-3">
      <div className="flex items-center justify-between w-full text-sm">
        <span>Photos</span>
        <span className="text-border-color1">
          {images.length}/{MAX_IMAGES} {isUploading && "(Uploading...)"}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 w-full">
        {images.map((url, i) => (
          <div key={url} className="relative aspect-square">
            <Image
              src={url}
              alt={`Upload ${i + 1}`}
              fill
              className="w-full h-full object-cover rounded-xl"
            />
            {i === 0 && (
              <span className="absolute bottom-1 left-1 px-2 py-0.5 rounded-md bg-black/60 text-white text-xs">
                Cover
              </span>
            )}
            <button
              type="button"
              onClick={() => removeImage(url)}
              className="absolute top-1 right-1 w-7 h-7 rounded-full bg-black/60 text-white text-sm flex items-center justify-center cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        ))}

        {images.length < MAX_IMAGES && (
          <label className="aspect-square text-border-color1 border border-dashed border-border-color1 flex flex-col gap-1 items-center justify-center rounded-sm cursor-pointer hover:border-blue transition-colors">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
              disabled={isUploading}
              className="sr-only"
            />
            <Images size={32} />
            <span className="text-xs text-center px-1">
              {isUploading ? "Uploading..." : "Add photo"}
            </span>
          </label>
        )}
      </div>
    </div>
  );
}
