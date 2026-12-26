"use client";

import useListing from "@/components/hooks/query/useListing/query/useListing";
import { categories } from "@/components/lib/category/category";
import ImageCarousel from "@/components/lib/imageCarousel/imageCarousel";
import { useEffect, useState } from "react";
import HomeListingCard from "./components/HomeListingCard";
import { useRouter } from "next/navigation";
import PremiumListingCard from "./components/PremiumListingCard";

export function HomePage() {
  const router = useRouter();
  const [randomCategories, setRandomCategories] = useState<typeof categories>(
    [],
  );
  const { data: listing, isLoading } = useListing();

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
    return Math.round(discounted * 100) / 100;
  };

  useEffect(() => {
    const shuffled = [...categories];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setRandomCategories(shuffled.slice(0, 10));
  }, []);

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex items-start justify-center gap-5 w-full">
        {/* Category */}
        <div className="lg:flex hidden flex-col gap-2 items-start px-5 py-3 rounded-lg bg-surface2">
          <div>Categories: </div>
          {categories.map((item) => (
            <div key={item.id} className="text-sm">
              {item.name}
            </div>
          ))}
        </div>
        {/* Listings */}
        <div className="flex flex-col gap-8 w-full min-w-0">
          {/* Popular Categories */}
          <section className="flex flex-col gap-4 bg-surface2 rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Popular Categories</h2>
              <span className="text-sm opacity-60 cursor-pointer">Explore</span>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
              {randomCategories.map((item) => (
                <div
                  key={item.id}
                  className="shrink-0 snap-start rounded-xl bg-surface px-5 py-3 transition-colors hover:bg-surface/70 cursor-pointer"
                >
                  <span className="whitespace-nowrap text-sm font-medium">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Phone Category Listings */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Phones</h2>
              <h4 className="cursor-pointer opacity-50">View all</h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {isLoading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-surface2 p-3 sm:p-4 flex flex-col gap-4 animate-pulse"
                    >
                      <div className="h-5 w-3/4 rounded-md bg-surface" />
                      <div className="aspect-square rounded-lg bg-surface" />
                      <div className="flex justify-between">
                        <div className="h-5 w-16 rounded-md bg-surface" />
                        <div className="h-5 w-12 rounded-md bg-surface" />
                      </div>
                    </div>
                  ))
                : listing
                    ?.filter((item) => item.category === "phones")
                    ?.slice(0, 4)
                    ?.map((item) => (
                      <div
                        key={item.listingId}
                        onClick={() =>
                          router.push(
                            `/listing/list/${item.listingId}/${item.category}/${item.group}`,
                          )
                        }
                        className="min-w-0 rounded-xl bg-surface2 p-3 sm:p-4 flex flex-col gap-4 cursor-pointer"
                      >
                        <div className="text-base font-medium line-clamp-2">
                          {item.title}
                        </div>

                        <ImageCarousel images={item.images} alt={item.title} />

                        <div className="flex items-center justify-between gap-2">
                          <div className="text-sm sm:text-base font-semibold">
                            {getDiscountedPrice(item.price, item.discount) !==
                            null ? (
                              <>
                                <span className="line-through opacity-50">
                                  {formatPrice(item.price)}
                                </span>
                                <span className="ml-2">
                                  {getDiscountedPrice(
                                    item.price,
                                    item.discount,
                                  )}
                                  $
                                </span>
                              </>
                            ) : (
                              formatPrice(item.price)
                            )}
                          </div>

                          <span className="text-xs opacity-60 capitalize">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    ))}
            </div>
          </section>

          {/* Homepage Promotion Listings */}
          <section className="flex flex-col gap-4 w-full">
            <div className="flex items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Featured Listings</h2>
              <h4 className="cursor-pointer opacity-50">View all</h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5 w-full">
              {listing?.map((item) => (
                <div key={item.listingId} className="min-w-0">
                  <HomeListingCard item={item} />
                </div>
              ))}
            </div>
          </section>

          {/* Latest Listings */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Latest Listings</h2>
              <h4 className="cursor-pointer opacity-50">View all</h4>
            </div>
            {/* Latest listings go here */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {isLoading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-surface2 p-3 sm:p-4 flex flex-col gap-4 animate-pulse"
                    >
                      <div className="h-5 w-3/4 rounded-md bg-surface" />
                      <div className="aspect-square rounded-lg bg-surface" />
                      <div className="flex justify-between">
                        <div className="h-5 w-16 rounded-md bg-surface" />
                        <div className="h-5 w-12 rounded-md bg-surface" />
                      </div>
                    </div>
                  ))
                : listing
                    ?.sort(
                      (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime(),
                    )
                    ?.slice(0, 4)
                    ?.map((item) => (
                      <div
                        key={item.listingId}
                        onClick={() =>
                          router.push(
                            `/listing/list/${item.listingId}/${item.category}/${item.group}`,
                          )
                        }
                        className="min-w-0 rounded-xl bg-surface2 p-3 sm:p-4 flex flex-col gap-4 cursor-pointer"
                      >
                        <div className="text-base font-medium line-clamp-2">
                          {item.title}
                        </div>

                        <ImageCarousel images={item.images} alt={item.title} />

                        <div className="flex items-center justify-between gap-2">
                          <div className="text-sm sm:text-base font-semibold">
                            {getDiscountedPrice(item.price, item.discount) !==
                            null ? (
                              <>
                                <span className="line-through opacity-50">
                                  {formatPrice(item.price)}
                                </span>
                                <span className="ml-2">
                                  {getDiscountedPrice(
                                    item.price,
                                    item.discount,
                                  )}
                                  $
                                </span>
                              </>
                            ) : (
                              formatPrice(item.price)
                            )}
                          </div>

                          <span className="text-xs opacity-60 capitalize">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    ))}
            </div>
          </section>

          {/* Premium Promotion Listings */}
          <section className="flex flex-col gap-4 w-full">
            <div className="flex items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Premium Listings</h2>
              <h4 className="cursor-pointer opacity-50">View all</h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5 w-full">
              {listing?.map((item) => (
                <div key={item.listingId} className="min-w-0">
                  <PremiumListingCard item={item} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
