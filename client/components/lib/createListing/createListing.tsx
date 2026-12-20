"use client";

import { useRouter } from "next/navigation";
import { Box } from "reicon-react";

export function CreateListingCard() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center w-full">
      <div className="flex flex-col items-center gap-5 p-5 rounded-lg h-80 lg:w-[60%] md:w-[80%] w-full border-2 border-border-color1">
        {/* Header */}
        <div className="lg:text-2xl text-sm">Create listings</div>

        {/* Box */}
        <div>
          <Box size={45} />
        </div>

        {/* Create Listing Btn */}
        <div className="flex items-end justify-center h-full w-full">
          <div
            className="w-full h-12 flex items-center justify-center text-sm rounded-lg bg-surface2 cursor-pointer border border-border-color1"
            onClick={() => router.push("/listing/add-listing")}
          >
            Create listing
          </div>
        </div>
      </div>
    </div>
  );
}
