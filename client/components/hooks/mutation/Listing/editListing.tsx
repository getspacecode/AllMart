import { gql } from "@/Apis/api";

const EDIT_LISTING_MUTATION = `
  mutation editListing($input: editListing!) {
    editListing(input: $input) {
      listingId
      title
      category
      group
      description
      price
      showPhoneNumber
    }
  }
`;

export type EditListingDTO = {
  newTitle: string;
  newCategory: string;
  newGroup: string;
  newDescription: string;
  newPrice: string;
  newShowPhone: boolean;
  listingId: string;
};

export async function EditListingReq(input: EditListingDTO) {
  const data = await gql<{ EditListing: EditListingDTO }>(
    EDIT_LISTING_MUTATION,
    {
      input,
    },
  );

  return data.EditListing;
}
