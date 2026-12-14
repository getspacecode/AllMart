import { PromotionPage } from "@/components/pages/boostPage/promotionPage/promotionPage";
import { Suspense } from "react";

export default function Promotion() {
  return (
    <Suspense>
      <PromotionPage />
    </Suspense>
  );
}
