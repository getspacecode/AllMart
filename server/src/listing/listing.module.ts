import { Module } from '@nestjs/common';
import { ListingService } from './listing.service';
import { ListingResolver } from './listing.resolve';

@Module({
  providers: [ListingService, ListingResolver],
})
export class ListingModule {}
