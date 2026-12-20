"use client";

import usePromotion from "@/components/hooks/query/usePromotion/usePromotion";
import { useRouter } from "next/navigation";
import {
  Crown,
  Edit,
  Home2,
  Ranking2,
  Star5,
  User,
  Verified,
  X,
} from "reicon-react";
import ReactMarkdown from "react-markdown";
import ImageCarousel from "@/components/lib/imageCarousel/imageCarousel";

export function ListingCard({
  item,
  showDesc,
  setShowDesc,
  showDel,
  setShowDel,
  isConfirm,
  setIsConfirm,
  error,
  DeleteList,
  router,
}: {
  item: any;
  showDesc: string | null;
  setShowDesc: (v: string | null) => void;
  showDel: string | null;
  setShowDel: (v: string | null) => void;
  isConfirm: string;
  setIsConfirm: (v: string) => void;
  error: string;
  DeleteList: (id: string) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const { data: promotion } = usePromotion(item.listingId);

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

  const originalPrice = formatPrice(item.price);
  const discounted = getDiscountedPrice(item.price, item.discount);

  return (
    <div
      key={item.listingId}
      className={`w-full min-w-0 h-max p-5 rounded-lg ${
        promotion?.type === "visibility"
          ? "bg-surface2"
          : promotion?.type === "featured"
            ? "bg-yellow"
            : "bg-surface2"
      } border border-border-color1 flex flex-col items-center gap-5 relative`}
    >
      {/* badges */}
      <div className="flex items-center gap-5">
        {promotion?.type === "visibility" ? (
          <div className="flex items-center gap-5">
            Visibility
            <Ranking2 size={24} />
          </div>
        ) : promotion?.type === "featured" ? (
          <div className="flex items-center gap-5">
            Featured
            <Star5 size={24} />
          </div>
        ) : promotion?.type === "premium" ? (
          <div className="flex items-center gap-5">
            Premium
            <Crown size={24} />
          </div>
        ) : promotion?.type === "homepage" ? (
          <div className="flex items-center gap-5">
            Home page
            <Home2 size={24} />
          </div>
        ) : null}
      </div>

      {/* User make this */}
      <div className="flex items-center justify-between gap-5 w-full">
        {/* Images and Fullname */}
        <div className="flex items-center gap-5">
          <div className="p-3 bg-surface rounded-lg">
            <User size={25} />
          </div>
          <div className="flex items-center gap-2">
            {item.fullName}
            {promotion?.type === "premium" && (
              <Verified size={20} color="lightblue" weight="Filled" />
            )}
          </div>
        </div>

        {/* Edit Icon */}
        <div
          onClick={() => router.push(`/listing/edit/${item.listingId}`)}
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
            <span className="line-through text-gray-500">{originalPrice}</span>
            <span className="text-red font-bold ml-2">{discounted}$</span>
          </>
        ) : (
          <span>{originalPrice}</span>
        )}
      </div>

      {/* Description */}
      <div className="flex flex-col items-center w-full gap-2">
        <div
          onClick={() =>
            setShowDesc(showDesc === item.listingId ? null : item.listingId)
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
                  <ol className="flex flex-col gap-2 my-2" {...props} />
                ),
                li: ({ children }) => (
                  <li className="flex items-start gap-3 [counter-increment:item] before:content-[counter(item)] before:flex before:items-center before:justify-center before:shrink-0 before:w-6 before:h-6 before:rounded-full before:bg-border-color2 before:text-xs before:font-bold">
                    <span>{children}</span>
                  </li>
                ),
                strong: (props) => <strong className="font-bold" {...props} />,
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
            onClick={() => router.push(`https://wa.me/${item.phoneNumber}`)}
            className="w-full py-3 bg-surface rounded-lg flex items-center justify-center cursor-pointer"
          >
            {item.phoneNumber}
          </div>
        )}
      </>

      {/* Delete Section */}
      <div
        onClick={() =>
          setShowDel(showDel === item.listingId ? null : item.listingId)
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
            {error && <div className="text-sm text-red-500">{error}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
