import { Injectable } from '@nestjs/common';
import { getListingById, getListings, MyListing } from './func/getListing';
import { addListing, AddListingDTO } from './func/addListing';
import { deleteListing } from './func/deleteListing';
import { EditListing, EditListingDto } from './func/editListing';

@Injectable()
export class ListingService {
  constructor() {}

  async GetListing() {
    return await getListings();
  }

  async MyListing(userId: string) {
    return await MyListing(userId);
  }

  async getListingById(listingId: string) {
    return await getListingById(listingId);
  }

  async addListing(input: AddListingDTO) {
    return await addListing(input);
  }

  async editListing(input: EditListingDto) {
    return await EditListing(input);
  }

  async deleteListing(listingId: string) {
    return await deleteListing(listingId);
  }
}
