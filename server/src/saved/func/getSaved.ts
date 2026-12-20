import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing, Saved } from '../../drizzle/schema';

export async function getSaved(listingId: string) {
  return await db.select().from(Saved).where(eq(Saved.listingId, listingId));
}

export async function getSavedByUserId(userId: string) {
  return await db
    .select({
      savedId: Saved.savedId,
      userId: Saved.userId,
      listingId: Saved.listingId,
      fullName: Saved.fullName,

      title: Listing.title,
      description: Listing.description,
      price: Listing.price,
      images: Listing.images,
      category: Listing.category,
      group: Listing.group,
    })
    .from(Saved)
    .innerJoin(Listing, eq(Saved.listingId, Listing.listingId))
    .where(eq(Saved.userId, userId));
}
