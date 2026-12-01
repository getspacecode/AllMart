import { gql } from "@/Apis/api";

const CHANGEPASSWORD_MUTATION = `
  mutation ChangePassword($input: ChangePassword!){
    changePassword(input: $input)
  } 
`;

export type ChangePasswordDTO = {
  userId: string;
  oldPassword: string;
  newPassword: string;
  email: string;
};

export async function changePasswordReq(input: ChangePasswordDTO) {
  const data = await gql<{ changePassword: ChangePasswordDTO }>(
    CHANGEPASSWORD_MUTATION,
    { input },
  );

  return data.changePassword;
}
