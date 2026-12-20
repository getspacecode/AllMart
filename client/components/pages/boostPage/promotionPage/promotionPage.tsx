"use client";

import { DodoPayments } from "dodopayments-checkout";
import { useEffect, useState } from "react";
import { FirstSection } from "./sections/firstSection";
import { SecondSection } from "./sections/secondSection";
import { useSearchParams } from "next/navigation";

export function PromotionPage() {
  const [selectedPromotion, setSelectedPromotion] = useState<string | null>(
    null,
  );
  const [selectedListing, setSelectedListing] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const searchParams = useSearchParams();
  const step = searchParams.get("id");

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
            setSelectedPromotion={setSelectedPromotion}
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
