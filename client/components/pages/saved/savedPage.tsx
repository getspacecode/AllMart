"use client";

import { DeleteSavedReq } from "@/components/hooks/mutation/Saved/deleteSaved";
import { useSavedByUserId } from "@/components/hooks/query/useSaved/useSavedByUserId";
import useUser from "@/components/hooks/query/useUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Bookmark, User } from "reicon-react";

export function SavedPage() {
  const router = useRouter();
  const query = useQueryClient();

  const { data: user } = useUser();

  const { data: saved } = useSavedByUserId(user?.userId ?? "");

  const formatPrice = (price: string) => {
    const isNumber = price.trim() !== "" && !isNaN(Number(price));
    return isNumber ? `${price}$` : price;
  };

  const mutation = useMutation({
    mutationFn: DeleteSavedReq,
    onSuccess: async () => {
      await query.invalidateQueries({ queryKey: ["saved"] });
      await query.invalidateQueries({ queryKey: ["savedByUserId"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  function deleteSaved(
    e: React.MouseEvent<HTMLButtonElement>,
    userId: string,
    listingId: string,
  ) {
    e.stopPropagation();
    mutation.mutate({
      userId: userId,
      listingId: listingId,
    });
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header Text */}
        <div className="text-2xl">Saved listings</div>

        <div className="w-full overflow-x-auto md:overflow-x-visible">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 w-max md:w-full">
            {saved?.map((item) => (
              <div
                key={item.savedId}
                onClick={() =>
                  router.push(
                    `/listing/list/${item.listingId}/${item.category}/${item.group}`,
                  )
                }
                className="w-full h-max px-5 py-3 rounded-lg bg-surface2 cursor-pointer flex flex-col items-start gap-5"
              >
                {/* User */}
                <div className="flex items-center gap-5">
                  {/* user profile */}
                  <div className="p-3 rounded-lg bg-surface">
                    <User size={24} />
                  </div>

                  {/* Fullname */}
                  <div>{item.fullName}</div>
                </div>

                <Image
                  src={item.images[0]}
                  alt={item.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover rounded-lg"
                />

                <h2 className="text-2xl mt-3">{item.title}</h2>

                <p className="text-lg">{formatPrice(item.price)}</p>

                {/* Bookmark */}
                <button
                  type="button"
                  onClick={(e) => deleteSaved(e, item.userId, item.listingId)}
                  className="text-blue cursor-pointer"
                >
                  <Bookmark size={24} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
