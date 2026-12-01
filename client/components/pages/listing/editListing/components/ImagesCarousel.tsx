"use client";

import Image from "next/image";

type ImageGalleryProps = {
  images: string[];
};

export function ImageGallery({ images }: ImageGalleryProps) {
  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 w-full bg-surface3 rounded-lg p-3">
      <div className="flex items-center justify-between w-full text-sm">
        <span>Photos</span>
        <span>{images.length}</span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 w-full">
        {images.map((url, i) => (
          <div key={url} className="relative aspect-square">
            <Image
              src={url}
              alt={`Photo ${i + 1}`}
              fill
              className="w-full h-full object-cover rounded-xl"
            />
            {i === 0 && (
              <span className="absolute bottom-1 left-1 px-2 py-0.5 rounded-md bg-black/60 text-white text-xs">
                Cover
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
