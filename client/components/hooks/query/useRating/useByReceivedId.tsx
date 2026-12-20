import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

const GET_BY_GIVEN_ID_QUERY = `
  query GetByReceivedId($receivedId: ID!) {
    getByReceivedId(receivedId: $receivedId) {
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

export type GetByReceivedIdIdDTO = {
  givenId: string;
  receivedId: string;
  listingId: string;
  title: string;
  description: string;
  fullName: string;
  createdAt: string;
};

export default function useGetByReceivedId(receivedId: string) {
  return useQuery({
    queryKey: ["getByReceivedId", receivedId],

    queryFn: async () => {
      const data = await gql<{
        getByReceivedId: GetByReceivedIdIdDTO[];
      }>(GET_BY_GIVEN_ID_QUERY, { receivedId });

      return data.getByReceivedId;
    },

    staleTime: 0,
    retry: false,
    enabled: !!receivedId,
  });
}
