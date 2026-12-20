"use client";

import useMyListing from "@/components/hooks/query/useListing/query/useMyListing";
import useGetByReceivedId from "@/components/hooks/query/useRating/useByReceivedId";
import useUser from "@/components/hooks/query/useUser";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function ReceivedPage() {
  const router = useRouter();
  const { data: user } = useUser();

  const { data: received } = useGetByReceivedId(user?.userId ?? "");
  const { data: myList } = useMyListing(user?.userId ?? "");

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header text */}
        <div className="flex gap-5 sm:flex-row flex-col items-center md:justify-between justify-center w-full">
          <div className="text-2xl">Your ads have been reviewed</div>
          <div
            onClick={() => router.push("/rating/given")}
            className="md:w-max w-full px-5 py-2 border border-border-color1 bg-surface2 rounded-lg cursor-pointer"
          >
            Given likes
          </div>
        </div>

        {/* Listings */}
        <div className="w-full overflow-x-auto md:overflow-x-visible snap-x snap-mandatory">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 w-max md:w-full">
            {myList?.map((item) => {
              const listingRatings =
                received?.filter(
                  (rating) => rating.listingId === item.listingId,
                ) ?? [];

              return (
                <div
                  key={item.listingId}
                  className="flex items-start gap-5 w-full p-2 rounded-lg bg-surface2 border border-border-color1"
                >
                  {item.images[0] && (
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      width={150}
                      height={150}
                      className="rounded-lg"
                    />
                  )}

                  <div className="flex items-start flex-col gap-5">
                    <div>{item.title}</div>

                    <div className="flex items-center gap-2">
                      <span>Likes:</span>
                      {listingRatings?.length}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
