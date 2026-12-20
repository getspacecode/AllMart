import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing, TrashListing } from '../../drizzle/schema';

export async function deleteListing(listingId: string) {
  const [deleteListing] = await db
    .delete(Listing)
    .where(eq(Listing.listingId, listingId))
    .returning();

  return deleteListing;
}

export async function deleteAfter30Days(listingId: string) {
  const [checkListing] = await db
    .select()
    .from(Listing)
    .where(eq(Listing.listingId, listingId));

  if (!checkListing) return null;

  const deletedAt = checkListing.createdAt;

  if (!deletedAt) return null;

  const thirtyDays = 30 * 24 * 60 * 60 * 1000;

  if (Date.now() - new Date(deletedAt).getTime() < thirtyDays) {
    return null;
  }

  await db.insert(TrashListing).values({
    ...checkListing,
  });

  await db.delete(Listing).where(eq(Listing.listingId, listingId));

  return true;
}
