import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PromotionService } from './promotion.service';
import { AddPromotion } from '../graphql';

@Resolver()
export class PromotionResolve {
  constructor(private readonly promotion: PromotionService) {}

  @Query('getPromotion')
  async getPromotion(@Args('listingId') listingId: string) {
    return await this.promotion.GetPromotion(listingId);
  }

  @Mutation('addPromotion')
  async addPromotion(@Args('input') input: AddPromotion) {
    return await this.promotion.AddPromotion(input);
  }
}
