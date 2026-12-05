import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing } from '../../drizzle/schema';

export type EditListingDto = {
  newTitle: string;
  newCategory: string;
  newGroup: string;
  newDescription: string;
  newPrice: string;
  newShowPhone: boolean;
  listingId: string;
  discount?: string | null;
};

export async function EditListing(dto: EditListingDto) {
  const [getListing] = await db
    .select()
    .from(Listing)
    .where(eq(Listing.listingId, dto.listingId));

  if (!getListing) {
    throw new Error('Listing not found!');
  }

  const [updatedInfo] = await db
    .update(Listing)
    .set({
      title: dto.newTitle,
      category: dto.newCategory,
      group: dto.newGroup,
      description: dto.newDescription,
      price: dto.newPrice,
      showPhoneNumber: dto.newShowPhone,
      discount: dto.discount ?? null,
    })
    .where(eq(Listing.listingId, dto.listingId))
    .returning();

  return updatedInfo;
}
