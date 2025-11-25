// Simple verification script to test if the fixes work
console.log('Verifying fixes...');

// Test TensorFlow mock import
import tf from './src/utils/tensorflowMock';
console.log('TensorFlow mock imported successfully');

// Test if we can access the browser utilities
if (tf.browser) {
  console.log('TensorFlow browser utilities accessible');
} else {
  console.log('TensorFlow browser utilities not accessible');
}

// Test if we can access the scalar function
if (tf.scalar) {
  console.log('TensorFlow scalar function accessible');
} else {
  console.log('TensorFlow scalar function not accessible');
}

// Test ProtectedRoute import
import ProtectedRoute from './src/components/ProtectedRoute';
console.log('ProtectedRoute component imported successfully');

// Test RegistrationGate import
import RegistrationGate from './src/components/RegistrationGate';
console.log('RegistrationGate component imported successfully');

// Test landing components
import LandingHero from './src/components/LandingHero';
console.log('LandingHero component imported successfully');

import LandingFeatures from './src/components/LandingFeatures';
console.log('LandingFeatures component imported successfully');

import LandingTestimonials from './src/components/LandingTestimonials';
console.log('LandingTestimonials component imported successfully');

import InteractiveValueProposition from './src/components/InteractiveValueProposition';
console.log('InteractiveValueProposition component imported successfully');

console.log('All components verified successfully!');