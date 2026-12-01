import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Users } from '../../drizzle/schema';

export interface EditDTO {
  userId: string;
  newUsername?: string | null;
  newEmail?: string | null;
  newPhoneNumber?: string | null;
  newFullName?: string | null;
}

export async function EditProfile(dto: EditDTO) {
  const [existing] = await db
    .select()
    .from(Users)
    .where(eq(Users.userId, dto.userId));

  if (!existing) {
    throw new Error('User not found!');
  }

  const clean = (v?: string | null) => {
    const t = v?.trim();
    return t ? t : undefined;
  };

  const changed = {
    username: clean(dto.newUsername),
    email: clean(dto.newEmail),
    phoneNumber: clean(dto.newPhoneNumber),
    fullName: clean(dto.newFullName),
  };

  const hasChanged = Object.values(changed).some((v) => v !== undefined);

  if (!hasChanged) {
    return existing;
  }

  const [updated] = await db
    .update(Users)
    .set(changed)
    .where(eq(Users.userId, dto.userId))
    .returning();

  return updated;
}
