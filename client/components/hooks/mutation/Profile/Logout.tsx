import { gql } from "@/Apis/api";

const LOGOUT_MUTATION = `
  mutation Logout {
    logout
  }
`;

export async function logoutReq() {
  const data = await gql<{ logout: boolean }>(LOGOUT_MUTATION);
  return data.logout;
}
