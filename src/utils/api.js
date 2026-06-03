// src/utils/api.js

// API configuration - baca dari env variable VITE_API_URL
// Development: buat file .env dengan VITE_API_URL=http://localhost:5000/api
// Production : buat env variable di Vercel dashboard
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Kirim gambar ke backend Express.js untuk analisis nutrisi
 * Mengikuti workflow 6-step sesuai diagram
 */
export const analyzeFoodImage = async (imageFile) => {
  try {
    // Buat FormData untuk upload file
    const formData = new FormData();
    formData.append('image', imageFile);

    console.log("Step 1: Mengirim file ke server:", imageFile.name);
    console.log("API Endpoint:", `${API_BASE_URL}/nutrition/analyze`);

    // Step 1-6: Complete workflow - Kirim request ke backend
    const response = await fetch(`${API_BASE_URL}/nutrition/analyze`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    
    if (result.status !== 'success') {
      throw new Error(result.message || 'Analisis gagal');
    }

    console.log("Step 6: Received complete nutrition response:", result.data);
    return result;
    
  } catch (error) {
    console.error('Error analyzing food image:', error);
    
    // Fallback ke mock data jika backend tidak tersedia
    console.log("Backend tidak tersedia, menggunakan mock data...");
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: 'success',
          message: 'Analisis gizi berhasil (mock data - backend offline)',
          data: {
            carbs: Math.floor(Math.random() * (200 - 100 + 1)) + 100, 
            protein: Math.floor(Math.random() * (80 - 30 + 1)) + 30,  
            veggies: Math.floor(Math.random() * (150 - 50 + 1)) + 50, 
            healthScore: Math.floor(Math.random() * (100 - 60 + 1)) + 60,
            foodLabel: 'mock_food',
            foodName: { indonesian: 'Makanan Mock', english: 'Mock Food' },
            analysisMethod: 'Mock Data Fallback'
          }
        });
      }, 1000);
    });
  }
};

/**
 * Step 2: AI Model Classification Only
 */
export const classifyFoodImage = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append('image', imageFile);

    console.log("Step 2: Classifying food image...");

    const response = await fetch(`${API_BASE_URL}/nutrition/predict`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Classification error: ${response.status}`);
    }

    const result = await response.json();
    console.log("Step 3: Food classified as:", result.foodLabel);
    
    return result;
  } catch (error) {
    console.error('Food classification failed:', error);
    throw error;
  }
};

/**
 * Step 4: Database Lookup by Food Label
 */
export const getNutritionByLabel = async (foodLabel) => {
  try {
    console.log("Step 4: Querying nutrition for:", foodLabel);
    
    const response = await fetch(`${API_BASE_URL}/nutrition/lookup/${foodLabel}`);
    if (!response.ok) {
      throw new Error(`Lookup failed: ${response.statusText}`);
    }
    
    const result = await response.json();
    console.log("Step 5: Nutrition data retrieved");
    
    return result;
  } catch (error) {
    console.error('Nutrition lookup failed:', error);
    throw error;
  }
};

/**
 * Get Available Foods List
 */
export const getAvailableFoods = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/nutrition/foods`);
    if (!response.ok) {
      throw new Error(`Failed to get foods: ${response.statusText}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching foods list:', error);
    throw error;
  }
};

/**
 * Cek status kesehatan backend
 */
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Backend health check failed:', error);
    throw error;
  }
};

/**
 * Ambil riwayat analisis makanan
 */
export const getFoodAnalysesHistory = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/food-analyses`);
    if (!response.ok) {
      throw new Error(`Failed to fetch history: ${response.statusText}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching food analyses history:', error);
    throw error;
  }
};
