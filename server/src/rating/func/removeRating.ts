import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Rating } from '../../drizzle/schema';

export async function deleteRating(receivedId: string) {
  await db.delete(Rating).where(eq(Rating.receivedId, receivedId));

  return true;
}
