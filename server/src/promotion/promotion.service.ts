import { Injectable } from '@nestjs/common';
import { GetPromotion } from './func/getPromotion';
import { AddPromotion, PromotionDto } from './func/addPromotion';

@Injectable()
export class PromotionService {
  constructor() {}

  async GetPromotion(listingId: string) {
    return await GetPromotion(listingId);
  }

  async AddPromotion(input: PromotionDto) {
    return await AddPromotion(input);
  }
}
