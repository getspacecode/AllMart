"use client";

import { Notes2 } from "reicon-react";
import { FirstSection } from "./section/firstSection";
import { SecondSection } from "./section/secondSection";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AddListingReq } from "@/components/hooks/mutation/Listing/addListing";
import useUser from "@/components/hooks/query/useUser";
import { getNotificationPrefs } from "../../notification/notificationCenter/lib/notificationPrefs";
import { showSuccess } from "@/components/lib/toaster/CustomToaster";

export function AddListingPage() {
  const router = useRouter();
  const prefs = getNotificationPrefs();

  // State from FirstSection
  const [advInput, setAdvInput] = useState("");
  const [category, setCategory] = useState("");
  const [group, setGroup] = useState("");

  // State from SecondSection
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [mode, setMode] = useState<"free" | "contact" | null>(null);
  const [showPhone, setShowPhone] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const { data: user } = useUser();

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: AddListingReq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listings"] });
      queryClient.invalidateQueries({ queryKey: ["myListings", user?.userId] });
      setAdvInput("");
      setCategory("");
      setGroup("");
      setDescription("");
      setPrice("");
      setMode(null);
      setShowPhone(false);
      setImages([]);
    },
    onError: (err) => {
      console.log(err);
    },
  });

  function addListing() {
    if (!user) return;

    let selectedPrice: string;

    if (mode === "free") {
      selectedPrice = "Free";
    } else if (mode === "contact") {
      selectedPrice = "Contact";
    } else if (price !== "") {
      selectedPrice = price;
    } else {
      alert("Unesi cenu ili izaberi Free/Contact");
      return;
    }

    if (prefs["1"] === "yes") {
      showSuccess("Your listing was added");
    }

    mutation.mutate({
      userId: user?.userId,
      title: advInput,
      category: category,
      group: group,
      images: images,
      price: selectedPrice,
      description: description,
      showPhoneNumber: showPhone,
      fullName: user.fullName,
      phoneNumber: user.phoneNumber,
    });
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header text */}
        <div className="flex items-center md:w-[80%] w-full md:justify-start justify-center gap-5">
          <div className="p-5 rounded-lg bg-border-color1">
            <Notes2 size={35} />
          </div>
          <div className="text-xl">Create Listing</div>
        </div>

        {/* First Section*/}
        <FirstSection
          advInput={advInput}
          setAdvInput={setAdvInput}
          category={category}
          setCategory={setCategory}
          group={group}
          setGroup={setGroup}
        />

        {/* Second Section*/}
        <SecondSection
          description={description}
          setDescription={setDescription}
          price={price}
          setPrice={setPrice}
          mode={mode}
          setMode={setMode}
          showPhone={showPhone}
          setShowPhone={setShowPhone}
          images={images}
          setImages={setImages}
        />

        {/* Add and Back btn */}
        <div className="flex md:flex-row flex-col items-center gap-5 lg:w-[80%] md:w-[90%] w-full">
          {/* Add Btn */}
          <div
            onClick={addListing}
            className="w-full h-12 rounded-lg bg-surface flex items-center justify-center cursor-pointer hover:bg-surface/80 transition-all duration-300 ease-in-out"
          >
            Create listing
          </div>

          {/* Add Btn */}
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
