"use client";

import { AddPromotionReq } from "@/components/hooks/mutation/Promotion/addPromotion";
import useUser from "@/components/hooks/query/useUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DodoPayments } from "dodopayments-checkout";
import { useEffect, useState } from "react";
import { FirstSection } from "./sections/firstSection";
import { SecondSection } from "./sections/secondSection";
import { useSearchParams } from "next/navigation";

export function PromotionPage() {
  const query = useQueryClient();

  const [selectedPromotion, setSelectedPromotion] = useState<string | null>(
    null,
  );
  const [selectedListing, setSelectedListing] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const searchParams = useSearchParams();
  const step = searchParams.get("id");

  const { data: user } = useUser();

  useEffect(() => {
    DodoPayments.Initialize({
      mode: "test",
      displayType: "overlay",
      onEvent: (event) => {
        if (event.event_type === "checkout.error") {
          console.error("Checkout error:", event.data?.message);
        }
      },
    });
  }, []);

  useEffect(() => {
    const savedPromotion = localStorage.getItem("selectedPromotion");

    if (savedPromotion) {
      setSelectedPromotion(savedPromotion);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    if (selectedPromotion) {
      localStorage.setItem("selectedPromotion", selectedPromotion);
    } else {
      localStorage.removeItem("selectedPromotion");
    }
  }, [selectedPromotion, isLoaded]);

  const mutation = useMutation({
    mutationFn: AddPromotionReq,
    onSuccess: async () => {
      await query.invalidateQueries({ queryKey: ["promotion"] });
      setSelectedPromotion(null);
      setSelectedListing(null);
      localStorage.removeItem("selectedPromotion");
    },

    onError: (err) => {
      console.log(err);
    },
  });

  async function AddPromotion() {
    if (!user?.userId || !selectedListing || !selectedPromotion) return;

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.userId,
          listingId: selectedListing,
          type: selectedPromotion,
        }),
      });

      const { checkoutUrl, error } = await res.json();

      if (!res.ok || !checkoutUrl) throw new Error(error);

      await DodoPayments.Checkout.open({ checkoutUrl });

      mutation.mutate({
        userId: user.userId,
        listingId: selectedListing,
        type: selectedPromotion,
      });
    } catch (err) {
      console.error("Payment failed:", err);
    }
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header text */}
        <div className="text-2xl">
          {step === "1" ? "Selected Listing" : "Promotion"}
        </div>

        {/* Promotion Section */}
        {step === "1" ? (
          <SecondSection
            selectedListing={selectedListing}
            setSelectedListing={setSelectedListing}
            selectedPromotion={selectedPromotion}
          />
        ) : (
          <FirstSection
            selectedPromotion={selectedPromotion}
            setSelectedPromotion={setSelectedPromotion}
          />
        )}
      </div>
    </div>
  );
}
