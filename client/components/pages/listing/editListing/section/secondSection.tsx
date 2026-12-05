"use client";

import useUser from "@/components/hooks/query/useUser";
import DescriptionEditor from "../components/DescriptionEditor";
import useListingById from "@/components/hooks/query/useListing/query/useListingById";
import { useEffect } from "react";
import { ImageGallery } from "../components/ImagesCarousel";

type SecondSectionProps = {
  newDescription: string;
  setNewDescription: (v: string) => void;
  newPrice: string;
  setNewPrice: (v: string) => void;
  newMode: "free" | "contact" | null;
  setNewMode: React.Dispatch<React.SetStateAction<"free" | "contact" | null>>;
  showNewPhone: boolean;
  setNewShowPhone: (v: boolean) => void;
  discount: string;
  setDiscount: (v: string) => void;
  listingId: string;
};

export function SecondSection({
  newDescription,
  setNewDescription,
  newPrice,
  setNewPrice,
  newMode,
  setNewMode,
  showNewPhone,
  setNewShowPhone,
  discount,
  setDiscount,
  listingId,
}: SecondSectionProps) {
  const { data: user, isLoading: isLoadingUser } = useUser();

  const { data: list } = useListingById(listingId);

  const toggleMode = (value: "free" | "contact") => {
    setNewMode((prev) => (prev === value ? null : value));
  };

  useEffect(() => {
    setNewDescription(list?.description || "");
    setNewPrice(list?.price || "");
    if (list?.price === "Free") {
      setNewMode("free");
      setNewPrice("");
    } else if (list?.price === "Contact") {
      setNewMode("contact");
      setNewPrice("");
    } else {
      setNewMode(null);
      setNewPrice(list?.price || "");
    }
    setNewShowPhone(list?.showPhoneNumber || false);
    setDiscount(list?.discount ?? "");
  }, [list?.listingId]);

  const isDisabled = newMode !== null;

  return (
    <div className="flex flex-col items-center gap-5 lg:w-[80%] md:w-[90%] w-full mt-10">
      {/* First Text */}
      <div className="w-full h-12 rounded-2xl bg-surface flex items-center justify-center text-xl">
        Listing details
      </div>

      {/* Image Section */}
      <ImageGallery images={list?.images ?? []} />

      {/* Price and Description */}
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Price */}
        <div className="flex items-center gap-5 w-full">
          <div className="flex flex-col items-start gap-2 w-full bg-surface3 p-3 rounded-lg">
            <span className="text-sm">New Price</span>

            <input
              type="number"
              placeholder="e.g. 24.99$"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              disabled={isDisabled}
              className={`text-sm w-full h-12 rounded-sm border border-border-color1 px-5 outline-0 ${
                isDisabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
            />

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newMode === "free"}
                  onChange={() => toggleMode("free")}
                />
                <span>Free</span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newMode === "contact"}
                  onChange={() => toggleMode("contact")}
                />
                <span>Contact</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 w-full bg-surface3 p-3 rounded-lg">
            <span className="text-sm">Discount</span>
            <input
              type="text"
              placeholder="Enter discount"
              value={discount ?? ""}
              onChange={(e) => setDiscount(e.target.value)}
              disabled={isDisabled}
              className={`text-sm w-full h-12 rounded-sm border border-border-color1 px-5 outline-0 ${
                isDisabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
            />
          </div>
        </div>

        {/* Description */}
        <DescriptionEditor
          value={newDescription}
          onChange={setNewDescription}
          maxLength={500}
        />

        {/* Show phone number on Listing */}
        <div className="w-full flex flex-col items-start gap-2 p-5 bg-surface3 rounded-lg">
          <span>Show phone number</span>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showNewPhone}
              onChange={(e) => setNewShowPhone(e.target.checked)}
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
