import { Injectable } from '@nestjs/common';
import { getActivePromotions, GetPromotion } from './func/getPromotion';
import { AddPromotion, PromotionDto } from './func/addPromotion';

@Injectable()
export class PromotionService {
  constructor() {}

  async GetPromotion(listingId: string) {
    return await GetPromotion(listingId);
  }

  async GetActivepromotion(userId: string) {
    return await getActivePromotions(userId);
  }

  async AddPromotion(input: PromotionDto) {
    return await AddPromotion(input);
  }
}
