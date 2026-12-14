import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Promotion } from '../../drizzle/schema';

export async function GetPromotion(listingId: string) {
  const [getPromotion] = await db
    .select()
    .from(Promotion)
    .where(eq(Promotion.listingId, listingId));

  return getPromotion;
}
