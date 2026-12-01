import { Injectable } from '@nestjs/common';
import { GetUser } from './comp/getuser';
import { Signin, SigninDTO } from './func/signin';
import { Signup, SignupDTO } from './func/signup';
import { resetPassword, ResetPasswordDTO } from './func/reset-password';
import { EditDTO, EditProfile } from './func/edit-profile';
import { ChangePassword, ChangePasswordDTO } from './func/change-password';

@Injectable()
export class AuthService {
  constructor() {}

  async getUser(id: string) {
    return await GetUser(id);
  }

  async signin(dto: SigninDTO) {
    return await Signin(dto);
  }

  async signup(dto: SignupDTO) {
    return await Signup(dto);
  }

  async resetpassword(dto: ResetPasswordDTO) {
    return await resetPassword(dto);
  }

  async editProfile(dto: EditDTO) {
    return await EditProfile(dto);
  }

  async changePassword(dto: ChangePasswordDTO) {
    return await ChangePassword(dto);
  }
}
