import { gql } from "@/Apis/api";

const SIGNUP_MUTATION = `
  mutation Signup($input: Signup!) {
    signup(input: $input) {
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
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
};

export type AuthPayload = {
  accessToken: string;
  user: { email: string; username: string };
};

export async function signupReq(input: SigninInput) {
  const data = await gql<{ signup: AuthPayload }>(SIGNUP_MUTATION, { input });
  return data;
}
