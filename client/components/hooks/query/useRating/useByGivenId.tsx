import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

const GET_BY_RECEIVED_ID_QUERY = `
  query GetByGivenId($givenId: ID!) {
    getByGivenId(givenId: $givenId) {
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

export type getByReceivedIdDTO = {
  givenId: string;
  receivedId: string;
  listingId: string;
  title: string;
  description: string;
  fullName: string;
  createdAt: string;
};

export default function useGetByReceivedId(givenId: string) {
  return useQuery({
    queryKey: ["getByGivenId"],
    queryFn: async () => {
      const data = await gql<{ getByGivenId: getByReceivedIdDTO[] }>(
        GET_BY_RECEIVED_ID_QUERY,
        { givenId },
      );
      return data.getByGivenId;
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!givenId,
  });
}
