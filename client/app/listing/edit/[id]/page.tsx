import { EditListingPage } from "@/components/pages/listing/editListing/editListing";
import { Suspense } from "react";

export default function EditListing() {
  return (
    <Suspense>
      <EditListingPage />
    </Suspense>
  );
}
