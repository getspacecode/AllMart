import { db } from '../../drizzle/db';
import { Saved } from '../../drizzle/schema';

export type AddSavedDTO = {
  userId: string;
  listingId: string;
  fullName: string;
};

export async function addSaved(dto: AddSavedDTO) {
  const [addSaved] = await db
    .insert(Saved)
    .values({
      userId: dto.userId,
      listingId: dto.listingId,
      fullName: dto.fullName,
    })
    .returning();

  return addSaved;
}
