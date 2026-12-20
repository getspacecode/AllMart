"use client";

import useGetByGivenId from "@/components/hooks/query/useRating/useByGivenId";
import useUser from "@/components/hooks/query/useUser";
import { useRouter } from "next/navigation";
import { User } from "reicon-react";

export function GivenPage() {
  const router = useRouter();

  const { data: user } = useUser();
  const { data: given } = useGetByGivenId(user?.userId ?? "");

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        <div className="flex gap-5 sm:flex-row flex-col items-center md:justify-between justify-center w-full">
          <div className="text-2xl">Listings you liked</div>

          <div
            onClick={() => router.push("/rating/received")}
            className="md:w-max w-full px-5 py-2 border border-border-color1 bg-surface2 rounded-lg cursor-pointer"
          >
            Received likes
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
            {given?.map((rating) => (
              <div
                key={rating.listingId}
                className="flex flex-col gap-3 p-3 rounded-lg bg-surface2 border border-border-color1"
              >
                {/* Fullname */}
                <div className="flex items-center gap-5">
                  {/* User pictures */}
                  <div className="flex items-center justify-center bg-surface p-2 rounded-lg">
                    <User size={25} />
                  </div>

                  {/* Fullname */}
                  <div>{rating.fullName}</div>
                </div>

                {/* Title */}
                <div className="font-semibold">{rating.title}</div>

                {/* Description */}
                <div>{rating.description}</div>

                {/* Footer */}
                <div className="text-sm text-gray-400">Liked by you</div>
              </div>
            ))}

            {given?.length === 0 && (
              <div>You haven't liked any listings yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
