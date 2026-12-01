import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";
import { MYLISTING_QUERY } from "../listing";
import { Listing } from "../types/listing";

export default function useMyListing(userId: string) {
  return useQuery({
    queryKey: ["myListings", userId],
    queryFn: async () => {
      const data = await gql<{ myListings: Listing[] }>(MYLISTING_QUERY, {
        userId,
      });
      return data.myListings;
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
