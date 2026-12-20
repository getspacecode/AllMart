import { Module } from '@nestjs/common';
import { RatingService } from './rating.service';
import { RatingResolve } from './rating.resolve';

@Module({
  providers: [RatingService, RatingResolve],
})
export class RatingModule {}
