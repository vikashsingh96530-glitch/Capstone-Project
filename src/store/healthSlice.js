import { createSlice } from '@reduxjs/toolkit';

const healthSlice = createSlice({
  name: 'health',
  initialState: {
    meals: [],
    workouts: [],
    profile: null,
  },
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    addMeal: (state, action) => {
      state.meals.push(action.payload); // Create
    },
    updateMeal: (state, action) => {
      const index = state.meals.findIndex(meal => meal.id === action.payload.id);
      if (index !== -1) state.meals[index] = action.payload; // Update
    },
    deleteMeal: (state, action) => {
      state.meals = state.meals.filter(meal => meal.id !== action.payload); // Delete
    }
  }
});

export const { setProfile, addMeal, updateMeal, deleteMeal } = healthSlice.actions;
export default healthSlice.reducer;
