import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { SavedService } from './saved.service';
import { AddSaved } from '../graphql';

@Resolver()
export class SavedResolver {
  constructor(private readonly save: SavedService) {}

  @Query('getSaved')
  async getSaved(@Args('listingId') listingId: string) {
    return await this.save.getSaved(listingId);
  }

  @Query('getSavedByUserId')
  async getSavedByUserId(@Args('userId') userId: string) {
    return await this.save.getSavedByUserId(userId);
  }

  @Mutation('addSaved')
  async addSaved(@Args('input') input: AddSaved) {
    return await this.save.addSaved(input);
  }

  @Mutation('deleteSaved')
  async deleteSaved(
    @Args('userId') userId: string,
    @Args('listingId') listingId: string,
  ) {
    return await this.save.deleteSaved(userId, listingId);
  }
}
