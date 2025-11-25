import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import styled from 'styled-components'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import NutritionTracker from './pages/NutritionTracker'
import MealPlanner from './pages/MealPlanner'
import FoodScanner from './pages/FoodScanner'
import FoodSharingMap from './pages/FoodSharingMap'
import EducationHub from './pages/EducationHub'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import { useAppContext } from './contexts/AppContext'
import RegistrationGate from './components/RegistrationGate'
import ProtectedRoute from './components/ProtectedRoute'

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

function App() {
  return (
    <Router>
      <AppContainer>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/tracker" element={<ProtectedRoute><NutritionTracker /></ProtectedRoute>} />
          <Route path="/meal-planner" element={<ProtectedRoute><MealPlanner /></ProtectedRoute>} />
          <Route path="/scanner" element={<ProtectedRoute><FoodScanner /></ProtectedRoute>} />
          <Route path="/map" element={<ProtectedRoute><FoodSharingMap /></ProtectedRoute>} />
          <Route path="/education" element={<ProtectedRoute><EducationHub /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </AppContainer>
    </Router>
  )
}

export default App