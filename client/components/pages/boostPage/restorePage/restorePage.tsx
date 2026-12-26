"use client";

import { RestoreListingReq } from "@/components/hooks/mutation/Listing/restoreListing";
import useMyListing from "@/components/hooks/query/useListing/query/useMyListing";
import useUser from "@/components/hooks/query/useUser";
import { CreateListingCard } from "@/components/lib/createListing/createListing";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

export function RestorePage() {
  const [selectedRestore, setSelectedRestore] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const { data: user, isLoading: isLoadingUser } = useUser();

  const { data: myList, isLoading: isLoadingMyList } = useMyListing(
    user?.userId ?? "",
  );

  function timeAgo(dateString?: string) {
    if (!dateString) return "";

    const created = new Date(dateString).getTime();
    if (isNaN(created)) return "";

    const diffMs = Date.now() - created;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 30) return `${diffDays} days ago`;

    const months = Math.floor(diffDays / 30);
    if (months === 1) return "1 month ago";
    if (months < 12) return `${months} months ago`;

    const years = Math.floor(months / 12);
    return years === 1 ? "1 year ago" : `${years} years ago`;
  }

  function getRestorePrice(dateString?: string) {
    if (!dateString) return "2.00";

    const created = new Date(dateString).getTime();
    if (isNaN(created)) return "2.00";

    const diffMs = Date.now() - created;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    return diffDays < 10 ? "0.50" : "2.00";
  }

  const mutation = useMutation({
    mutationFn: RestoreListingReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["listings"] });
      await queryClient.invalidateQueries({
        queryKey: ["myListings", user?.userId],
      });
      await queryClient.invalidateQueries({
        queryKey: ["listings", selectedRestore],
      });
      setSelectedRestore(null);
    },
    onError: (err) => {
      console.log(err);
    },
  });

  function RestoreListing() {
    if (!selectedRestore) return;

    mutation.mutate({
      listingId: selectedRestore ?? "",
    });
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header */}
        <div className="md:text-2xl text-lg">Restore your listing</div>

        {/* Balance */}
        <div className="flex items-center w-full justify-start">
          <div className="flex items-center gap-5 justify-center bg-surface p-5 rounded-lg">
            Your balance: <div>0$</div>
          </div>
        </div>

        {/* My listing */}
        <div className="overflow-x-auto flex items-center gap-5 snap-x snap-mandatory scroll-smooth w-full">
          {isLoadingUser || isLoadingMyList ? (
            Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="w-40 h-40 bg-surface2 animate-pulse rounded-xl shrink-0"
              />
            ))
          ) : (myList?.length ?? 0) > 0 ? (
            myList?.map((item) => (
              <div
                key={item.listingId}
                onClick={() =>
                  setSelectedRestore((prev) =>
                    prev === item.listingId ? null : item.listingId,
                  )
                }
                className={`relative shrink-0 cursor-pointer rounded-xl border-2 ${selectedRestore === item.listingId ? "border-foreground" : "border-transparent"} overflow-hidden p-3 bg-surface2 flex flex-col items-center gap-5`}
              >
                {item.images[0] && (
                  <Image
                    width={160}
                    height={160}
                    src={item.images[0]}
                    alt={item.title}
                    className="w-40 h-40 object-cover rounded-lg"
                  />
                )}

                {/* Title */}
                <div className="text-sm">{item.title}</div>

                {/* createdAt */}
                <div className="text-sm">{timeAgo(item.createdAt)}</div>

                {/* Restore Price */}
                <div className="text-sm">
                  {getRestorePrice(item.createdAt)} $
                </div>
              </div>
            ))
          ) : (
            <CreateListingCard />
          )}
        </div>

        {/* Restore Button */}
        {(myList?.length ?? 0) > 0 && (
          <div
            onClick={RestoreListing}
            className={`lg:w-[50%] md:w-[80%] w-full h-12 rounded-lg bg-surface2 border border-border-color1 ${
              !selectedRestore || mutation.isPending
                ? "cursor-not-allowed opacity-50"
                : "cursor-pointer"
            } flex items-center justify-center`}
          >
            {mutation.isPending ? "Restoring..." : "Restore"}
          </div>
        )}
      </div>
    </div>
  );
}
