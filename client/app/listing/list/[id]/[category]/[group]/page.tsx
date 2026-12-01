import { ListingPage } from "@/components/pages/listing/listing/listing";
import { Suspense } from "react";

export default function List() {
  return (
    <Suspense>
      <ListingPage />
    </Suspense>
  );
}
