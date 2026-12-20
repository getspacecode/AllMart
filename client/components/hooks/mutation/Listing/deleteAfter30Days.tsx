import { gql } from "@/Apis/api";

const DELETE_AFTER_30_DAYS_MUTATION = `
  mutation deleteAfter30Days($input: deleteAfter30Days!) {
    deleteAfter30Days(input: $input)
  }  
`;

export type deleteAfter30DaysDTO = {
  listingId: string;
};

export async function deleteAfter30Days(input: deleteAfter30DaysDTO) {
  const data = await gql<{ deleteAfter30Days: deleteAfter30DaysDTO }>(
    DELETE_AFTER_30_DAYS_MUTATION,
    { input },
  );

  return data.deleteAfter30Days;
}
