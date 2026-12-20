"use client";

import { useState, FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AddRatingReq } from "@/components/hooks/mutation/Rating/addRating";

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  receivedId: string;
  givenId: string;
  listingId: string;
}

export default function RatingModal({
  isOpen,
  onClose,
  receivedId,
  givenId,
  listingId,
}: RatingModalProps) {
  const queryClient = useQueryClient();

  const [ratingData, setRatingData] = useState({
    fullName: "",
    title: "",
    description: "",
  });

  const mutation = useMutation({
    mutationFn: AddRatingReq,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["getByReceivedId"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["getByGivenId"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["getByListingId"],
      });

      setRatingData({
        fullName: "",
        title: "",
        description: "",
      });

      onClose();
    },

    onError: (error) => {
      console.error("Rating error:", error);
    },
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!receivedId || !givenId || !listingId) return;

    mutation.mutate({
      receivedId,
      givenId,
      listingId,
      fullName: ratingData.fullName.trim(),
      title: ratingData.title.trim(),
      description: ratingData.description.trim(),
    });
  }

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-100 flex items-center justify-center bg-background/70 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-surface2 border border-border-color2 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border-color2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-semibold">Leave a review</h2>
            </div>

            <p className="text-sm text-border-color2">
              Share your experience with this seller.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-border-color2 hover:text-white transition-colors"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={ratingData.fullName}
              onChange={(e) =>
                setRatingData((prev) => ({
                  ...prev,
                  fullName: e.target.value,
                }))
              }
              maxLength={100}
              required
              className="w-full h-12 px-4 rounded-lg bg-surface border border-border-color2 outline-none focus:border-white transition-all"
            />
          </div>

          {/* Title */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Review Title</label>

            <input
              type="text"
              placeholder="Give your review a title"
              value={ratingData.title}
              onChange={(e) =>
                setRatingData((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
              maxLength={100}
              required
              className="w-full h-12 px-4 rounded-lg bg-surface border border-border-color2 outline-none focus:border-white transition-all"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Description</label>

              <span className="text-xs text-border-color2">
                <span className="text-xs text-border-color2">
                  {ratingData.description.length}/80
                </span>
              </span>
            </div>

            <textarea
              placeholder="Describe your experience with this seller..."
              value={ratingData.description}
              onChange={(e) =>
                setRatingData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              maxLength={80}
              required
              rows={3}
              className="w-full p-4 rounded-lg bg-surface border border-border-color2 outline-none focus:border-white transition-all resize-none"
            />
          </div>

          {/* Error */}
          {mutation.isError && (
            <p className="text-sm text-red-500">
              Something went wrong. Please try again.
            </p>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={mutation.isPending}
              className="flex-1 h-12 rounded-lg border border-border-color2 hover:bg-surface transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                mutation.isPending ||
                !ratingData.fullName.trim() ||
                !ratingData.title.trim() ||
                !ratingData.description.trim()
              }
              className="flex-1 h-12 rounded-lg bg-border-color1 font-semibold hover:opacity-80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
