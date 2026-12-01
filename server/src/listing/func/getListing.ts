import { desc, eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing } from '../../drizzle/schema';

export async function getListings() {
  return await db.select().from(Listing);
}

export async function MyListing(userId: string) {
  return await db
    .select()
    .from(Listing)
    .where(eq(Listing.userId, userId))
    .orderBy(desc(Listing.createdAt));
}

export async function getListingById(listingId: string) {
  const [getListing] = await db
    .select()
    .from(Listing)
    .where(eq(Listing.listingId, listingId));

  return getListing;
}
