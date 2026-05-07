import axios from 'axios';

// Replace with your actual Nutritionix App ID and Key
const APP_ID = 'YOUR_NUTRITIONIX_APP_ID';
const API_KEY = 'YOUR_NUTRITIONIX_API_KEY';

const apiClient = axios.create({
  baseURL: 'https://trackapi.nutritionix.com/v2',
  headers: {
    'x-app-id': APP_ID,
    'x-app-key': API_KEY,
    'Content-Type': 'application/json',
  },
});

export const fetchFoodDetails = async (query) => {
  try {
    const response = await apiClient.post('/natural/nutrients', {
      query: query,
    });
    return response.data.foods;
  } catch (error) {
    console.error("Error fetching food details:", error);
    throw error;
  }
};
