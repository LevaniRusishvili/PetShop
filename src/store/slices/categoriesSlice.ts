// import { createSlice } from "@reduxjs/toolkit";
// import type { Category } from "../../types";
// import { loadCategories } from "../../utils/localStorage";

import { createSlice } from "@reduxjs/toolkit";
import type { Category } from "../../types";
import { loadCategories } from "../../utils/localStorage";



// interface CategoryState {
//     categories: Category[];
//     loading: boolean;
//     error: string | null;
// }

// const initialState: CategoryState = {
//     categories: loadCategories(),
//     loading: false,
//     error: null,


// }

// const CategorySlice = createSlice({
//     name: "categories",
//     initialState,
//     reducers: {
//         addCategory: (state, action) => {
//             state.categories.push(action.payload);
//         }
//     }
// })


// export const {addCategory} = CategorySlice.actions;

// export default CategorySlice.reducer;



interface CategoryState {
    categories: Category[];
    loading: boolean;
    error: string | null;
}

const initialState : CategoryState = {
    categories: loadCategories(),
    loading: false,
    error: null,

}


const categorySlice = createSlice({
    name: "categories",
    initialState,
    reducers: {
        addCategory: (state, action) => {
            state.categories.push(action.payload);
        },
        deleteCategory: (state, action) => {    //gasasworebeli

            

            state.categories = state.categories.filter((category) => category.id !== action.payload);
        },
        updateCategory: (state, action) => {
            const index = state.categories.findIndex((category) => category.id ===action.payload.id);
            if(index!== -1) {
                state.categories[index] = action.payload;
            }
        }
    }
})

export const {addCategory, deleteCategory, updateCategory} = categorySlice.actions;

export default categorySlice.reducer 