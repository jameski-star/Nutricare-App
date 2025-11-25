// Helper functions for integrating with real food recognition models
import tf from './tensorflowMock';

/**
 * Loads a pre-trained food recognition model
 * Ready for BinhQuocNguyen model from Hugging Face
 * @param {string} modelPath - Path to the model files
 * @returns {Promise<tf.LayersModel>} Loaded TensorFlow.js model
 */
export async function loadFoodModel(modelPath) {
  try {
    console.log('Loading food recognition model...');
    const model = await tf.loadLayersModel(modelPath);
    console.log('Food recognition model loaded successfully');
    return model;
  } catch (error) {
    console.error('Error loading food model:', error);
    throw new Error('Failed to load food recognition model');
  }
}

/**
 * Preprocesses an image for food recognition
 * Compatible with BinhQuocNguyen model requirements
 * @param {HTMLImageElement} imageElement - The image element to process
 * @returns {tf.Tensor} Preprocessed tensor ready for model input
 */
export function preprocessImage(imageElement) {
  // Convert image to tensor
  const tensor = tf.browser.fromPixels(imageElement)
    .resizeNearestNeighbor([224, 224]) // Resize to model input size (standard for many models)
    .toFloat()
    .div(tf.scalar(255.0)) // Normalize pixel values to [0, 1]
    .expandDims(); // Add batch dimension
  
  return tensor;
}

/**
 * Runs food recognition prediction on a preprocessed image
 * Works with BinhQuocNguyen model
 * @param {tf.LayersModel} model - Loaded TensorFlow.js model
 * @param {tf.Tensor} tensor - Preprocessed image tensor
 * @returns {Promise<Float32Array>} Prediction probabilities for each food class
 */
export async function predictFood(model, tensor) {
  try {
    // Run prediction
    const prediction = model.predict(tensor);
    
    // Get prediction data
    const data = await prediction.data();
    
    // Clean up tensors to free memory
    tensor.dispose();
    prediction.dispose();
    
    return data;
  } catch (error) {
    console.error('Error during food prediction:', error);
    throw new Error('Failed to run food recognition prediction');
  }
}

/**
 * Processes prediction results to identify the most likely food
 * @param {Float32Array} predictionData - Raw prediction probabilities
 * @param {Array<Object>} foodDatabase - Database of food items with nutritional info
 * @returns {Object} Identified food item with highest confidence
 */
export function identifyFood(predictionData, foodDatabase) {
  if (!predictionData || !foodDatabase || predictionData.length === 0) {
    throw new Error('Invalid prediction data or food database');
  }
  
  // Find the food item with highest probability
  let maxIndex = 0;
  let maxValue = predictionData[0];
  
  for (let i = 1; i < predictionData.length; i++) {
    if (predictionData[i] > maxValue) {
      maxValue = predictionData[i];
      maxIndex = i;
    }
  }
  
  // Get the identified food (with fallback to first item)
  const identifiedFood = maxIndex < foodDatabase.length 
    ? foodDatabase[maxIndex] 
    : foodDatabase[0];
  
  return {
    ...identifiedFood,
    confidence: Math.round(maxValue * 100)
  };
}

/**
 * Food database with nutritional information
 * Updated to better match categories in the BinhQuocNguyen food recognition model
 * This would typically be loaded from an external source in a real application
 */
export const FOOD_DATABASE = [
  { name: 'Apple', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, carbonScore: 0.3 },
  { name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, carbonScore: 0.4 },
  { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, carbonScore: 0.2 },
  { name: 'Cheese', calories: 403, protein: 25, carbs: 2, fat: 33, carbonScore: 1.8 },
  { name: 'Chicken', calories: 165, protein: 31, carbs: 0, fat: 3.6, carbonScore: 1.1 },
  { name: 'Egg', calories: 155, protein: 13, carbs: 1.1, fat: 11, carbonScore: 0.6 },
  { name: 'Fish', calories: 208, protein: 20, carbs: 0, fat: 13, carbonScore: 2.4 },
  { name: 'Orange', calories: 47, protein: 0.9, carbs: 12, fat: 0.1, carbonScore: 0.3 },
  { name: 'Rice', calories: 130, protein: 2.4, carbs: 28, fat: 0.3, carbonScore: 0.9 },
  { name: 'Tomato', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, carbonScore: 0.2 },
  // Additional common food categories that food recognition models typically recognize
  { name: 'Bread', calories: 265, protein: 9, carbs: 49, fat: 3.2, carbonScore: 0.5 },
  { name: 'Pasta', calories: 131, protein: 5, carbs: 25, fat: 1.3, carbonScore: 0.7 },
  { name: 'Beef', calories: 250, protein: 26, carbs: 0, fat: 15, carbonScore: 2.7 },
  { name: 'Pork', calories: 242, protein: 25, carbs: 0, fat: 14, carbonScore: 2.2 },
  { name: 'Pizza', calories: 266, protein: 11, carbs: 33, fat: 10, carbonScore: 1.9 }
];

export default {
  loadFoodModel,
  preprocessImage,
  predictFood,
  identifyFood,
  FOOD_DATABASE
};