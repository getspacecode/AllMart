import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RatingService } from './rating.service';
import { AddRating, DeleteRating } from '../graphql';

@Resolver()
export class RatingResolve {
  constructor(private readonly rating: RatingService) {}

  @Query('getByReceivedId')
  async getByReceivedId(@Args('receivedId') receivedId: string) {
    return await this.rating.getByReceivedId(receivedId);
  }

  @Query('getByGivenId')
  async getByGivenId(@Args('givenId') givenId: string) {
    return await this.rating.getByGivenId(givenId);
  }

  @Query('getByListingId')
  async getByListingId(@Args('listingId') listingId: string) {
    return await this.rating.getByListingId(listingId);
  }

  @Mutation('addRating')
  async addRating(@Args('input') input: AddRating) {
    return await this.rating.addRating(input);
  }

  @Mutation('deleteRating')
  async deleteRating(@Args('input') input: DeleteRating) {
    return await this.rating.deleteRating(input);
  }
}
