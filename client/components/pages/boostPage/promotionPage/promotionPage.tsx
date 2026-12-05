"use client";

import { useRouter } from "next/navigation";
import { ChartBarTrendUp, GemSparkle, Home6, StarFall2 } from "reicon-react";

export function PromotionPage() {
  const router = useRouter();

  const PromotionSection = [
    {
      index: 1,
      text: "TOP ads",
      icon: <ChartBarTrendUp size={24} />,
      price: 2,
      withPromotion: [
        {
          id: 1,
          text: "First in the category",
        },
        {
          id: 2,
          text: "Blue TOP badge",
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
      text: "Featured ads",
      icon: <StarFall2 size={24} />,
      price: 4,
      withPromotion: [
        {
          id: 1,
          text: "First in the category",
        },
        {
          id: 2,
          text: "Yellow frame",
        },
        {
          id: 3,
          text: "FEATURED badge",
        },
        {
          id: 4,
          text: "Automatic renewal",
        },
      ],
      exp: "7 days",
    },
    {
      index: 3,
      text: "Premium ads",
      icon: <GemSparkle size={24} />,
      price: 10,
      withPromotion: [
        {
          id: 1,
          text: "First in the category",
        },
        {
          id: 2,
          text: "Greater visibility",
        },
        {
          id: 3,
          text: "PREMIUM badge",
        },
        {
          id: 4,
          text: "Automatic renewal",
        },
      ],
      exp: "30 days",
    },
    {
      index: 4,
      text: "Homepage ads",
      icon: <Home6 size={24} />,
      price: 3,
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
      exp: "7 days",
    },
  ];

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header text */}
        <div className="text-2xl">Promotion</div>

        {/* Promotion Section */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 w-full gap-5 auto-rows-fr">
          {PromotionSection.map((item) => (
            <div
              key={item.index}
              className="rounded-lg w-full h-full py-3 px-5 flex flex-col items-center gap-5 bg-surface2"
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
              <div className="w-full mt-auto">
                <div className="flex items-center justify-center w-full text-lg bg-surface p-2 rounded-lg cursor-pointer">
                  {item.price}$ / m
                </div>
              </div>

              {/* Exp */}
              <div className="text-sm text-border-color2">{item.exp}</div>
            </div>
          ))}
        </div>

        {/* Listings */}
        <div></div>
      </div>
    </div>
  );
}
