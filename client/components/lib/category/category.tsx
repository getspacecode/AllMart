export type SubCategory = {
  id: string;
  name: string;
};

export type Category = {
  id: string;
  name: string;
  subcategories: SubCategory[];
};

export const categories: Category[] = [
  {
    id: "vehicles",
    name: "Vehicles",
    subcategories: [
      { id: "cars", name: "Cars" },
      { id: "motorcycles", name: "Motorcycles & Scooters" },
      { id: "trucks", name: "Trucks & Vans" },
      { id: "bicycles", name: "Bicycles" },
      { id: "car-parts", name: "Car Parts & Accessories" },
      { id: "boats", name: "Boats & Water Vehicles" },
      { id: "caravans", name: "Caravans & Campers" },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    subcategories: [
      { id: "apartments-sale", name: "Apartments for Sale" },
      { id: "apartments-rent", name: "Apartments for Rent" },
      { id: "houses", name: "Houses" },
      { id: "land", name: "Land & Plots" },
      { id: "commercial", name: "Commercial Property" },
      { id: "garages", name: "Garages & Parking" },
      { id: "holiday", name: "Holiday Homes" },
    ],
  },
  {
    id: "phones",
    name: "Mobile Phones",
    subcategories: [
      { id: "smartphones", name: "Smartphones" },
      { id: "phone-accessories", name: "Accessories" },
      { id: "phone-parts", name: "Parts & Repair" },
      { id: "smartwatches", name: "Smartwatches" },
      { id: "tablets", name: "Tablets" },
    ],
  },
  {
    id: "computers",
    name: "Computers",
    subcategories: [
      { id: "laptops", name: "Laptops" },
      { id: "desktops", name: "Desktop Computers" },
      { id: "monitors", name: "Monitors" },
      { id: "components", name: "Components" },
      { id: "peripherals", name: "Keyboards, Mice & Peripherals" },
      { id: "networking", name: "Networking" },
      { id: "printers", name: "Printers & Scanners" },
      { id: "software", name: "Software" },
    ],
  },
  {
    id: "electronics",
    name: "Electronics",
    subcategories: [
      { id: "tv", name: "TVs" },
      { id: "audio", name: "Audio & Speakers" },
      { id: "headphones", name: "Headphones" },
      { id: "cameras", name: "Cameras & Photography" },
      { id: "drones", name: "Drones" },
      { id: "video-games", name: "Video Games & Consoles" },
    ],
  },
  {
    id: "home-appliances",
    name: "Home Appliances",
    subcategories: [
      { id: "kitchen-appliances", name: "Kitchen Appliances" },
      { id: "washing", name: "Washing Machines & Dryers" },
      { id: "fridges", name: "Fridges & Freezers" },
      { id: "heating-cooling", name: "Heating & Cooling" },
      { id: "vacuums", name: "Vacuum Cleaners" },
      { id: "small-appliances", name: "Small Appliances" },
    ],
  },
  {
    id: "home-garden",
    name: "Home & Garden",
    subcategories: [
      { id: "furniture", name: "Furniture" },
      { id: "decor", name: "Decor & Lighting" },
      { id: "kitchenware", name: "Kitchenware" },
      { id: "garden", name: "Garden & Outdoor" },
      { id: "building-materials", name: "Building Materials" },
      { id: "bathroom", name: "Bathroom" },
    ],
  },
  {
    id: "tools",
    name: "Tools & Equipment",
    subcategories: [
      { id: "power-tools", name: "Power Tools" },
      { id: "hand-tools", name: "Hand Tools" },
      { id: "garden-tools", name: "Garden Tools" },
      { id: "workshop", name: "Workshop Machinery" },
      { id: "generators", name: "Generators" },
    ],
  },
  {
    id: "fashion",
    name: "Clothing & Footwear",
    subcategories: [
      { id: "men-clothing", name: "Men's Clothing" },
      { id: "women-clothing", name: "Women's Clothing" },
      { id: "shoes", name: "Shoes" },
      { id: "bags", name: "Bags & Luggage" },
      { id: "jewelry", name: "Jewelry" },
      { id: "watches", name: "Watches" },
      { id: "accessories", name: "Accessories" },
    ],
  },
  {
    id: "health-beauty",
    name: "Health & Beauty",
    subcategories: [
      { id: "cosmetics", name: "Cosmetics" },
      { id: "perfumes", name: "Perfumes" },
      { id: "hair", name: "Hair Care & Styling" },
      { id: "medical", name: "Medical Equipment" },
      { id: "supplements", name: "Supplements" },
    ],
  },
  {
    id: "kids",
    name: "Baby & Kids",
    subcategories: [
      { id: "kids-clothing", name: "Kids' Clothing" },
      { id: "strollers", name: "Strollers & Car Seats" },
      { id: "toys", name: "Toys" },
      { id: "baby-furniture", name: "Baby Furniture" },
      { id: "school", name: "School Supplies" },
    ],
  },
  {
    id: "sports",
    name: "Sports & Recreation",
    subcategories: [
      { id: "fitness", name: "Fitness Equipment" },
      { id: "team-sports", name: "Team Sports" },
      { id: "camping", name: "Camping & Hiking" },
      { id: "fishing", name: "Fishing" },
      { id: "hunting", name: "Hunting" },
      { id: "winter-sports", name: "Winter Sports" },
      { id: "water-sports", name: "Water Sports" },
    ],
  },
  {
    id: "hobbies",
    name: "Hobbies & Entertainment",
    subcategories: [
      { id: "books", name: "Books" },
      { id: "music-instruments", name: "Musical Instruments" },
      { id: "movies-music", name: "Movies & Music" },
      { id: "collectibles", name: "Collectibles & Antiques" },
      { id: "board-games", name: "Board Games & Puzzles" },
      { id: "art", name: "Art & Crafts" },
    ],
  },
  {
    id: "animals",
    name: "Animals",
    subcategories: [
      { id: "dogs", name: "Dogs" },
      { id: "cats", name: "Cats" },
      { id: "birds", name: "Birds" },
      { id: "fish", name: "Fish & Aquariums" },
      { id: "livestock", name: "Livestock" },
      { id: "pet-supplies", name: "Pet Supplies" },
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture",
    subcategories: [
      { id: "tractors", name: "Tractors & Machinery" },
      { id: "farm-equipment", name: "Farm Equipment" },
      { id: "seeds", name: "Seeds & Plants" },
      { id: "feed", name: "Animal Feed" },
      { id: "produce", name: "Produce" },
    ],
  },
  {
    id: "business",
    name: "Business & Industry",
    subcategories: [
      { id: "office-equipment", name: "Office Equipment" },
      { id: "industrial", name: "Industrial Machinery" },
      { id: "shop-equipment", name: "Shop & Restaurant Equipment" },
      { id: "packaging", name: "Packaging & Supplies" },
    ],
  },
  {
    id: "services",
    name: "Services",
    subcategories: [
      { id: "repair", name: "Repair & Maintenance" },
      { id: "construction", name: "Construction & Renovation" },
      { id: "transport", name: "Transport & Moving" },
      { id: "education", name: "Education & Lessons" },
      { id: "it-services", name: "IT & Web Services" },
      { id: "cleaning", name: "Cleaning" },
      { id: "events", name: "Events & Catering" },
    ],
  },
  {
    id: "jobs",
    name: "Jobs",
    subcategories: [
      { id: "full-time", name: "Full-time" },
      { id: "part-time", name: "Part-time" },
      { id: "seasonal", name: "Seasonal" },
      { id: "freelance", name: "Freelance" },
      { id: "internships", name: "Internships" },
    ],
  },
  {
    id: "tickets-travel",
    name: "Tickets & Travel",
    subcategories: [
      { id: "event-tickets", name: "Event Tickets" },
      { id: "accommodation", name: "Accommodation" },
      { id: "travel-packages", name: "Travel Packages" },
    ],
  },
  {
    id: "other",
    name: "Other",
    subcategories: [{ id: "misc", name: "Miscellaneous" }],
  },
];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export function getSubcategories(categoryId: string) {
  return getCategory(categoryId)?.subcategories ?? [];
}
