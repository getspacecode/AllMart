import { gql } from "@/Apis/api";

const RESET_MUTATION = `
  mutation ResetPassword($input: ResetPassword!) {
    resetPassword(input: $input)
  }
`;

export type ResetPasswordInput = {
  newPassword: string;
  email: string;
};

export async function ResetPasswordReq(input: ResetPasswordInput) {
  const data = await gql<{ resetPassword: boolean }>(RESET_MUTATION, { input });

  return data.resetPassword;
}
