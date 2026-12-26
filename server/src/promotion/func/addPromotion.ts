import { and, eq, gt } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Promotion } from '../../drizzle/schema';

export type PromotionDto = {
  userId: string;
  listingId: string;
  type: string;
};

const PROMOTION_DAYS: Record<string, number> = { HOMEPAGE: 60, TOP: 30 };
const RENEW_EVERY = 30;

const addDays = (d: Date, n: number) =>
  new Date(d.getTime() + n * 24 * 60 * 60 * 1000);

export async function AddPromotion(dto: PromotionDto) {
  const days = PROMOTION_DAYS[dto.type];
  if (!days) throw new Error('Nepoznat tip promocije');

  const now = new Date();

  const [existing] = await db
    .select()
    .from(Promotion)
    .where(
      and(
        eq(Promotion.listingId, dto.listingId),
        eq(Promotion.type, dto.type),
        gt(Promotion.expiresAt, now),
      ),
    )
    .limit(1);
  if (existing) throw new Error('Oglas već ima ovu promociju');

  const renews = days > RENEW_EVERY;

  const [promotion] = await db
    .insert(Promotion)
    .values({
      userId: dto.userId,
      listingId: dto.listingId,
      type: dto.type,
      expiresAt: addDays(now, days),
      autoRenew: renews,
      renewalIntervalDays: renews ? RENEW_EVERY : null,
      nextrenewal: renews ? addDays(now, RENEW_EVERY) : null,
      status: 'active',
    })
    .returning();

  return promotion;
}
