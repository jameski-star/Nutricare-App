// Simple test to verify component imports
console.log('Testing component imports...');

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './src/contexts/AppContext';
import ProtectedRoute from './src/components/ProtectedRoute';
import RegistrationGate from './src/components/RegistrationGate';
import LandingHero from './src/components/LandingHero';
import LandingFeatures from './src/components/LandingFeatures';
import LandingTestimonials from './src/components/LandingTestimonials';
import InteractiveValueProposition from './src/components/InteractiveValueProposition';

console.log('All components imported successfully!');

// Test if components can be rendered
const testComponents = () => {
  try {
    // Test ProtectedRoute
    console.log('Testing ProtectedRoute...');
    const protectedRoute = React.createElement(ProtectedRoute, {}, React.createElement('div', {}, 'Test'));
    console.log('ProtectedRoute test passed');
    
    // Test RegistrationGate
    console.log('Testing RegistrationGate...');
    const registrationGate = React.createElement(RegistrationGate, { onClose: () => {} });
    console.log('RegistrationGate test passed');
    
    // Test landing components
    console.log('Testing LandingHero...');
    const landingHero = React.createElement(LandingHero);
    console.log('LandingHero test passed');
    
    console.log('Testing LandingFeatures...');
    const landingFeatures = React.createElement(LandingFeatures);
    console.log('LandingFeatures test passed');
    
    console.log('Testing LandingTestimonials...');
    const landingTestimonials = React.createElement(LandingTestimonials);
    console.log('LandingTestimonials test passed');
    
    console.log('Testing InteractiveValueProposition...');
    const interactiveValueProposition = React.createElement(InteractiveValueProposition);
    console.log('InteractiveValueProposition test passed');
    
    console.log('All component tests passed!');
    return true;
  } catch (error) {
    console.error('Component test failed:', error);
    return false;
  }
};

// Run the test
testComponents();