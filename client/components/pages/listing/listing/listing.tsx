"use client";

import useListingById from "@/components/hooks/query/useListing/query/useListingById";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowRight2,
  Bookmark,
  Call,
  ForwardRight,
  Like2,
  Refresh,
  Repeat,
  Rocket,
  User,
} from "reicon-react";
import ImageCarousel from "./components/ImageCarousel";
import useUser from "@/components/hooks/query/useUser";
import ReactMarkdown from "react-markdown";
import { useState } from "react";
import { IsShared } from "./components/isShare";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AddRatingReq } from "@/components/hooks/mutation/Rating/addRating";
import RatingModal from "./components/IsRating";
import useGetByListingId from "@/components/hooks/query/useRating/useGetByListingId";
import Carousel from "@/components/lib/Carousel/carousel";
import { DeleteRatingReq } from "@/components/hooks/mutation/Rating/removeRating";
import { useSaved } from "@/components/hooks/query/useSaved/useSaved";
import { AddSavedReq } from "@/components/hooks/mutation/Saved/addSaved";
import { DeleteSavedReq } from "@/components/hooks/mutation/Saved/deleteSaved";

export function ListingPage() {
  const router = useRouter();
  const Param = useParams<{ id: string }>();
  const listingId = Param.id;
  const queryClient = useQueryClient();

  const [isShare, setIsShare] = useState(false);
  const [isRating, setIsRating] = useState(false);

  const { data: list, isLoading: isLoadingList } = useListingById(listingId);
  const { data: user } = useUser();
  const { data: rating } = useGetByListingId(listingId);
  const { data: saved } = useSaved(list?.listingId ?? "");

  const formatPrice = (price?: string | number | null) => {
    if (price === undefined || price === null) return "";

    const value = String(price).trim();
    if (value === "") return "";

    const isNumber = !isNaN(Number(value));
    return isNumber ? `${value}$` : value;
  };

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

  const isOwner =
    !!user?.userId && !!list?.userId && user.userId === list.userId;

  const hasLiked = (rating ?? []).some((item) => item.givenId === user?.userId);
  const hasSaved = (saved ?? []).some(
    (item) => item.listingId === list?.listingId,
  );

  const handleLike = async () => {
    if (!user?.userId || !list?.listingId) return;

    try {
      if (hasLiked) {
        await DeleteRatingReq({
          receivedId: user.userId,
        });
      } else {
        setIsRating(true);
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ["getByListingId"],
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaved = async () => {
    if (!user?.userId || !list?.listingId) return;

    try {
      if (hasSaved) {
        await DeleteSavedReq({
          userId: user.userId,
          listingId: list.listingId,
        });
      } else {
        await AddSavedReq({
          userId: user.userId,
          listingId: list.listingId,
          fullName: list.fullName,
        });
      }

      await queryClient.invalidateQueries({
        queryKey: ["saved"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["savedByUserId"],
      });
    } catch (error) {
      console.error(error);
    }
  };

  const socialBtn = [
    {
      index: 1,
      icon: (
        <Like2
          size={24}
          fill={hasLiked ? "currentColor" : "none"}
          className={hasLiked ? "text-blue-500" : "text-white"}
        />
      ),
      onClick: handleLike,
    },
    {
      index: 2,
      icon: (
        <Bookmark
          size={24}
          fill={hasSaved ? "currentColor" : "none"}
          className={hasSaved ? "text-blue-500" : "text-white"}
        />
      ),
      onClick: handleSaved,
    },
    {
      index: 3,
      icon: <ForwardRight size={24} />,
      onClick: () => setIsShare((prev) => !prev),
    },
  ];

  const ListingOffer = [
    {
      index: 2,
      text: "Promotion",
      icon: <Rocket size={20} />,
      href: "/boost/promotion",
    },
    {
      index: 3,
      text: "Restore",
      icon: <Repeat size={20} />,
      href: "/boost/restore",
    },
  ];

  return (
    <div
      onClick={() => setIsShare(false)}
      className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25"
    >
      <div className="flex flex-col items-center gap-5 w-full relative">
        {/* Header Text */}
        <div className="flex items-center md:justify-start justify-center w-full gap-5">
          {/* Avatar */}
          <div className="p-3 rounded-lg bg-surface">
            <User size={30} />
          </div>

          {/* Full name */}
          <div className="text-xl">{list?.fullName}</div>
        </div>

        {/* Listing Info */}
        <div className="flex xl:flex-row flex-col gap-5 xl:items-stretch items-center lg:w-[80%] md:w-[90%] w-full bg-surface2 p-5 rounded-lg">
          {/* Image */}
          <div className="w-full max-w-125 aspect-square shrink-0">
            <ImageCarousel
              images={list?.images ?? []}
              alt={list?.title ?? ""}
              className="w-full h-full"
            />
          </div>

          <div className="flex flex-col justify-between gap-5 w-full xl:flex-1">
            {/* Titles */}
            <div className="flex flex-col items-start gap-5">
              {/* Category and Group */}
              <div className="flex items-center text-sm">
                <div>
                  {isLoadingList ? (
                    <div className="px-10 py-2 rounded-full bg-neutral-800/50 animate-pulse" />
                  ) : (
                    list?.category
                  )}
                </div>
                <div>
                  {isLoadingList ? (
                    <div className="px-2 py-2 rounded-full bg-neutral-800/50 animate-pulse" />
                  ) : (
                    <ArrowRight2 size={18} />
                  )}
                </div>
                <div>
                  {isLoadingList ? (
                    <div className="px-10 py-2 rounded-full bg-neutral-800/50 animate-pulse" />
                  ) : (
                    list?.group
                  )}
                </div>
              </div>

              {/* Titles */}
              <div className="lg:text-2xl md:text-xl text-lg">
                {isLoadingList ? (
                  <div className="px-25 py-5 rounded-full bg-neutral-800/50 animate-pulse" />
                ) : (
                  list?.title
                )}
              </div>

              {/* Price */}
              <div className="lg:text-2xl md:text-xl text-lg">
                {isLoadingList ? (
                  <div className="px-15 py-3 rounded-full bg-neutral-800/50 animate-pulse" />
                ) : (
                  formatPrice(list?.price)
                )}
              </div>

              {/* Created At */}
              <div className="text-border-color2 text-sm flex items-center gap-5">
                {isLoadingList ? (
                  <div className="px-15 py-3 rounded-full bg-neutral-800/50 animate-pulse" />
                ) : (
                  timeAgo(list?.createdAt)
                )}

                {isOwner && <Refresh size={20} className="cursor-pointer" />}
              </div>
            </div>

            {/* Social Btn */}
            <div className="flex items-center w-full justify-between">
              {/* Social btn */}
              <div className="flex items-center gap-5">
                {socialBtn.map((item) => (
                  <div
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      item.onClick?.();
                    }}
                    key={item.index}
                  >
                    {item.icon}
                  </div>
                ))}
              </div>

              {/* Message */}
              <div className="w-[50%]">
                {isOwner ? (
                  <div
                    onClick={() =>
                      router.push(`/listing/edit/${list.listingId}`)
                    }
                    className="w-full h-12 rounded-lg bg-border-color1 flex items-center justify-center text-lg cursor-pointer"
                  >
                    Edit listing
                  </div>
                ) : (
                  <div className="w-full h-12 rounded-lg bg-border-color1 flex items-center justify-center text-lg cursor-pointer">
                    Messages
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="flex items-center justify-center lg:w-[80%] md:w-[90%] w-full bg-surface2 p-5 rounded-lg">
          {/* Description */}
          <div className="flex flex-col items-start gap-5 w-full">
            <div>Description</div>
            <div className="w-full whitespace-pre-wrap">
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
                  strong: (props) => (
                    <strong className="font-bold" {...props} />
                  ),
                  em: (props) => <em className="italic" {...props} />,
                }}
              >
                {list?.description}
              </ReactMarkdown>
            </div>
          </div>
        </div>

        {/* Listing Info */}
        <div className="flex flex-col gap-5 items-start lg:w-[80%] md:w-[90%] w-full bg-surface2 p-5 rounded-lg">
          <div>Information</div>

          <div className="flex items-center gap-5">
            <User size={24} />
            {list?.fullName} {isOwner && "(You)"}
          </div>

          <div
            onClick={() => router.push(`https://wa.me/${list?.phoneNumber}`)}
            className="flex items-center gap-5 cursor-pointer"
          >
            <Call size={24} />
            {list?.showPhoneNumber ? list.phoneNumber : "Contact"}
          </div>
        </div>

        {/* Boost listing */}
        <>
          {isOwner && (
            <div className="flex flex-col gap-5 items-start lg:w-[80%] md:w-[90%] w-full bg-surface2 p-5 rounded-lg">
              <div className="md:text-lg text-sm">Boost this post</div>

              {/* Offers */}
              <div className="flex flex-col items-start gap-5">
                {ListingOffer.map((item) => (
                  <div
                    key={item.index}
                    onClick={() => router.push(item.href)}
                    className="flex items-center gap-5 cursor-pointer hover:bg-surface px-5 py-3 rounded-lg transition-all duration-200 ease-in-out"
                  >
                    <div>{item.icon}</div>
                    <div>{item.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>

        {/* Rating */}
        <div className="flex items-center justify-center lg:w-[80%] md:w-[90%] w-full">
          <Carousel
            items={(Array.isArray(rating) ? rating : []).map((item) => (
              <div
                key={`${item.givenId}-${item.listingId}`}
                className="bg-surface2 rounded-lg p-5 w-full min-h-35 flex flex-col gap-3"
              >
                {/* User */}
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-surface3 flex items-center justify-center p-3 border border-border-color1">
                    <User size={24} />
                  </div>
                  <div>{item.fullName}</div>
                </div>

                {/* title */}
                <p className="text-lg">{item.title}</p>

                {/* Description */}
                <p>{item.description}</p>
              </div>
            ))}
          />
        </div>

        {isShare && <IsShared />}
        {isRating && (
          <RatingModal
            isOpen={isRating}
            onClose={() => setIsRating(false)}
            receivedId={user?.userId ?? ""}
            givenId={list?.userId ?? ""}
            listingId={list?.listingId ?? ""}
          />
        )}
      </div>
    </div>
  );
}
