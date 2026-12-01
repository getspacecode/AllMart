import { eq, or } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Users } from '../../drizzle/schema';
import { comparePassword } from '../comp/bcrypt';

export interface SigninDTO {
  usernameORemail: string;
  password: string;
}

export async function Signin(dto: SigninDTO) {
  const [getUser] = await db
    .select()
    .from(Users)
    .where(
      or(
        eq(Users.username, dto.usernameORemail),
        eq(Users.email, dto.usernameORemail),
      ),
    );

  if (!getUser) {
    throw new Error('User not found!');
  }

  const compare = await comparePassword(dto.password, getUser.password);

  if (!compare) {
    throw new Error('Password is not exist!');
  }

  return getUser;
}
