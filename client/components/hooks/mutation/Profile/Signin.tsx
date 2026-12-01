import { gql } from "@/Apis/api";

const SIGNIN_MUTATION = `
  mutation Signin($input: Signin!) {
    signin(input: $input) {
      accessToken
      user {
        username
        fullName
        email
        phoneNumber
        links
        roles
        updatedAt
        createdAt
      }
    }
  }
`;

export type SigninInput = {
  usernameORemail: string;
  password: string;
};

export type AuthPayload = {
  accessToken: string;
  user: { email: string; username: string };
};

export async function signinReq(input: SigninInput) {
  const data = await gql<{ signin: AuthPayload }>(SIGNIN_MUTATION, { input });
  return data;
}
