import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Users } from '../../drizzle/schema';
import { comparePassword, hashPassword } from '../comp/bcrypt';

export interface ChangePasswordDTO {
  userId: string;
  oldPassword: string;
  newPassword: string;
  email: string;
}

export async function ChangePassword(dto: ChangePasswordDTO) {
  const [getUser] = await db
    .select()
    .from(Users)
    .where(eq(Users.userId, dto.userId));

  if (!getUser) {
    throw new Error('User not found');
  }

  if (getUser.email !== dto.email) {
    throw new Error('Email not exist!');
  }

  const comparedPassword = await comparePassword(
    dto.oldPassword,
    getUser.password,
  );

  if (!comparedPassword) {
    throw new Error('Password is incorrect!');
  }

  const hashedPassword = await hashPassword(dto.newPassword);

  const [updated] = await db
    .update(Users)
    .set({ password: hashedPassword, updatedAt: new Date() })
    .where(eq(Users.userId, dto.userId))
    .returning();

  return updated;
}
