export const LISTING_QUERY = `
 query Listings {
   listings {
     listingId
     userId
     title
     category
     group
     images
     price
     description
     showPhoneNumber
     fullName
     phoneNumber
     updatedAt
     createdAt
     discount
   }
 } 
`;

export const MYLISTING_QUERY = `
  query MyListings($userId: ID!) {
    myListings(userId: $userId) {
      listingId
      userId
      title
      category
      group
      images
      price
      description
      showPhoneNumber
      fullName
      phoneNumber
      updatedAt
      createdAt
      discount
    }
  }
`;

export const LISTING_BY_ID_QUERY = `
 query listing($listingId: ID!) {
   listing(listingId: $listingId) {
     listingId
     userId
     title
     category
     group
     images
     price
     description
     showPhoneNumber
     fullName
     phoneNumber
     updatedAt
     createdAt
     discount
   }
 } 
`;
