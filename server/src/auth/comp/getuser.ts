import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Users } from '../../drizzle/schema';

export async function GetUser(id: string) {
  const [user] = await db.select().from(Users).where(eq(Users.id, id));

  if (!user) return null;

  return {
    ...user,
    links: user.links ?? [],
  };
}
