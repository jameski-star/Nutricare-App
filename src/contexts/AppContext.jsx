import React, { createContext, useState, useContext, useEffect } from 'react'
import NutriCareAPI from '../services/api'
import { auth } from '../services/firebase'
import { onAuthStateChanged } from 'firebase/auth'

const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [dailyNutrition, setDailyNutrition] = useState(null)
  const [mealPlan, setMealPlan] = useState(null)
  const [foodListings, setFoodListings] = useState([])
  const [educationalContent, setEducationalContent] = useState([])
  
  // Initialize app state and listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch user profile data
          const profile = await NutriCareAPI.getUserProfile(firebaseUser.uid)
          setUser({
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || profile.name || 'User',
            ...profile
          })
        } catch (error) {
          console.error('Error fetching user profile:', error)
          setUser({
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'User'
          })
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })
    
    // Cleanup subscription on unmount
    return () => unsubscribe()
  }, [])
  
  // Login function
  const login = async (email, password) => {
    try {
      const response = await NutriCareAPI.login(email, password)
      if (response.success) {
        setUser(response.user)
        return { success: true }
      } else {
        return { success: false, error: response.error }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Logout function
  const logout = async () => {
    try {
      await NutriCareAPI.logout()
      setUser(null)
      return { success: true }
    } catch (error) {
      console.error('Logout error:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Register function
  const register = async (userData) => {
    try {
      const response = await NutriCareAPI.register(userData)
      if (response.success) {
        setUser(response.user)
        return { success: true }
      } else {
        return { success: false, error: response.error }
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Fetch daily nutrition data
  const fetchDailyNutrition = async (date = new Date()) => {
    if (!user) return null
    
    try {
      const nutritionData = await NutriCareAPI.getDailyNutrition(user.id, date)
      setDailyNutrition(nutritionData)
      return nutritionData
    } catch (error) {
      console.error('Error fetching nutrition data:', error)
      return null
    }
  }
  
  // Save nutrition data
  const saveNutritionLog = async (nutritionData) => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    try {
      const response = await NutriCareAPI.saveNutritionLog(user.id, nutritionData)
      if (response.success) {
        // Refresh the nutrition data
        await fetchDailyNutrition(nutritionData.date)
      }
      return response
    } catch (error) {
      console.error('Error saving nutrition log:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Fetch weekly meal plan
  const fetchWeeklyMealPlan = async (weekStartDate) => {
    if (!user) return null
    
    try {
      const plan = await NutriCareAPI.getWeeklyMealPlan(user.id, weekStartDate)
      setMealPlan(plan)
      return plan
    } catch (error) {
      console.error('Error fetching meal plan:', error)
      return null
    }
  }
  
  // Save meal plan
  const saveMealPlan = async (mealPlanData) => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    try {
      const response = await NutriCareAPI.saveMealPlan(user.id, mealPlanData)
      if (response.success) {
        // Refresh the meal plan
        await fetchWeeklyMealPlan(mealPlanData.weekStartDate)
      }
      return response
    } catch (error) {
      console.error('Error saving meal plan:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Fetch food listings for sharing map
  const fetchFoodListings = async (filters = {}) => {
    try {
      const listings = await NutriCareAPI.getFoodListings(filters)
      setFoodListings(listings)
      return listings
    } catch (error) {
      console.error('Error fetching food listings:', error)
      return []
    }
  }
  
  // Add food listing
  const addFoodListing = async (listingData) => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    try {
      const response = await NutriCareAPI.addFoodListing({
        ...listingData,
        donorId: user.id,
        donorName: user.name
      })
      return response
    } catch (error) {
      console.error('Error adding food listing:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Claim food listing
  const claimFoodListing = async (listingId) => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    try {
      const response = await NutriCareAPI.claimFoodListing(listingId, user.id)
      if (response.success) {
        // Refresh the food listings
        await fetchFoodListings()
      }
      return response
    } catch (error) {
      console.error('Error claiming food listing:', error)
      return { success: false, error: error.message }
    }
  }
  
  // Fetch educational content
  const fetchEducationalContent = async (category = 'all') => {
    try {
      const content = await NutriCareAPI.getEducationalContent(category)
      setEducationalContent(content)
      return content
    } catch (error) {
      console.error('Error fetching educational content:', error)
      return []
    }
  }
  
  // Update user profile
  const updateUserProfile = async (profileData) => {
    if (!user) return { success: false, error: 'User not authenticated' }
    
    try {
      const response = await NutriCareAPI.updateUserProfile(user.id, profileData)
      if (response.success) {
        setUser({
          ...user,
          ...response.user
        })
      }
      return response
    } catch (error) {
      console.error('Error updating user profile:', error)
      return { success: false, error: error.message }
    }
  }
  
  const value = {
    user,
    loading,
    dailyNutrition,
    mealPlan,
    foodListings,
    educationalContent,
    login,
    logout,
    register,
    fetchDailyNutrition,
    saveNutritionLog,
    fetchWeeklyMealPlan,
    saveMealPlan,
    fetchFoodListings,
    addFoodListing,
    claimFoodListing,
    fetchEducationalContent,
    updateUserProfile
  }
  
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export default AppContext