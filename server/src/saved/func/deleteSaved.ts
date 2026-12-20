import { and, eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Saved } from '../../drizzle/schema';

export async function deleteSaved(userId: string, listingId: string) {
  const deleted = await db
    .delete(Saved)
    .where(and(eq(Saved.userId, userId), eq(Saved.listingId, listingId)))
    .returning();

  return deleted.length > 0;
}
