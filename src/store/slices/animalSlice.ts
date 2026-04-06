import { createSlice } from "@reduxjs/toolkit";
import type { Animal } from "../../types";
import { loadAnimals } from "../../utils/localStorage";

interface AnimalState {
  animals: Animal[];
  selectedAnimalId: number | null;
  loading: boolean;
  error: string | null;
}

const initialState: AnimalState = {
    animals: loadAnimals(),
     selectedAnimalId: null,
    loading: false,
    error: null,
}

const animalSlice = createSlice({
    name: "animals",
    initialState,
    reducers: {
        setSelectedAnimal: (state, action) => {
            state.selectedAnimalId = action.payload;
        },
        refreshAnimals: (state) => {
            state.animals = loadAnimals();
        },
        deleteAnimal: (state, action) => {
            state.animals = state.animals.filter((animal)=> animal.id !==action.payload);
        },
         addAnimal: (state, action) => {
    state.animals.push(action.payload);
  },
  updateAnimal: (state, action) => {
    const index = state.animals.findIndex((animal) => animal.id === action.payload.id);
    if (index !== -1) {
      state.animals[index] = action.payload;
    }
  }

    }
})

export const {setSelectedAnimal, deleteAnimal, addAnimal, updateAnimal} = animalSlice.actions;

export default animalSlice.reducer;