import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";
import { LISTING_BY_ID_QUERY } from "../listing";
import { Listing } from "../types/listing";

export default function useListingById(listingId: string) {
  return useQuery({
    queryKey: ["listings", listingId],
    queryFn: async () => {
      const data = await gql<{ listing: Listing | null }>(LISTING_BY_ID_QUERY, {
        listingId,
      });
      return data.listing ?? null;
    },
    enabled: !!listingId,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
