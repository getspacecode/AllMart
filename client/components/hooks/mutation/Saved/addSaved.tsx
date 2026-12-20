import { gql } from "@/Apis/api";

const ADD_SAVED_MUTATION = `
  mutation addSaved($input: AddSaved!) {
    addSaved(input: $input) {
     userId 
     listingId
     fullName
    }
  }
`;

export type ADdSavedDTO = {
  userId: string;
  listingId: string;
  fullName: string;
};

export async function AddSavedReq(input: ADdSavedDTO) {
  const data = await gql<{ addSaved: ADdSavedDTO }>(ADD_SAVED_MUTATION, {
    input,
  });

  return data.addSaved;
}
