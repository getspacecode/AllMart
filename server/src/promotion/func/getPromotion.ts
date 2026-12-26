import { and, eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Promotion } from '../../drizzle/schema';

export async function GetPromotion(listingId: string) {
  const [getPromotion] = await db
    .select()
    .from(Promotion)
    .where(eq(Promotion.listingId, listingId));

  return getPromotion;
}

export async function getActivePromotions(userId: string) {
  return db
    .select()
    .from(Promotion)
    .where(
      and(eq(Promotion.userId, userId), gt(Promotion.expiresAt, new Date())),
    );
}
