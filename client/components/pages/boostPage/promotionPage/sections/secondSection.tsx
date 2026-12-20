"use client";

import { AddPromotionReq } from "@/components/hooks/mutation/Promotion/addPromotion";
import useMyListing from "@/components/hooks/query/useListing/query/useMyListing";
import useUser from "@/components/hooks/query/useUser";
import { CreateListingCard } from "@/components/lib/createListing/createListing";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";

export function SecondSection({
  selectedListing,
  setSelectedListing,
  selectedPromotion,
  setSelectedPromotion,
}: {
  selectedListing: string | null;
  setSelectedListing: Dispatch<SetStateAction<string | null>>;
  selectedPromotion: string | null;
  setSelectedPromotion: Dispatch<SetStateAction<string | null>>;
}) {
  const query = useQueryClient();

  const router = useRouter();
  const [balance, setBalance] = useState(0);

  const { data: user, isLoading: isLoadingUser } = useUser();

  const { data: myList, isLoading: isLoadingMyList } = useMyListing(
    user?.userId ?? "",
  );

  const mutation = useMutation({
    mutationFn: AddPromotionReq,
    onSuccess: async () => {
      await query.invalidateQueries({ queryKey: ["promotion"] });
      setSelectedPromotion(null);
      setSelectedListing(null);
    },

    onError: (err) => {
      console.log(err);
    },
  });

  async function AddPromotion() {
    if (!user?.userId || !selectedListing || !selectedPromotion) return;

    mutation.mutate({
      userId: user.userId,
      listingId: selectedListing,
      type: selectedPromotion,
    });
  }

  return (
    <div className="w-full flex flex-col items-start gap-5">
      {/* Your balance */}
      <div className="bg-surface p-5 rounded-lg flex items-center gap-5">
        <div>Your balance: </div>
        <div>{balance}$</div>
      </div>

      {/* Listing */}
      <div className="overflow-x-auto flex items-center gap-5 snap-x snap-mandatory scroll-smooth w-full">
        {!selectedPromotion ? (
          <div className="w-full flex flex-col items-center gap-5">
            <div>First, select a promotion, then continue.</div>
            <div
              onClick={() => router.push("/boost/promotion")}
              className="h-12 lg:w-[50%] md:w-[80%] w-full bg-surface2 rounded-lg cursor-pointer flex items-center justify-center"
            >
              Go back!
            </div>
          </div>
        ) : isLoadingMyList || isLoadingUser ? (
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
                setSelectedListing((prev) =>
                  prev === item.listingId ? null : item.listingId,
                )
              }
              className={`relative w-40 shrink-0 cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                selectedListing === item.listingId
                  ? "border-foreground"
                  : "border-transparent"
              }`}
            >
              {item.images[0] && (
                <Image
                  width={160}
                  height={160}
                  src={item.images[0]}
                  alt={item.title}
                  className="w-40 h-40 object-cover"
                />
              )}

              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity" />

              <div className="absolute bottom-2 left-2 w-5 h-5 rounded-full border-2 border-white bg-background/50 flex items-center justify-center">
                {selectedListing === item.listingId && (
                  <div className="w-2.5 h-2.5 bg-foreground rounded-full" />
                )}
              </div>

              <div className="absolute bottom-2 right-2 left-9 text-white text-xs font-medium truncate">
                {item.title}
              </div>
            </div>
          ))
        ) : (
          <CreateListingCard />
        )}
      </div>

      <div className="flex items-center justify-center w-full">
        <div
          onClick={() => router.push("/boost/promotion")}
          className="h-12 lg:w-[50%] md:w-[80%] w-full bg-surface2 rounded-lg cursor-pointer flex items-center justify-center"
        >
          Go back!
        </div>
      </div>

      {selectedPromotion && selectedListing && (
        <div className="w-full flex items-center justify-center bg-surface2 h-12 rounded-lg border border-border-color1 cursor-pointer">
          Confirm purchace
        </div>
      )}
    </div>
  );
}
