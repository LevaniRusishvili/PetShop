// // types/index.ts

// export interface Animal {
//   id: number;
//   image: string;
//   name: string;
//   priceUSD: number;
//   priceGEL: number;
//   description: string;
//   isPopular: boolean;
//   stock: number;
//   categoryId: number;
// }

// export interface Category {
//   id: number;
//   title: string;
//   description: string;
// }

// export interface AnimalsWithCategories {
//   id: number;
//   animal_id: number;
//   category_id: number;
// }

// export interface AnimalsState {
//   animals: Animal[];
//   loading: boolean;
//   error: string | null;
// }

// export interface CategoriesState {
//   categories: Category[];
//   loading: boolean;
//   error: string | null;
// }







export interface Animal {
  id: number;
  image: string;
  name: string;
  priceUSD: number;
  priceGEL: number;
  description: string;
  isPopular: boolean;
  stock: number;
  categoryId: number;
}

export interface Category {
  id: number;
  title: string;
  description: string;
}

export interface AnimalsWithCategories {
  id: number;
  animal_id: number;
  category_id: number;
}

export interface AnimalsState {
  animals: Animal[];
  loading: boolean;
  error: string | null;
}

export interface CategoriesState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}
