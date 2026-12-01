import { gql } from "@/Apis/api";
import { Listing } from "../../query/useListing/types/listing";

const DELETE_MUTATION = `
 mutation DeleteListing($input: deleteListing!) {
   deleteListing(input: $input) {
     listingId
   }
 } 
`;

export type DeleteListingDTO = {
  listingId: string;
};

export async function DeleteListingReq(input: DeleteListingDTO) {
  const data = await gql<{ deleteListing: Listing }>(DELETE_MUTATION, {
    input,
  });

  return data.deleteListing;
}
