import { gql } from "@/Apis/api";

const EDITPROFILE_MUTATION = `
  mutation EditProfile($input: EditProfile!){
    editProfile(input: $input) {
      userId
      username
      email
      phoneNumber
      fullName
    }
  } 
`;

export type EditProfileDTO = {
  userId: string;
  newUsername: string | null;
  newEmail: string | null;
  newPhoneNumber: string | null;
  newFullName: string | null;
};

export async function editProfileReq(input: EditProfileDTO) {
  const data = await gql<{ editProfile: EditProfileDTO }>(
    EDITPROFILE_MUTATION,
    { input },
  );

  return data.editProfile;
}
