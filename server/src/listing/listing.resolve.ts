import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ListingService } from './listing.service';
import { AddListing, DeleteListing, EditListing } from '../graphql';

@Resolver()
export class ListingResolver {
  constructor(private readonly list: ListingService) {}

  @Query('listings')
  async listings() {
    return this.list.GetListing();
  }

  @Query('myListings')
  async myListing(@Args('userId') userId: string) {
    return this.list.MyListing(userId);
  }

  @Query('listing')
  async listing(@Args('listingId') listingId: string) {
    return this.list.getListingById(listingId);
  }

  @Mutation('addListing')
  async addListing(@Args('input') input: AddListing) {
    return this.list.addListing(input);
  }

  @Mutation('editListing')
  async editListing(@Args('input') input: EditListing) {
    return this.list.editListing(input);
  }

  @Mutation('deleteListing')
  async deleteListing(@Args('input') input: DeleteListing) {
    return this.list.deleteListing(input.listingId);
  }
}
