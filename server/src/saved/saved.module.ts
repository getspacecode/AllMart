import { Module } from '@nestjs/common';
import { SavedService } from './saved.service';
import { SavedResolver } from './saved.resolve';

@Module({
  providers: [SavedService, SavedResolver],
})
export class SavedModule {}
