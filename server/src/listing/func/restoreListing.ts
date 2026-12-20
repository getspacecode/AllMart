import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing } from '../../drizzle/schema';

export async function restoreListing(listingId: string) {
  const [newCreatedAt] = await db
    .update(Listing)
    .set({ createdAt: new Date() })
    .where(eq(Listing.listingId, listingId))
    .returning();

  return newCreatedAt;
}
