import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Rating } from '../../drizzle/schema';

export async function GetByreceivedId(receivedId: string) {
  return await db
    .select()
    .from(Rating)
    .where(eq(Rating.receivedId, receivedId));
}

export async function GetByGivenId(givenId: string) {
  return await db.select().from(Rating).where(eq(Rating.givenId, givenId));
}

export async function getByListingId(listingId: string) {
  return await db.select().from(Rating).where(eq(Rating.listingId, listingId));
}
