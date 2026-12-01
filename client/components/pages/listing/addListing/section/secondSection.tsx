"use client";

import { ImageUpload } from "../components/ImageUpload";
import DescriptionEditor from "../components/DescriptionEditor";
import useUser from "@/components/hooks/query/useUser";

type SecondSectionProps = {
  description: string;
  setDescription: (v: string) => void;
  price: string;
  setPrice: (v: string) => void;
  mode: "free" | "contact" | null;
  setMode: React.Dispatch<React.SetStateAction<"free" | "contact" | null>>;
  showPhone: boolean;
  setShowPhone: (v: boolean) => void;
  images: string[];
  setImages: (urls: string[]) => void;
};

export function SecondSection({
  description,
  setDescription,
  price,
  setPrice,
  mode,
  setMode,
  showPhone,
  setShowPhone,
  images,
  setImages,
}: SecondSectionProps) {
  const { data: user, isLoading: isLoadingUser } = useUser();

  const toggleMode = (value: "free" | "contact") => {
    setMode((prev) => (prev === value ? null : value));
  };

  const isDisabled = mode !== null;

  return (
    <div className="flex flex-col items-center gap-5 lg:w-[80%] md:w-[90%] w-full mt-10">
      {/* First Text */}
      <div className="w-full h-12 rounded-2xl bg-surface flex items-center justify-center text-xl">
        Listing details
      </div>

      {/* Image Section */}
      <ImageUpload images={images} setImages={setImages} />

      {/* Price and Description */}
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Price */}
        <div className="flex flex-col items-start gap-2 w-full bg-surface3 p-3 rounded-lg">
          <span className="text-sm">Price</span>

          <input
            type="number"
            placeholder="e.g. 24.99$"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={isDisabled}
            className={`text-sm w-full h-12 rounded-sm border border-border-color1 px-5 outline-0 ${
              isDisabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          />

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={mode === "free"}
                onChange={() => toggleMode("free")}
              />
              <span>Free</span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={mode === "contact"}
                onChange={() => toggleMode("contact")}
              />
              <span>Contact</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <DescriptionEditor
          value={description}
          onChange={setDescription}
          maxLength={500}
        />

        {/* Show phone number on Listing */}
        <div className="w-full flex flex-col items-start gap-2 p-5 bg-surface3 rounded-lg">
          <span>Show phone number</span>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showPhone}
              onChange={(e) => setShowPhone(e.target.checked)}
              disabled={!user?.phoneNumber}
              className={
                !user?.phoneNumber ? "opacity-50 cursor-not-allowed" : ""
              }
            />
            {isLoadingUser ? (
              <div className="rounded-full px-25 py-3 bg-neutral-800 animate-pulse" />
            ) : (
              (user?.phoneNumber ?? "No phone number")
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
