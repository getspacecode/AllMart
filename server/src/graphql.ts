
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class Signin {
    usernameORemail: string;
    password: string;
}

export class Signup {
    username: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    password: string;
}

export class ResetPassword {
    newPassword: string;
    email: string;
}

export class EditProfile {
    userId: string;
    newUsername?: Nullable<string>;
    newEmail?: Nullable<string>;
    newPhoneNumber?: Nullable<string>;
    newFullName?: Nullable<string>;
}

export class ChangePassword {
    userId: string;
    oldPassword: string;
    newPassword: string;
    email: string;
}

export class AddListing {
    userId: string;
    title: string;
    category: string;
    group: string;
    images: string[];
    price: string;
    description: string;
    showPhoneNumber: boolean;
    fullName: string;
    phoneNumber: string;
}

export class EditListing {
    newTitle: string;
    newCategory: string;
    newGroup: string;
    newDescription: string;
    newPrice: string;
    newShowPhone: boolean;
    listingId: string;
    discount?: Nullable<string>;
}

export class DeleteListing {
    listingId: string;
}

export class DeleteAfter30Days {
    listingId: string;
}

export class RestoreListing {
    listingId: string;
}

export class AddPromotion {
    userId: string;
    listingId: string;
    type: string;
    expiresAt: string;
    renewalIntervalDays: string;
    status: string;
    nestrenewal: string;
}

export class AddRating {
    receivedId: string;
    givenId: string;
    listingId: string;
    title: string;
    description: string;
    fullName: string;
}

export class DeleteRating {
    receivedId: string;
}

export class AddSaved {
    userId: string;
    listingId: string;
    fullName: string;
}

export class DeleteSaved {
    userId: string;
    listingId: string;
}

export class User {
    userId: string;
    username: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    links: string[];
    roles?: Nullable<string>;
    updatedAt: DateTime;
    createdAt: DateTime;
}

export class AuthPayload {
    accessToken?: Nullable<string>;
    user: User;
}

export abstract class IQuery {
    abstract user(): User | Promise<User>;

    abstract listing(listingId: string): Nullable<GetListing> | Promise<Nullable<GetListing>>;

    abstract myListings(userId: string): GetListing[] | Promise<GetListing[]>;

    abstract listings(): GetListing[] | Promise<GetListing[]>;

    abstract getPromotion(listingId: string): Nullable<GetPromotion> | Promise<Nullable<GetPromotion>>;

    abstract getByReceivedId(receivedId: string): GetRating[] | Promise<GetRating[]>;

    abstract getByGivenId(givenId: string): GetRating[] | Promise<GetRating[]>;

    abstract getByListingId(listingId: string): GetRating[] | Promise<GetRating[]>;

    abstract getSaved(listingId: string): GetSaved[] | Promise<GetSaved[]>;

    abstract getSavedByUserId(userId: string): SavedListing[] | Promise<SavedListing[]>;
}

export abstract class IMutation {
    abstract signin(input: Signin): AuthPayload | Promise<AuthPayload>;

    abstract signup(input: Signup): AuthPayload | Promise<AuthPayload>;

    abstract resetPassword(input: ResetPassword): boolean | Promise<boolean>;

    abstract editProfile(input: EditProfile): User | Promise<User>;

    abstract changePassword(input: ChangePassword): boolean | Promise<boolean>;

    abstract logout(): boolean | Promise<boolean>;

    abstract addListing(input: AddListing): GetListing | Promise<GetListing>;

    abstract editListing(input: EditListing): GetListing | Promise<GetListing>;

    abstract deleteListing(input: DeleteListing): GetListing | Promise<GetListing>;

    abstract deleteAfter30Days(input: DeleteAfter30Days): GetListing | Promise<GetListing>;

    abstract restoreListing(input: RestoreListing): GetListing | Promise<GetListing>;

    abstract addPromotion(input: AddPromotion): GetPromotion | Promise<GetPromotion>;

    abstract addRating(input: AddRating): GetRating | Promise<GetRating>;

    abstract deleteRating(input: DeleteRating): boolean | Promise<boolean>;

    abstract addSaved(input: AddSaved): GetSaved | Promise<GetSaved>;

    abstract deleteSaved(userId: string, listingId: string): boolean | Promise<boolean>;
}

export class GetListing {
    listingId: string;
    userId: string;
    title: string;
    category: string;
    group: string;
    images: string[];
    price: string;
    description: string;
    showPhoneNumber: boolean;
    fullName: string;
    phoneNumber: string;
    updatedAt: DateTime;
    createdAt: DateTime;
    discount?: Nullable<string>;
}

export class GetPromotion {
    userId: string;
    listingId: string;
    type: string;
    expiresAt: string;
    renewalIntervalDays: string;
    status: string;
    nestrenewal: string;
    createdAt: DateTime;
    updatedAt: DateTime;
}

export class GetRating {
    givenId: string;
    receivedId: string;
    listingId: string;
    title: string;
    description: string;
    fullName: string;
    createdAt: DateTime;
}

export class GetSaved {
    savedId: string;
    userId: string;
    listingId: string;
    fullName: string;
}

export class SavedListing {
    savedId: string;
    userId: string;
    listingId: string;
    fullName: string;
    title: string;
    description: string;
    price: string;
    category: string;
    group: string;
    images: string[];
}

export type DateTime = any;
type Nullable<T> = T | null;
