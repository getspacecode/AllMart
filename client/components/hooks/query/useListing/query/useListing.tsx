import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";
import { Listing } from "../types/listing";
import { LISTING_QUERY } from "../listing";

export default function useListing() {
  return useQuery({
    queryKey: ["listings"],
    queryFn: async () => {
      const data = await gql<{ listings: Listing[] }>(LISTING_QUERY);
      return data.listings;
    },

    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
