export type Listing = {
  listingId: string;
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
  updatedAt: string;
  createdAt: string;
  discount?: string | null;
};
