import { gql } from "@/Apis/api";
import { useQuery } from "@tanstack/react-query";

export type User = {
  userId: string;
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  links: string[];
  roles: string | null;
  updatedAt: string;
  createdAt: string;
};

const USER_QUERY = `
  query User {
    user {
      userId
      username
      fullName
      email
      phoneNumber
      links
      roles
      createdAt
      updatedAt
    }
  }
`;

export default function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const data = await gql<{ user: User | null }>(USER_QUERY);
      return data.user;
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
