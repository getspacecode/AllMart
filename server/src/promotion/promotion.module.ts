import { Module } from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { PromotionResolve } from './promotion.resolve';

@Module({
  providers: [PromotionService, PromotionResolve],
})
export class PromotionModule {}
