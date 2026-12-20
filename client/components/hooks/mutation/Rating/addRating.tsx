import { gql } from "@/Apis/api";

const ADD_RATING_MUTATION = `
  mutation addRating($input: AddRating!) {
    addRating(input: $input) {
      receivedId
      givenId
      listingId
      title
      description
      fullName
    }
  }
`;

export type AddRatingDTO = {
  receivedId: string;
  givenId: string;
  listingId: string;
  title: string;
  description: string;
  fullName: string;
};

export async function AddRatingReq(input: AddRatingDTO) {
  const data = await gql<{ addRating: AddRatingDTO }>(ADD_RATING_MUTATION, {
    input,
  });

  return data.addRating;
}
