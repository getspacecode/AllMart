import { eq } from 'drizzle-orm';
import { db } from '../../drizzle/db';
import { Listing, Users } from '../../drizzle/schema';

export interface AddListingDTO {
  userId: string;
  title: string;
  category: string;
  group: string;
  images: string[];
  price: string;
  description: string;
  showPhoneNumber: boolean;
  fullName: string;
  phoneNumber: string;
}

export async function addListing(dto: AddListingDTO) {
  const [getUser] = await db
    .select()
    .from(Users)
    .where(eq(Users.userId, dto.userId));

  if (!getUser) {
    throw new Error('User not found!');
  }

  const [newListing] = await db
    .insert(Listing)
    .values({
      userId: dto.userId,
      title: dto.title,
      category: dto.category,
      group: dto.group,
      images: dto.images,
      price: dto.price,
      description: dto.description,
      showPhoneNumber: dto.showPhoneNumber,
      fullName: dto.fullName,
      phoneNumber: dto.phoneNumber,
    })
    .returning();

  return newListing;
}
