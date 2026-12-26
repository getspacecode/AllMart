"use client";

import { AddPromotionReq } from "@/components/hooks/mutation/Promotion/addPromotion";
import useMyListing from "@/components/hooks/query/useListing/query/useMyListing";
import {
  ActivePromotion,
  useActivePromotions,
} from "@/components/hooks/query/usePromotion/usePromotion";
import useUser from "@/components/hooks/query/useUser";
import { CreateListingCard } from "@/components/lib/createListing/createListing";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

function getRemainingMs(
  promotions: ActivePromotion[],
  listingId: string,
  type: string | null,
  now: number,
) {
  if (!type) return 0;

  return promotions
    .filter((p) => p.listingId === listingId && p.type === type)
    .reduce(
      (max, p) => Math.max(max, new Date(p.expiresAt).getTime() - now),
      0,
    );
}

function formatRemaining(ms: number) {
  const minutes = Math.ceil(ms / 60_000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes % 60}min`;
  return `${minutes}min`;
}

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

  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const { data: user, isLoading: isLoadingUser } = useUser();

  const { data: myList, isLoading: isLoadingMyList } = useMyListing(
    user?.userId ?? "",
  );

  const {
    data: promotions = [],
    isSuccess: promotionsLoaded,
    error: promotionsError,
  } = useActivePromotions(user?.userId ?? "");

  if (promotionsError) console.log("activePromotions:", promotionsError);
  const selectedItem = myList?.find((i) => i.listingId === selectedListing);
  const canConfirm =
    !!selectedPromotion &&
    !!selectedItem &&
    promotionsLoaded &&
    getRemainingMs(
      promotions,
      selectedItem.listingId,
      selectedPromotion,
      now,
    ) === 0;

  const mutation = useMutation({
    mutationFn: AddPromotionReq,
    onSuccess: async () => {
      await query.invalidateQueries({ queryKey: ["promotion"] });
      setSelectedPromotion(null);
      setSelectedListing(null);
      router.push("/boost/promotion");
    },

    onError: (err) => {
      console.log(err);
    },
  });

  function AddPromotion() {
    if (!user?.userId || !selectedListing || !selectedPromotion) return;
    if (!canConfirm || mutation.isPending) return;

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
          </div>
        ) : isLoadingMyList || isLoadingUser ? (
          Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="w-40 h-40 bg-surface2 animate-pulse rounded-xl shrink-0"
            />
          ))
        ) : (myList?.length ?? 0) > 0 ? (
          myList?.map((item) => {
            const remaining = getRemainingMs(
              promotions,
              item.listingId,
              selectedPromotion,
              now,
            );
            const isLocked = remaining > 0;
            const isSelected = !isLocked && selectedListing === item.listingId;

            return (
              <button
                type="button"
                key={item.listingId}
                disabled={isLocked}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedListing((prev) =>
                    prev === item.listingId ? null : item.listingId,
                  )
                }
                className={`relative w-40 h-40 shrink-0 rounded-xl overflow-hidden border-2 bg-surface2 transition-all ${
                  isSelected ? "border-foreground" : "border-transparent"
                } ${isLocked ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                {item.images[0] && (
                  <Image
                    width={160}
                    height={160}
                    src={item.images[0]}
                    alt={item.title}
                    className={`w-full h-full object-cover ${
                      isLocked ? "grayscale" : ""
                    }`}
                  />
                )}

                {isLocked ? (
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-1 p-2 text-white text-xs text-center">
                    <span className="font-semibold">Already promoted</span>
                    <span>{formatRemaining(remaining)} left</span>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-2 left-2 w-5 h-5 rounded-full border-2 border-white bg-background/50 flex items-center justify-center">
                      {isSelected && (
                        <div className="w-2.5 h-2.5 bg-foreground rounded-full" />
                      )}
                    </div>
                  </>
                )}

                <div
                  className={`absolute bottom-2 right-2 text-white text-xs font-medium truncate ${
                    isLocked ? "left-2" : "left-9"
                  }`}
                >
                  {item.title}
                </div>
              </button>
            );
          })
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

      {canConfirm && (
        <button
          type="button"
          onClick={AddPromotion}
          disabled={mutation.isPending}
          className="w-full flex items-center justify-center bg-surface2 h-12 rounded-lg border border-border-color1 cursor-pointer disabled:opacity-50"
        >
          {mutation.isPending ? "Confirming..." : "Confirm purchase"}
        </button>
      )}
    </div>
  );
}
