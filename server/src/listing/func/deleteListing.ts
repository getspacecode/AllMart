import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing } from '../../drizzle/schema';

export async function deleteListing(listingId: string) {
  const [deleteListing] = await db
    .delete(Listing)
    .where(eq(Listing.listingId, listingId))
    .returning();

  return deleteListing;
}
