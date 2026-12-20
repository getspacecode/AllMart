import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

const GET_SAVED_QUERY = `
  query GetSavedByUserId($userId: ID!) {
    getSavedByUserId(userId: $userId) {
      savedId
      userId
      listingId
      fullName
      title
      description
      price
      category
      group
      images
    }
  }
`;

export type GetSavedDTO = {
  savedId: string;
  userId: string;
  listingId: string;
  fullName: string;
  title: string;
  description: string;
  price: string;
  category: string;
  group: string;
  images: string[];
};

export function useSavedByUserId(userId: string) {
  return useQuery({
    queryKey: ["savedByUserId"],
    queryFn: async () => {
      const data = await gql<{
        getSavedByUserId: GetSavedDTO[];
      }>(GET_SAVED_QUERY, {
        userId,
      });

      return data.getSavedByUserId;
    },

    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
