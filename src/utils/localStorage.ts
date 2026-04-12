// import type { Animal, AnimalsWithCategories, Category } from "../types";

// export const STORAGE_KEYS = {
//   ANIMALS: "animals",
//   CATEGORIES: "categories",
//   ANIMALS_WITH_CATEGORIES: "animals_with_categories",
// } as const;

// export const defaultAnimals: Animal[] = [
//   {
//     id: 1,
//     name: "Golden Retriever",
//     image: "🐶",
//     priceUSD: 800,
//     priceGEL: 2160,
//     description:
//       "Friendly, intelligent, and devoted dogs. Great family pets that love children and are highly trainable.",
//     isPopular: true,
//     stock: 10,
//     categoryId: 1,
//   },
//   {
//     id: 2,
//     name: "Persian Cat",
//     image: "🐱",
//     priceUSD: 1580,
//     priceGEL: 4266,
//     description:
//       "Elegant long-haired cats with calm temperament. Known for their luxurious coat and gentle personality.",
//     isPopular: true,
//     stock: 5,
//     categoryId: 2,
//   },
//   {
//     id: 3,
//     image: "🐦",
//     name: "Canary",
//     priceUSD: 120,
//     priceGEL: 324,
//     description:
//       "Beautiful singing birds that bring joy to any home. Easy to care for and delightful companions.",
//     isPopular: false,
//     stock: 15,
//     categoryId: 3,
//   },
//   {
//     id: 4,
//     image: "🐟",
//     name: "Nice Fish",
//     priceUSD: 25,
//     priceGEL: 72.5,
//     description:
//       "Colorful and energetic fish that are perfect for any aquarium. Easy to care for and a joy to watch.",
//     isPopular: false,
//     stock: 2,
//     categoryId: 4,
//   },
//   // ========== ახალი ცხოველები ==========
//   {
//     id: 5,
//     name: "German Shepherd",
//     image: "🐕‍🦺",
//     priceUSD: 1200,
//     priceGEL: 3240,
//     description:
//       "Intelligent, loyal, and courageous working dogs. Excellent guard dogs and family protectors.",
//     isPopular: true,
//     stock: 7,
//     categoryId: 1,
//   },
//   {
//     id: 6,
//     name: "French Bulldog",
//     image: "🐕",
//     priceUSD: 2500,
//     priceGEL: 6750,
//     description:
//       "Playful, adaptable, and affectionate companions. Known for their bat-like ears and charming personality.",
//     isPopular: true,
//     stock: 3,
//     categoryId: 1,
//   },
//   {
//     id: 7,
//     name: "Siamese Cat",
//     image: "🐈",
//     priceUSD: 1200,
//     priceGEL: 3240,
//     description:
//       "Vocal, intelligent, and social cats with distinctive color points. Very affectionate and people-oriented.",
//     isPopular: true,
//     stock: 4,
//     categoryId: 2,
//   },
//   {
//     id: 8,
//     name: "Maine Coon",
//     image: "🐈‍",
//     priceUSD: 1800,
//     priceGEL: 4860,
//     description:
//       "Gentle giants with tufted ears and bushy tails. Friendly, intelligent, and great with families.",
//     isPopular: false,
//     stock: 6,
//     categoryId: 2,
//   },
//   {
//     id: 9,
//     name: "Cockatiel",
//     image: "🦜",
//     priceUSD: 250,
//     priceGEL: 675,
//     description:
//       "Affectionate and playful parrots known for their whistling abilities. Great beginner birds.",
//     isPopular: true,
//     stock: 12,
//     categoryId: 3,
//   },
//   {
//     id: 10,
//     name: "Budgie Parakeet",
//     image: "🐦",
//     priceUSD: 45,
//     priceGEL: 121.5,
//     description:
//       "Small, colorful parrots that are easy to tame and train. Excellent talkers and mimics.",
//     isPopular: false,
//     stock: 25,
//     categoryId: 3,
//   },
//   {
//     id: 11,
//     name: "Goldfish",
//     image: "🐠",
//     priceUSD: 15,
//     priceGEL: 40.5,
//     description:
//       "Classic beginner fish with beautiful golden scales. Hardy and easy to maintain.",
//     isPopular: false,
//     stock: 50,
//     categoryId: 4,
//   },
//   {
//     id: 12,
//     name: "Betta Fish",
//     image: "🐟",
//     priceUSD: 30,
//     priceGEL: 81,
//     description:
//       "Vibrant, colorful fish with flowing fins. Known for their aggressive behavior - keep alone!",
//     isPopular: true,
//     stock: 20,
//     categoryId: 4,
//   },
//   {
//     id: 13,
//     name: "Rabbit",
//     image: "🐰",
//     priceUSD: 85,
//     priceGEL: 229.5,
//     description:
//       "Soft, gentle, and social pets that love to hop and play. Great for apartments.",
//     isPopular: true,
//     stock: 8,
//     categoryId: 5,
//   },
//   {
//     id: 14,
//     name: "Guinea Pig",
//     image: "🐹",
//     priceUSD: 50,
//     priceGEL: 135,
//     description:
//       "Cuddly, vocal rodents that whistle when happy. Great first pets for children.",
//     isPopular: false,
//     stock: 15,
//     categoryId: 5,
//   },
//   {
//     id: 15,
//     name: "Hamster",
//     image: "🐭",
//     priceUSD: 25,
//     priceGEL: 67.5,
//     description:
//       "Small, nocturnal pets that love to run on wheels and explore tunnels.",
//     isPopular: false,
//     stock: 30,
//     categoryId: 5,
//   },
//   {
//     id: 16,
//     name: "Hedgehog",
//     image: "🦔",
//     priceUSD: 200,
//     priceGEL: 540,
//     description:
//       "Unique, spiny pets that curl into balls when scared. Becoming increasingly popular.",
//     isPopular: true,
//     stock: 4,
//     categoryId: 5,
//   },
//   {
//     id: 17,
//     name: "Bearded Dragon",
//     image: "🦎",
//     priceUSD: 350,
//     priceGEL: 945,
//     description:
//       "Friendly lizards that enjoy being handled. Great for reptile enthusiasts.",
//     isPopular: false,
//     stock: 6,
//     categoryId: 6,
//   },
//   {
//     id: 18,
//     name: "Leopard Gecko",
//     image: "🦎",
//     priceUSD: 150,
//     priceGEL: 405,
//     description:
//       "Easy-to-care-for geckos with spotted patterns and cute smiles.",
//     isPopular: true,
//     stock: 10,
//     categoryId: 6,
//   },
//   {
//     id: 19,
//     name: "African Grey Parrot",
//     image: "🦜",
//     priceUSD: 3000,
//     priceGEL: 8100,
//     description:
//       "Highly intelligent parrots known for exceptional talking ability. Needs experienced owner.",
//     isPopular: true,
//     stock: 2,
//     categoryId: 3,
//   },
//   {
//     id: 20,
//     name: "Poodle",
//     image: "🐩",
//     priceUSD: 1800,
//     priceGEL: 4860,
//     description:
//       "Elegant, intelligent dogs with hypoallergenic coats. Excellent for allergy sufferers.",
//     isPopular: false,
//     stock: 5,
//     categoryId: 1,
//   },
// ];

// export const defaultCategories: Category[] = [
//   {
//     id: 1,
//     title: "Dogs",
//     description: "Loyal and friendly companions perfect for families",
//   },
//   {
//     id: 2,
//     title: "Cats",
//     description: "Independent and graceful pets with unique personalities",
//   },
//   {
//     id: 3,
//     title: "Birds",
//     description: "Colorful and melodious friends that brighten any home",
//   },
//   {
//     id: 4,
//     title: "Fish",
//     description: "Peaceful aquatic companions for relaxation",
//   },
//   // ========== ახალი კატეგორიები ==========
//   {
//     id: 5,
//     title: "Small Animals",
//     description:
//       "Hamsters, guinea pigs, rabbits and other adorable pocket pets",
//   },
//   {
//     id: 6,
//     title: "Reptiles",
//     description:
//       "Fascinating scaly companions including lizards, geckos and dragons",
//   },
//   {
//     id: 7,
//     title: "Exotic Pets",
//     description: "Unique and rare animals for experienced owners",
//   },
//   {
//     id: 8,
//     title: "Horses",
//     description: "Majestic equine companions for riding and bonding",
//   },
//   {
//     id: 9,
//     title: "Farm Animals",
//     description: "Goats, sheep, pigs and other friendly barnyard friends",
//   },
// ];

// export const defaultRelations: AnimalsWithCategories[] = [
//   // Dogs
//   { id: 1, animal_id: 1, category_id: 1 },
//   { id: 2, animal_id: 5, category_id: 1 },
//   { id: 3, animal_id: 6, category_id: 1 },
//   { id: 4, animal_id: 20, category_id: 1 },
//   // Cats
//   { id: 5, animal_id: 2, category_id: 2 },
//   { id: 6, animal_id: 7, category_id: 2 },
//   { id: 7, animal_id: 8, category_id: 2 },
//   // Birds
//   { id: 8, animal_id: 3, category_id: 3 },
//   { id: 9, animal_id: 9, category_id: 3 },
//   { id: 10, animal_id: 10, category_id: 3 },
//   { id: 11, animal_id: 19, category_id: 3 },
//   // Fish
//   { id: 12, animal_id: 4, category_id: 4 },
//   { id: 13, animal_id: 11, category_id: 4 },
//   { id: 14, animal_id: 12, category_id: 4 },
//   // Small Animals
//   { id: 15, animal_id: 13, category_id: 5 },
//   { id: 16, animal_id: 14, category_id: 5 },
//   { id: 17, animal_id: 15, category_id: 5 },
//   { id: 18, animal_id: 16, category_id: 5 },
//   // Reptiles
//   { id: 19, animal_id: 17, category_id: 6 },
//   { id: 20, animal_id: 18, category_id: 6 },
// ];

// export const loadFromStorage = <T>(key: string, defaultValue: T): T => {
//   try {
//     const storedData = localStorage.getItem(key);

//     if (storedData !== null) {
//       return JSON.parse(storedData) as T;
//     }
//     const stringifiedDefault = JSON.stringify(defaultValue);
//     localStorage.setItem(key, stringifiedDefault);
//     return defaultValue;
//   } catch (error) {
//     console.error(`Error loading ${key} from localStorage:`, error);
//     return defaultValue;
//   }
// };

// export const loadAnimals = (): Animal[] => {
//   return loadFromStorage(STORAGE_KEYS.ANIMALS, defaultAnimals);
// };

// export const loadCategories = (): Category[] => {
//   return loadFromStorage(STORAGE_KEYS.CATEGORIES, defaultCategories);
// };

// export const loadRelations = (): AnimalsWithCategories[] => {
//   return loadFromStorage(
//     STORAGE_KEYS.ANIMALS_WITH_CATEGORIES,
//     defaultRelations,
//   );
// };





// utils/localStorage.ts
import type { Animal, AnimalsWithCategories, Category } from "../types";

export const STORAGE_KEYS = {
  ANIMALS: "animals",
  CATEGORIES: "categories",
  ANIMALS_WITH_CATEGORIES: "animals_with_categories",
} as const;

export const defaultAnimals: Animal[] = [
  // DOGS - Unique images
  {
    id: 1,
    name: "Golden Retriever",
    image: "/assets/goldenRetriever.jpg",
    priceUSD: 800,
    priceGEL: 2160,
    description:
      "Friendly, intelligent, and devoted dogs. Great family pets that love children and are highly trainable.",
    isPopular: true,
    stock: 10,
    categoryId: 1,
  },
  {
    id: 5,
    name: "German Shepherd",
    image: "/assets/germanShepherd.jpg",
    priceUSD: 1200,
    priceGEL: 3240,
    description:
      "Intelligent, loyal, and courageous working dogs. Excellent guard dogs and family protectors.",
    isPopular: true,
    stock: 7,
    categoryId: 1,
  },
  {
    id: 6,
    name: "French Bulldog",
    image: "/assets/frenchbulldog.jpg",
    priceUSD: 2500,
    priceGEL: 6750,
    description:
      "Playful, adaptable, and affectionate companions. Known for their bat-like ears and charming personality.",
    isPopular: true,
    stock: 3,
    categoryId: 1,
  },
  {
    id: 20,
    name: "Poodle",
    image: "/assets/Poodle.jpg",
    priceUSD: 1800,
    priceGEL: 4860,
    description:
      "Elegant, intelligent dogs with hypoallergenic coats. Excellent for allergy sufferers.",
    isPopular: false,
    stock: 5,
    categoryId: 1,
  },

  // CATS - Unique images
  {
    id: 2,
    name: "Persian Cat",
    image: "/assets/PersianCat.jpg",
    priceUSD: 1580,
    priceGEL: 4266,
    description:
      "Elegant long-haired cats with calm temperament. Known for their luxurious coat and gentle personality.",
    isPopular: true,
    stock: 5,
    categoryId: 2,
  },
  {
    id: 7,
    name: "Siamese Cat",
    image: "/assets/SiameseCat.jpg",
    priceUSD: 1200,
    priceGEL: 3240,
    description:
      "Vocal, intelligent, and social cats with distinctive color points. Very affectionate and people-oriented.",
    isPopular: true,
    stock: 4,
    categoryId: 2,
  },
  {
    id: 8,
    name: "Maine Coon",
    image: "/assets/MaineCoon.jpg",
    priceUSD: 1800,
    priceGEL: 4860,
    description:
      "Gentle giants with tufted ears and bushy tails. Friendly, intelligent, and great with families.",
    isPopular: false,
    stock: 6,
    categoryId: 2,
  },

  // // BIRDS - ALL UNIQUE images
  // {
  //   id: 3,
  //   name: "Canary",
  //   image: "/assets/Canary.jpg",
  //   priceUSD: 120,
  //   priceGEL: 324,
  //   description:
  //     "Beautiful singing birds that bring joy to any home. Easy to care for and delightful companions.",
  //   isPopular: false,
  //   stock: 15,
  //   categoryId: 3,
  // },
  // {
  //   id: 9,
  //   name: "Cockatiel",
  //   image: "/assets/Cockatiel.jpg",
  //   priceUSD: 250,
  //   priceGEL: 675,
  //   description:
  //     "Affectionate and playful parrots known for their whistling abilities. Great beginner birds.",
  //   isPopular: true,
  //   stock: 12,
  //   categoryId: 3,
  // },
  // {
  //   id: 10,
  //   name: "Budgie Parakeet",
  //   image: "/assets/BudgieParakeet.jpg",
  //   priceUSD: 45,
  //   priceGEL: 121.5,
  //   description:
  //     "Small, colorful parrots that are easy to tame and train. Excellent talkers and mimics.",
  //   isPopular: false,
  //   stock: 25,
  //   categoryId: 3,
  // },
  // {
  //   id: 19,
  //   name: "African Grey Parrot",
  //   image: "/assets/african-grey-parrot.jpg",
  //   priceUSD: 3000,
  //   priceGEL: 8100,
  //   description:
  //     "Highly intelligent parrots known for exceptional talking ability. Needs experienced owner.",
  //   isPopular: true,
  //   stock: 2,
  //   categoryId: 3,
  // },

  // // FISH - ALL UNIQUE images
  // {
  //   id: 4,
  //   name: "Betta Fish",
  //   image: "/assets/Bettafish.jpg",
  //   priceUSD: 30,
  //   priceGEL: 81,
  //   description:
  //     "Vibrant, colorful fish with flowing fins. Known for their aggressive behavior - keep alone!",
  //   isPopular: true,
  //   stock: 20,
  //   categoryId: 4,
  // },
  // {
  //   id: 11,
  //   name: "Goldfish",
  //   image: "/assets/goldFish.jpg",
  //   priceUSD: 15,
  //   priceGEL: 40.5,
  //   description:
  //     "Classic beginner fish with beautiful golden scales. Hardy and easy to maintain.",
  //   isPopular: false,
  //   stock: 50,
  //   categoryId: 4,
  // },
  // {
  //   id: 12,
  //   name: "Angelfish",
  //   image: "/assets/Angelfish.jpg",
  //   priceUSD: 35,
  //   priceGEL: 94.5,
  //   description:
  //     "Graceful freshwater fish with striking triangular shape and beautiful stripes.",
  //   isPopular: true,
  //   stock: 15,
  //   categoryId: 4,
  // },

  // // SMALL ANIMALS - Unique images
  // {
  //   id: 13,
  //   name: "Rabbit",
  //   image: "/assets/Rabbit.jpg",
  //   priceUSD: 85,
  //   priceGEL: 229.5,
  //   description:
  //     "Soft, gentle, and social pets that love to hop and play. Great for apartments.",
  //   isPopular: true,
  //   stock: 8,
  //   categoryId: 5,
  // },
  {
    id: 14,
    name: "Guinea Pig",
    image: "/assets/GuineaPig.jpg",
    priceUSD: 50,
    priceGEL: 135,
    description:
      "Cuddly, vocal rodents that whistle when happy. Great first pets for children.",
    isPopular: false,
    stock: 15,
    categoryId: 5,
  },
  // {
  //   id: 15,
  //   name: "Hamster",
  //   image: "/assets/Hamster.jpg",
  //   priceUSD: 25,
  //   priceGEL: 67.5,
  //   description:
  //     "Small, nocturnal pets that love to run on wheels and explore tunnels.",
  //   isPopular: false,
  //   stock: 30,
  //   categoryId: 5,
  // },
  // {
  //   id: 16,
  //   name: "Hedgehog",
  //   image: "/assets/Hedgehog.jpg",
  //   priceUSD: 200,
  //   priceGEL: 540,
  //   description:
  //     "Unique, spiny pets that curl into balls when scared. Becoming increasingly popular.",
  //   isPopular: true,
  //   stock: 4,
  //   categoryId: 5,
  // },

  // // REPTILES - Unique images
  // {
  //   id: 17,
  //   name: "Bearded Dragon",
  //   image: "/assets/BeardedDragon.jpg",
  //   priceUSD: 350,
  //   priceGEL: 945,
  //   description:
  //     "Friendly lizards that enjoy being handled. Great for reptile enthusiasts.",
  //   isPopular: false,
  //   stock: 6,
  //   categoryId: 6,
  // },
  // {
  //   id: 18,
  //   name: "Leopard Gecko",
  //   image: "/assets/LeopardGecko.jpg",
  //   priceUSD: 150,
  //   priceGEL: 405,
  //   description:
  //     "Easy-to-care-for geckos with spotted patterns and cute smiles.",
  //   isPopular: true,
  //   stock: 10,
  //   categoryId: 6,
  // },
];

export const defaultCategories: Category[] = [
  { id: 1, title: "Dogs", description: "Loyal and friendly companions perfect for families" },
  { id: 2, title: "Cats", description: "Independent and graceful pets with unique personalities" },
  { id: 3, title: "Birds", description: "Colorful and melodious friends that brighten any home" },
  { id: 4, title: "Fish", description: "Peaceful aquatic companions for relaxation" },
  { id: 5, title: "Small Animals", description: "Hamsters, guinea pigs, rabbits and other adorable pocket pets" },
  { id: 6, title: "Reptiles", description: "Fascinating scaly companions including lizards, geckos and dragons" },
];

export const defaultRelations: AnimalsWithCategories[] = [
  { id: 1, animal_id: 1, category_id: 1 },
  { id: 2, animal_id: 5, category_id: 1 },
  { id: 3, animal_id: 6, category_id: 1 },
  { id: 4, animal_id: 20, category_id: 1 },
  { id: 5, animal_id: 2, category_id: 2 },
  { id: 6, animal_id: 7, category_id: 2 },
  { id: 7, animal_id: 8, category_id: 2 },
  { id: 8, animal_id: 3, category_id: 3 },
  { id: 9, animal_id: 9, category_id: 3 },
  { id: 10, animal_id: 10, category_id: 3 },
  { id: 11, animal_id: 19, category_id: 3 },
  { id: 12, animal_id: 4, category_id: 4 },
  { id: 13, animal_id: 11, category_id: 4 },
  { id: 14, animal_id: 12, category_id: 4 },
  { id: 15, animal_id: 13, category_id: 5 },
  { id: 16, animal_id: 14, category_id: 5 },
  { id: 17, animal_id: 15, category_id: 5 },
  { id: 18, animal_id: 16, category_id: 5 },
  { id: 19, animal_id: 17, category_id: 6 },
  { id: 20, animal_id: 18, category_id: 6 },
];

export const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const storedData = localStorage.getItem(key);
    if (storedData !== null) return JSON.parse(storedData) as T;
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return defaultValue;
  }
};

export const loadAnimals = (): Animal[] => loadFromStorage(STORAGE_KEYS.ANIMALS, defaultAnimals);
export const loadCategories = (): Category[] => loadFromStorage(STORAGE_KEYS.CATEGORIES, defaultCategories);
export const loadRelations = (): AnimalsWithCategories[] => loadFromStorage(STORAGE_KEYS.ANIMALS_WITH_CATEGORIES, defaultRelations);