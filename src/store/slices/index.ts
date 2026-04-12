import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "./categoriesSlice";
import animalReducer from "./animalSlice";
import clientReducer from "./ClientSlice"
export const store = configureStore({
  reducer: {
    categories: categoryReducer,
    animals: animalReducer,
    client: clientReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

//store.getState() აბრუნებს მთლიანი state-ის ტიპს
//ReturnType<T> იღებს ფუნქციის დაბრუნების ტიპს
//შედეგად ვიღებთ state-ის TypeScript ტიპს
