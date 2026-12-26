"use client";

import usePromotion from "@/components/hooks/query/usePromotion/usePromotion";
import ImageCarousel from "@/components/lib/imageCarousel/imageCarousel";
import { useRouter } from "next/navigation";
import { Crown2 } from "reicon-react";

export default function HomeListingCard({ item }: { item: any }) {
  const router = useRouter();
  const { data: promotion } = usePromotion(item.listingId);

  if (promotion?.type !== "homepage" && promotion?.type !== "visibility") {
    return null;
  }

  const formatPrice = (price: string) => {
    const isNumber = price.trim() !== "" && !isNaN(Number(price));
    return isNumber ? `${price}$` : price;
  };

  const getDiscountedPrice = (price: string, discount?: string | null) => {
    const priceNum = Number(price);
    const discountNum = Number(discount);

    if (
      !price.trim() ||
      isNaN(priceNum) ||
      !discount ||
      isNaN(discountNum) ||
      discountNum <= 0
    ) {
      return null;
    }

    return Math.round((priceNum - (priceNum * discountNum) / 100) * 100) / 100;
  };

  const discounted = getDiscountedPrice(item.price, item.discount);

  return (
    <div
      className={`w-full h-max py-3 px-5 rounded-lg flex flex-col items-start gap-5 bg-surface2 cursor-pointer`}
      onClick={() =>
        router.push(
          `/listing/list/${item.listingId}/${item.category}/${item.group}`,
        )
      }
    >
      {/* Promotion */}
      {(promotion?.type === "homepage" || promotion?.type === "visibility") && (
        <div className="text-sm font-semibold">
          <Crown2 size={20} />
        </div>
      )}

      {/* Title */}
      <div className="text-lg">{item.title}</div>

      {/* Images */}
      <div className="w-full">
        <ImageCarousel images={item.images} alt={item.title} />
      </div>

      {/* Price */}
      <div className="flex items-center justify-between w-full">
        <div className="text-lg">
          {discounted !== null ? (
            <>
              <span className="line-through text-gray-500">
                {formatPrice(item.price)}
              </span>
              <span className="ml-2">{discounted}$</span>
            </>
          ) : (
            formatPrice(item.price)
          )}
        </div>
        <span className="text-xs opacity-60 capitalize">{item.category}</span>
      </div>
    </div>
  );
}
