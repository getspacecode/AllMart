import { db } from '../../drizzle/db';
import { Rating } from '../../drizzle/schema';

export type AddRatingDTO = {
  receivedId: string;
  givenId: string;
  listingId: string;
  title: string;
  description: string;
  fullName: string;
};

export async function AddRating(dto: AddRatingDTO) {
  const [addRating] = await db
    .insert(Rating)
    .values({
      receivedId: dto.receivedId,
      givenId: dto.givenId,
      listingId: dto.listingId,
      title: dto.title,
      description: dto.description,
      fullName: dto.fullName,
    })
    .returning();

  return addRating;
}
