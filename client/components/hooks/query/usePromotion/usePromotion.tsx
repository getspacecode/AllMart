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

// Sve aktivne promocije korisnika (za SecondSection)
export type ActivePromotion = {
  listingId: string;
  type: string;
  expiresAt: string;
};

const ACTIVE_PROMOTIONS_QUERY = `
  query ActivePromotions($userId: ID!) {
    activePromotions(userId: $userId) {
      listingId
      type
      expiresAt
    }
  }
`;

export function useActivePromotions(userId: string) {
  return useQuery({
    queryKey: ["promotion", "active", userId],
    queryFn: async () => {
      const data = await gql<{ activePromotions: ActivePromotion[] }>(
        ACTIVE_PROMOTIONS_QUERY,
        { userId },
      );
      return data.activePromotions;
    },
    enabled: !!userId,
  });
}
