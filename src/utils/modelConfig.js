// Model configuration for BinhQuocNguyen food recognition model
// This file contains settings and information needed for the model integration

// Model paths
export const MODEL_PATHS = {
  // Path to the BinhQuocNguyen model files after conversion
  BINHQUOCNGUYEN: '/models/binhquocnguyen-food/model.json',
  
  // Fallback path for local testing
  LOCAL_TEST: '/models/test-food-model/model.json'
};

// Model input specifications
export const MODEL_INPUT_SPECS = {
  // Input image dimensions (width x height)
  INPUT_SIZE: [224, 224],
  
  // Number of channels (RGB)
  CHANNELS: 3,
  
  // Normalization values
  NORMALIZATION: {
    MEAN: [0.485, 0.456, 0.406],
    STD: [0.229, 0.224, 0.225]
  }
};

// Model output specifications
export const MODEL_OUTPUT_SPECS = {
  // Number of food categories the model can recognize
  NUM_CLASSES: 101,
  
  // Confidence threshold for valid predictions
  CONFIDENCE_THRESHOLD: 0.1
};

// Performance settings
export const PERFORMANCE_SETTINGS = {
  // Enable WebGL backend for better performance
  ENABLE_WEBGL: true,
  
  // Memory management
  DISPOSE_TENSORS: true,
  
  // Cache model for faster subsequent loads
  CACHE_MODEL: true
};

export default {
  MODEL_PATHS,
  MODEL_INPUT_SPECS,
  MODEL_OUTPUT_SPECS,
  PERFORMANCE_SETTINGS
};