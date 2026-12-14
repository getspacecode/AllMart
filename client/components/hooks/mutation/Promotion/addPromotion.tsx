import { gql } from "@/Apis/api";

const ADD_PROMOTION_MUTATION = `
  mutation AddPromotion($input: AddPromotion!) {
   addPromotion(input: $input) {
    userId
    listingId
    type
   } 
  }
`;

export type AddPromotionDTO = {
  userId: string;
  listingId: string;
  type: string;
};

export async function AddPromotionReq(input: AddPromotionDTO) {
  const data = await gql<{ addPromotion: AddPromotionDTO }>(
    ADD_PROMOTION_MUTATION,
    {
      input,
    },
  );

  return data.addPromotion;
}
