"use client";

import { useParams, useRouter } from "next/navigation";
import { MessageEdit } from "reicon-react";
import { FirstSection } from "./section/firstSection";
import { useState } from "react";
import { SecondSection } from "./section/secondSection";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EditListingReq } from "@/components/hooks/mutation/Listing/editListing";

export function EditListingPage() {
  const router = useRouter();
  const Param = useParams<{ id: string }>();
  const listingId = Param.id;

  // State from FirstSection
  const [advInput, setAdvInput] = useState("");
  const [category, setCategory] = useState("");
  const [group, setGroup] = useState("");

  // State from SecondSection
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [mode, setMode] = useState<"free" | "contact" | null>(null);
  const [showPhone, setShowPhone] = useState(false);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: EditListingReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["listings"] });
      await queryClient.invalidateQueries({
        queryKey: ["myListings"],
      });
      router.push("/listing/my-listing");
    },
    onError: (err) => {
      console.log(err);
    },
  });

  function EditListing() {
    let selectedPrice: string;

    if (mode === "free") {
      selectedPrice = "Free";
    } else if (mode === "contact") {
      selectedPrice = "Contact";
    } else if (price !== "") {
      selectedPrice = price;
    } else {
      return;
    }

    mutation.mutate({
      newTitle: advInput,
      newCategory: category,
      newGroup: group,
      newDescription: description,
      newPrice: selectedPrice,
      newShowPhone: showPhone,
      listingId: listingId,
      discount: discount,
    });
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header */}
        <div className="flex items-center justify-start md:w-[80%] w-full">
          <div className="flex items-center gap-5">
            <div className="p-5 rounded-lg bg-border-color1">
              <MessageEdit size={35} />
            </div>
            <div className="text-xl">Editing Listing</div>
          </div>
        </div>

        {/* First Section */}
        <FirstSection
          newAdvInput={advInput}
          setNewAdvInput={setAdvInput}
          newCategory={category}
          setNewCategory={setCategory}
          newGroup={group}
          setNewGroup={setGroup}
          listingId={listingId}
        />

        {/* Second Section */}
        <SecondSection
          newDescription={description}
          setNewDescription={setDescription}
          newPrice={price}
          setNewPrice={setPrice}
          discount={discount}
          setDiscount={setDiscount}
          newMode={mode}
          setNewMode={setMode}
          showNewPhone={showPhone}
          setNewShowPhone={setShowPhone}
          listingId={listingId}
        />

        {/* Edit and Back btn */}
        <div className="flex md:flex-row flex-col items-center gap-5 lg:w-[80%] md:w-[90%] w-full">
          {/* Edit Btn */}
          <div
            onClick={EditListing}
            className="w-full h-12 rounded-lg bg-surface flex items-center justify-center cursor-pointer hover:bg-surface/80 transition-all duration-300 ease-in-out"
          >
            Edit listing
          </div>

          {/* Back Btn */}
          <div
            onClick={() => router.push("/listing/my-listing")}
            className="w-full h-12 rounded-lg bg-surface flex items-center justify-center cursor-pointer hover:bg-surface/80 transition-all duration-300 ease-in-out"
          >
            Back
          </div>
        </div>
      </div>
    </div>
  );
}
