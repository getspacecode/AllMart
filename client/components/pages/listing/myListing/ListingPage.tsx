"use client";

import useMyListing from "@/components/hooks/query/useListing/query/useMyListing";
import useUser from "@/components/hooks/query/useUser";
import ImageCarousel from "@/components/lib/imageCarousel/imageCarousel";
import { Edit, Notes, User, X } from "reicon-react";
import ReactMarkdown from "react-markdown";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeleteListingReq } from "@/components/hooks/mutation/Listing/deleteListing";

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
            filteredList.map((item) => {
              const originalPrice = formatPrice(item.price);
              const discounted = getDiscountedPrice(item.price, item.discount);
              return (
                <div
                  key={item.listingId}
                  className="w-full h-max p-5 rounded-lg bg-surface2 border border-border-color1 flex flex-col items-center gap-5 relative"
                >
                  {/* User make this */}
                  <div className="flex items-center justify-between gap-5 w-full">
                    {/* Images and Fullname */}
                    <div className="flex items-center gap-5">
                      <div className="p-3 bg-surface rounded-lg">
                        <User size={25} />
                      </div>
                      {item.fullName}
                    </div>

                    {/* Edit Icon */}
                    <div
                      onClick={() =>
                        router.push(`/listing/edit/${item.listingId}`)
                      }
                      className="cursor-pointer"
                    >
                      <Edit size={20} />
                    </div>
                  </div>

                  {/* Images */}
                  <div
                    onClick={() =>
                      router.push(
                        `/listing/list/${item.listingId}/${item.category}/${item.group}`,
                      )
                    }
                    className="w-full"
                  >
                    <ImageCarousel images={item.images} alt={item.title} />
                  </div>

                  {/* Title */}
                  <div className="flex items-start w-full">{item.title}</div>

                  {/* Price */}
                  <div className="flex items-start w-full">
                    {discounted !== null ? (
                      <>
                        <span className="line-through text-gray-500">
                          {originalPrice}
                        </span>
                        <span className="text-red font-bold ml-2">
                          {discounted}$
                        </span>
                      </>
                    ) : (
                      <span>{originalPrice}</span>
                    )}
                  </div>

                  {/* Description */}
                  <div className="flex flex-col items-center w-full gap-2">
                    <div
                      onClick={() =>
                        setShowDesc(
                          showDesc === item.listingId ? null : item.listingId,
                        )
                      }
                      className="w-full bg-surface p-3 rounded-lg cursor-pointer flex items-start"
                    >
                      {showDesc === item.listingId
                        ? "Hide Description"
                        : "Show Description"}
                    </div>

                    {showDesc === item.listingId && (
                      <div className="w-full whitespace-pre-wrap p-3 rounded-lg bg-surface">
                        <ReactMarkdown
                          components={{
                            ol: (props) => (
                              <ol
                                className="flex flex-col gap-2 my-2"
                                {...props}
                              />
                            ),
                            li: ({ children }) => (
                              <li className="flex items-start gap-3 [counter-increment:item] before:content-[counter(item)] before:flex before:items-center before:justify-center before:shrink-0 before:w-6 before:h-6 before:rounded-full before:bg-border-color2 before:text-xs before:font-bold">
                                <span>{children}</span>
                              </li>
                            ),
                            strong: (props) => (
                              <strong className="font-bold" {...props} />
                            ),
                            em: (props) => <em className="italic" {...props} />,
                          }}
                        >
                          {item.description}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {/* Phone Number */}
                  <>
                    {item.showPhoneNumber && (
                      <div
                        onClick={() =>
                          router.push(`https://wa.me/${item.phoneNumber}`)
                        }
                        className="w-full py-3 bg-surface rounded-lg flex items-center justify-center cursor-pointer"
                      >
                        {item.phoneNumber}
                      </div>
                    )}
                  </>

                  {/* Delete Section */}
                  <div
                    onClick={() =>
                      setShowDel(
                        showDel === item.listingId ? null : item.listingId,
                      )
                    }
                    className="text-red-500 text-sm underline cursor-pointer"
                  >
                    Delete
                  </div>

                  {showDel === item.listingId && (
                    <div className="absolute inset-0 z-50 px-5 flex items-center justify-center w-full backdrop-blur-lg bg-surface/50">
                      {/* Close */}
                      <div
                        onClick={() => setShowDel(null)}
                        className="cursor-pointer absolute top-5 left-5"
                      >
                        <X size={20} />
                      </div>

                      {/* Confirm text */}
                      <div className="w-full flex flex-col items-center gap-5">
                        {/* Header */}
                        <div>Enter "delete list" in the box below</div>

                        {/* Inputs */}
                        <div className="w-full flex items-center justify-center">
                          <input
                            type="text"
                            value={isConfirm}
                            onChange={(e) => setIsConfirm(e.target.value)}
                            placeholder="Enter text to confirm"
                            className="outline-0 border border-border-color1 w-full h-12 rounded-lg px-5"
                          />
                        </div>

                        {/* Delete btn */}
                        <div
                          onClick={() => DeleteList(item.listingId)}
                          className="w-full h-12 rounded-lg bg-red cursor-pointer hover:bg-red/80 transition-all duration-200 ease-in-out flex items-center justify-center px-5 py-5"
                        >
                          Delete
                        </div>

                        {/* Error */}
                        {error && (
                          <div className="text-sm text-red-500">{error}</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
