import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

const GET_SAVED_QUERY = `
  query GetSaved($listingId: ID!) {
    getSaved(listingId: $listingId) {
      savedId
      userId
      listingId
      fullName
    }
  }
`;

export type GetSavedDTO = {
  savedId: string;
  userId: string;
  listingId: string;
  fullName: string;
};

export function useSaved(listingId: string) {
  return useQuery({
    queryKey: ["saved"],
    queryFn: async () => {
      const data = await gql<{ getSaved: GetSavedDTO[] }>(GET_SAVED_QUERY, {
        listingId,
      });

      return data.getSaved;
    },

    enabled: !!listingId,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
