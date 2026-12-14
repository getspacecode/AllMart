import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

const GET_PROMOTION_QUERY = `
 query getPromotion($listingId: ID!) {
    getPromotion(listingId: $listingId){
      userId
      listingId
      type
      createdAt
      updatedAt
    }
 }
`;

export type GetPromotionDTO = {
  userId: string;
  listingId: string;
  type: string;
  createdAt: string;
  updatedAt: string;
};

export default function usePromotion(listingId: string) {
  return useQuery({
    queryKey: ["promotion", listingId],
    queryFn: async () => {
      const data = await gql<{ getPromotion: GetPromotionDTO }>(
        GET_PROMOTION_QUERY,
        { listingId },
      );

      return data.getPromotion;
    },

    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!listingId,
  });
}
