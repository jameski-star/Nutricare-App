// Utility for loading and using the BinhQuocNguyen food recognition model
import tf from './tensorflowMock';

/**
 * Loads the BinhQuocNguyen food recognition model
 * @param {string} modelPath - Path to the model files (default: HuggingFace converted model)
 * @returns {Promise<tf.LayersModel>} Loaded TensorFlow.js model
 */
export async function loadBinhQuocNguyenModel(modelPath = '/models/binhquocnguyen-food/model.json') {
  try {
    console.log('Loading BinhQuocNguyen food recognition model...');
    
    // Load the model
    const model = await tf.loadLayersModel(modelPath);
    
    console.log('BinhQuocNguyen food recognition model loaded successfully');
    return model;
  } catch (error) {
    console.error('Error loading BinhQuocNguyen model:', error);
    throw new Error(`Failed to load BinhQuocNguyen food recognition model: ${error.message}`);
  }
}

/**
 * Preprocesses an image for the BinhQuocNguyen model
 * @param {HTMLImageElement|HTMLCanvasElement} imageElement - The image element to process
 * @returns {tf.Tensor} Preprocessed tensor ready for model input
 */
export function preprocessImageForBinhQuocNguyen(imageElement) {
  // Convert image to tensor and preprocess for the model
  const tensor = tf.browser.fromPixels(imageElement)
    .resizeNearestNeighbor([224, 224]) // Resize to model input size
    .toFloat()
    .div(tf.scalar(255.0)) // Normalize pixel values to [0, 1]
    .expandDims(); // Add batch dimension
  
  return tensor;
}

/**
 * Runs prediction using the BinhQuocNguyen model
 * @param {tf.LayersModel} model - Loaded BinhQuocNguyen model
 * @param {tf.Tensor} tensor - Preprocessed image tensor
 * @returns {Promise<Float32Array>} Prediction probabilities
 */
export async function predictWithBinhQuocNguyen(model, tensor) {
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
    console.error('Error during prediction:', error);
    throw new Error(`Failed to run food recognition prediction: ${error.message}`);
  }
}

export default {
  loadBinhQuocNguyenModel,
  preprocessImageForBinhQuocNguyen,
  predictWithBinhQuocNguyen
};