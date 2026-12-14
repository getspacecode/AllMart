"use client";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction } from "react";
import { ChartBarTrendUp, GemSparkle, Home6, StarFall2 } from "reicon-react";

export function FirstSection({
  selectedPromotion,
  setSelectedPromotion,
}: {
  selectedPromotion: string | null;
  setSelectedPromotion: Dispatch<SetStateAction<string | null>>;
}) {
  const router = useRouter();

  const PromotionSection = [
    {
      index: 1,
      id: "visibility",
      text: "Better visibility",
      icon: <ChartBarTrendUp size={24} />,
      price: 9.99,
      withPromotion: [
        {
          id: 1,
          text: "First in the category",
        },
        {
          id: 2,
          text: "Badge",
        },
        {
          id: 3,
          text: "Automatic renewal",
        },
      ],
      exp: "7 days",
    },
    {
      index: 2,
      id: "featured",
      text: "Featured",
      icon: <StarFall2 size={24} />,
      price: 12.99,
      withPromotion: [
        {
          id: 1,
          text: "First in the category",
        },
        {
          id: 2,
          text: "Priority support",
        },
        {
          id: 3,
          text: "Analytics",
        },
        {
          id: 4,
          text: "Automatic renewal",
        },
      ],
      exp: "30 days",
    },
    {
      index: 3,
      id: "premium",
      text: "Premium",
      icon: <GemSparkle size={24} />,
      price: 25.99,
      withPromotion: [
        {
          id: 1,
          text: "First in the category",
        },
        {
          id: 2,
          text: "Homepage hero banner",
        },
        {
          id: 3,
          text: "PREMIUM badge",
        },
        {
          id: 4,
          text: "Automatic renewal",
        },
        {
          id: 5,
          text: "Verified seller badge",
        },
      ],
      exp: "30 days",
    },
    {
      index: 4,
      id: "homepage",
      text: "Homepage",
      icon: <Home6 size={24} />,
      price: 34.99,
      withPromotion: [
        {
          id: 1,
          text: "Display on Home Page",
        },
        {
          id: 2,
          text: "Automatic renewal",
        },
      ],
      exp: "60 days",
    },
  ];

  return (
    <div className="flex flex-col items-center w-full gap-5">
      <div className="flex overflow-x-auto gap-5 snap-x snap-mandatory scroll-smooth md:grid md:grid-cols-2 lg:grid-cols-4 w-full auto-rows-fr">
        {PromotionSection.map((item) => (
          <div
            key={item.index}
            onClick={() =>
              setSelectedPromotion((prev) =>
                prev === item.id ? null : item.id,
              )
            }
            className={`rounded-lg border w-full min-h-105 py-3 px-5 flex flex-col items-center gap-5 cursor-pointer snap-center shrink-0 md:shrink ${
              selectedPromotion === item.id
                ? "border-foreground bg-surface2"
                : "border-border-color1 bg-surface2"
            }`}
          >
            {/* Header */}
            <div className="flex items-center gap-5">
              {item.icon}
              {item.text}
            </div>

            {/* Promotion details */}
            <div className="flex flex-col items-start w-full gap-5 flex-1">
              <span className="md:text-xl text-sm">Everything you get</span>

              {item.withPromotion.map((promo) => (
                <div key={promo.id} className="text-sm">
                  <div>
                    {promo.id}. {promo.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-center justify-start w-full text-lg">
              {item.price}$ per month
            </div>

            {/* Exp */}
            <div className="text-sm text-border-color2">{item.exp}</div>
          </div>
        ))}
      </div>

      {/* Next button */}
      <div
        onClick={() => {
          if (selectedPromotion) {
            router.push("/boost/promotion?id=1");
          }
        }}
        className={`flex items-center justify-center lg:w-[50%] md:w-[80%] w-full h-12 rounded-lg ${selectedPromotion ? "bg-surface2 text-foreground cursor-pointer" : "bg-surface2/50 text-surface cursor-not-allowed"}`}
      >
        Next
      </div>
    </div>
  );
}
