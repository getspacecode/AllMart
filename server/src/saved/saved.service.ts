import { Injectable } from '@nestjs/common';
import { getSaved, getSavedByUserId } from './func/getSaved';
import { addSaved, AddSavedDTO } from './func/addSaved';
import { deleteSaved } from './func/deleteSaved';

@Injectable()
export class SavedService {
  constructor() {}

  async getSaved(listingId: string) {
    return await getSaved(listingId);
  }

  async getSavedByUserId(userId: string) {
    return await getSavedByUserId(userId);
  }

  async addSaved(dto: AddSavedDTO) {
    return await addSaved(dto);
  }

  async deleteSaved(userId: string, listingId: string) {
    return await deleteSaved(userId, listingId);
  }
}
