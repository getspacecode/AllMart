import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

const GET_BY_LISTING_ID_QUERY = `
  query GetByListingId($listingId: ID!) {
    getByListingId(listingId: $listingId) {
      givenId
      receivedId
      listingId
      title
      description
      fullName
      createdAt
    }
  }
`;

export type getByListingIdDTO = {
  givenId: string;
  receivedId: string;
  listingId: string;
  title: string;
  description: string;
  fullName: string;
  createdAt: string;
};

export default function useGetByListingId(listingId: string) {
  return useQuery({
    queryKey: ["getByListingId", listingId],
    queryFn: async () => {
      const data = await gql<{
        getByListingId: getByListingIdDTO[];
      }>(GET_BY_LISTING_ID_QUERY, { listingId });

      return data.getByListingId ?? [];
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!listingId,
  });
}
