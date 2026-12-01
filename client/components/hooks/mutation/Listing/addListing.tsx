import { gql } from "@/Apis/api";

const ADD_LISTING_MUTATION = `
  mutation addListing($input: addListing!) {
    addListing(input: $input) {
      userId
      title
      category
      group
      images
      price
      description
      showPhoneNumber
      fullName
      phoneNumber
    }
  } 
`;

export type AddListingDTO = {
  userId: string;
  title: string;
  category: string;
  group: string;
  images: string[];
  price: string;
  description: string;
  showPhoneNumber: boolean;
  fullName: string;
  phoneNumber: string;
};

export async function AddListingReq(input: AddListingDTO) {
  const data = await gql<{ AddListing: AddListingDTO }>(ADD_LISTING_MUTATION, {
    input,
  });

  return data.AddListing;
}
