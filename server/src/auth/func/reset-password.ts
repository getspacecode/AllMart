import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Users } from '../../drizzle/schema';
import { hashPassword } from '../comp/bcrypt';

export interface ResetPasswordDTO {
  newPassword: string;
  email: string;
}

export async function resetPassword(dto: ResetPasswordDTO) {
  const [getUser] = await db
    .select()
    .from(Users)
    .where(eq(Users.email, dto.email));

  if (!getUser) {
    throw new Error('User not found!');
  }

  const hashedPassword = await hashPassword(dto.newPassword);

  const [resetPassword] = await db
    .update(Users)
    .set({ password: hashedPassword, updatedAt: new Date() })
    .returning();

  return resetPassword;
}
