import { gql } from "@/Apis/api";

const DELETE_RATING_MUTATION = `
  mutation deleteRating($input: DeleteRating!) {
    deleteRating(input: $input)
  }
`;

export type DeleteRatingDTO = {
  receivedId: string;
};

export async function DeleteRatingReq(input: DeleteRatingDTO) {
  const data = await gql<{ deleteRating: boolean }>(DELETE_RATING_MUTATION, {
    input,
  });

  return data.deleteRating;
}
