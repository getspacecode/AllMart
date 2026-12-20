import { gql } from "@/Apis/api";

const RESTORE_LISTING_MUTATION = `
  mutation restoreListing($input: restoreListing!) {
    restoreListing(input: $input) {
      listingId
    }
  }
`;

export type restoreListingDTO = {
  lisingId: string;
};

export async function RestoreListingReq(input: restoreListingDTO) {
  const data = await gql<{ restoreListing: restoreListingDTO }>(
    RESTORE_LISTING_MUTATION,
    { input },
  );

  return data.restoreListing;
}
