import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ListingService } from './listing.service';
import {
  AddListing,
  DeleteAfter30Days,
  DeleteListing,
  EditListing,
  RestoreListing,
} from '../graphql';

@Resolver()
export class ListingResolver {
  constructor(private readonly list: ListingService) {}

  @Query('listings')
  async listings() {
    return await this.list.GetListing();
  }

  @Query('myListings')
  async myListing(@Args('userId') userId: string) {
    return await this.list.MyListing(userId);
  }

  @Query('listing')
  async listing(@Args('listingId') listingId: string) {
    return await this.list.getListingById(listingId);
  }

  @Mutation('addListing')
  async addListing(@Args('input') input: AddListing) {
    return await this.list.addListing(input);
  }

  @Mutation('editListing')
  async editListing(@Args('input') input: EditListing) {
    return await this.list.editListing(input);
  }

  @Mutation('deleteListing')
  async deleteListing(@Args('input') input: DeleteListing) {
    return await this.list.deleteListing(input.listingId);
  }

  @Mutation('deleteAfter30Days')
  async deleteAfter30Days(@Args('input') input: DeleteAfter30Days) {
    return await this.list.deleteAfter30Days(input.listingId);
  }

  @Mutation('restoreListing')
  async restoreListing(@Args('input') input: RestoreListing) {
    return await this.list.restoreListing(input.listingId);
  }
}
