import { gql } from "@/Apis/api";

const DELETE_SAVED_MUTATION = `
  mutation deleteSaved($userId: ID!, $listingId: ID!) {
    deleteSaved(userId: $userId, listingId: $listingId)
  }
`;

export type DeleteSavedDTO = {
  userId: string;
  listingId: string;
};

export async function DeleteSavedReq(input: DeleteSavedDTO) {
  const data = await gql<{ deleteSaved: boolean }>(DELETE_SAVED_MUTATION, {
    userId: input.userId,
    listingId: input.listingId,
  });

  return data.deleteSaved;
}
