import { Injectable } from '@nestjs/common';
import {
  GetByGivenId,
  getByListingId,
  GetByreceivedId,
} from './func/getRating';
import { AddRating, AddRatingDTO } from './func/addRating';
import { deleteRating } from './func/removeRating';
import { DeleteRating } from '../graphql';

@Injectable()
export class RatingService {
  constructor() {}

  async getByReceivedId(receivedId: string) {
    return await GetByreceivedId(receivedId);
  }

  async getByGivenId(givenId: string) {
    return await GetByGivenId(givenId);
  }

  async getByListingId(listingId: string) {
    return await getByListingId(listingId);
  }

  async addRating(input: AddRatingDTO) {
    return await AddRating(input);
  }

  async deleteRating(input: DeleteRating) {
    return await deleteRating(input.receivedId);
  }
}
