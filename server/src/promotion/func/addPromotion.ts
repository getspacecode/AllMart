import { db } from '../../drizzle/db';
import { Promotion } from '../../drizzle/schema';

export type PromotionDto = {
  userId: string;
  listingId: string;
  type: string;
};

export async function AddPromotion(dto: PromotionDto) {
  const [addPromotion] = await db
    .insert(Promotion)
    .values({
      userId: dto.userId,
      listingId: dto.listingId,
      type: dto.type,
    })
    .returning();

  return addPromotion;
}
