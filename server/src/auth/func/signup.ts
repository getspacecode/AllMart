import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Users } from '../../drizzle/schema';
import { hashPassword } from '../comp/bcrypt';

export interface SignupDTO {
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export async function Signup(dto: SignupDTO) {
  const [getUser] = await db
    .select()
    .from(Users)
    .where(eq(Users.username, dto.username));

  if (getUser) {
    throw new Error('User is already taken!');
  }

  const hashedPassword = await hashPassword(dto.password);

  const [newUser] = await db
    .insert(Users)
    .values({
      username: dto.username,
      fullName: dto.fullName,
      email: dto.email,
      phoneNumber: dto.phoneNumber,
      password: hashedPassword,
    })
    .returning();

  return newUser;
}
