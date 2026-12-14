"use client";

import useMyListing from "@/components/hooks/query/useListing/query/useMyListing";
import useUser from "@/components/hooks/query/useUser";
import { Notes } from "reicon-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeleteListingReq } from "@/components/hooks/mutation/Listing/deleteListing";
import { ListingCard } from "./components/listingCard";

export function MyListingPage() {
  const router = useRouter();
  const [showDesc, setShowDesc] = useState<string | null>(null);
  const [showDel, setShowDel] = useState<string | null>(null);
  const [isConfirm, setIsConfirm] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const queryClient = useQueryClient();

  const { data: user } = useUser();

  const { data: myList = [], isLoading: isLoadingMyList } = useMyListing(
    user?.userId ?? "",
  );

  const formatPrice = (price: string) => {
    const isNumber = price.trim() !== "" && !isNaN(Number(price));
    return isNumber ? `${price}$` : price;
  };

  const getDiscountedPrice = (price: string, discount?: string | null) => {
    const priceNum = Number(price);
    const discountNum = Number(discount);

    if (
      price.trim() === "" ||
      isNaN(priceNum) ||
      !discount ||
      discount.trim() === "" ||
      isNaN(discountNum) ||
      discountNum <= 0
    ) {
      return null;
    }

    const discounted = priceNum - (priceNum * discountNum) / 100;
    return Math.round(discounted * 100) / 100; // zaokruži na 2 decimale
  };

  function ListingSkeleton() {
    return (
      <div className="w-full h-max p-5 rounded-lg bg-surface2 border border-border-color1 flex flex-col items-center gap-5 animate-pulse">
        {/* User row */}
        <div className="flex items-center gap-5 w-full">
          <div className="w-11 h-11 rounded-lg bg-surface" />
          <div className="h-4 w-32 rounded bg-surface" />
        </div>

        {/* Image */}
        <div className="w-full aspect-square rounded-lg bg-surface" />

        {/* Title */}
        <div className="h-4 w-3/4 rounded bg-surface self-start" />

        {/* Price */}
        <div className="h-4 w-1/4 rounded bg-surface self-start" />

        {/* Description button */}
        <div className="h-11 w-full rounded-lg bg-surface" />

        {/* Phone */}
        <div className="h-11 w-full rounded-lg bg-surface" />
      </div>
    );
  }

  const mutation = useMutation({
    mutationFn: DeleteListingReq,
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ["listings"] });
      queryClient.invalidateQueries({
        queryKey: ["myListings", user?.userId],
      });
      setShowDel(null);
    },
    onError: (err) => {
      console.log(err);
    },
  });

  function DeleteList(listingId: string) {
    if (isConfirm !== "delete list") {
      setError("Type -- delete list -- and continue");
      return;
    }

    mutation.mutate({
      listingId: listingId,
    });
  }

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return myList;

    return myList.filter((item) => {
      const title = (item.title ?? "").toLowerCase();
      const category = (item.category ?? "").toLowerCase();
      const group = (item.group ?? "").toLowerCase();
      const price = (item.price ?? "").toString().toLowerCase();

      return (
        title.includes(q) ||
        category.includes(q) ||
        group.includes(q) ||
        price.includes(q)
      );
    });
  }, [myList, search]);

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header */}
        <div className="flex items-center justify-between md:w-[80%] w-full">
          <div className="flex items-center gap-5">
            <div className="p-5 rounded-lg bg-border-color1">
              <Notes size={35} />
            </div>
            <div className="text-xl">My Listing</div>
          </div>

          <div className="text-xl flex items-center gap-5">
            <span>Total listings </span>
            {myList.length}
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-col items-start gap-2 w-full">
          <div>Search your listing</div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your listings"
            className="md:w-[50%] w-full h-12 text-sm rounded-lg px-5 outline-0 border border-border-color1"
          />
        </div>

        {/* Listing */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 w-full gap-5">
          {isLoadingMyList ? (
            Array.from({ length: 4 }).map((_, i) => <ListingSkeleton key={i} />)
          ) : myList.length === 0 ? (
            <div className="flex items-center justify-center w-full absolute text-2xl">
              You have no listings yet.
            </div>
          ) : (
            filteredList.map((item) => (
              <ListingCard
                key={item.listingId}
                item={item}
                showDesc={showDesc}
                setShowDesc={setShowDesc}
                showDel={showDel}
                setShowDel={setShowDel}
                isConfirm={isConfirm}
                setIsConfirm={setIsConfirm}
                error={error}
                DeleteList={DeleteList}
                router={router}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
