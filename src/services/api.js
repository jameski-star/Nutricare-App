import { auth, db } from './firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile 
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  addDoc, 
  updateDoc 
} from 'firebase/firestore';

class NutriCareAPI {
  // Authentication
  static async login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Get user profile data
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      let userProfile = {};
      
      if (userDoc.exists()) {
        userProfile = userDoc.data();
      }
      
      return {
        success: true,
        user: {
          id: user.uid,
          email: user.email,
          name: user.displayName || userProfile.name || 'User',
          ...userProfile
        }
      };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  static async register(userData) {
    try {
      const { email, password, name, ...profileData } = userData;
      
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update user profile with display name
      await updateProfile(user, { displayName: name });
      
      // Create user document in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        name,
        email,
        createdAt: new Date(),
        ...profileData
      });
      
      return {
        success: true,
        user: {
          id: user.uid,
          email: user.email,
          name,
          ...profileData
        }
      };
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  static async logout() {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  // User Profile
  static async getUserProfile(userId) {
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      
      if (userDoc.exists()) {
        return {
          id: userId,
          ...userDoc.data()
        };
      } else {
        throw new Error('User profile not found');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw error;
    }
  }
  
  static async updateUserProfile(userId, profileData) {
    try {
      const userDocRef = doc(db, 'users', userId);
      await updateDoc(userDocRef, profileData);
      
      return {
        success: true,
        user: {
          id: userId,
          ...profileData
        }
      };
    } catch (error) {
      console.error('Error updating user profile:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  // Nutrition Tracking
  static async getDailyNutrition(userId, date) {
    try {
      const dateString = date.toISOString().split('T')[0];
      const nutritionQuery = query(
        collection(db, 'nutritionLogs'),
        where('userId', '==', userId),
        where('date', '==', dateString)
      );
      
      const querySnapshot = await getDocs(nutritionQuery);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data()
        };
      } else {
        // Return empty nutrition data for the day
        return {
          userId,
          date: dateString,
          calories: 0,
          protein: 0,
          carbs: 0,
          fat: 0,
          meals: {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: []
          }
        };
      }
    } catch (error) {
      console.error('Error fetching nutrition data:', error);
      throw error;
    }
  }
  
  static async saveNutritionLog(userId, nutritionData) {
    try {
      const dateString = nutritionData.date.toISOString().split('T')[0];
      
      // Check if a log already exists for this date
      const nutritionQuery = query(
        collection(db, 'nutritionLogs'),
        where('userId', '==', userId),
        where('date', '==', dateString)
      );
      
      const querySnapshot = await getDocs(nutritionQuery);
      
      if (!querySnapshot.empty) {
        // Update existing log
        const docRef = querySnapshot.docs[0].ref;
        await updateDoc(docRef, {
          ...nutritionData,
          updatedAt: new Date()
        });
        
        return {
          success: true,
          id: docRef.id
        };
      } else {
        // Create new log
        const docRef = await addDoc(collection(db, 'nutritionLogs'), {
          userId,
          ...nutritionData,
          date: dateString,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        
        return {
          success: true,
          id: docRef.id
        };
      }
    } catch (error) {
      console.error('Error saving nutrition log:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  // Meal Planning
  static async getWeeklyMealPlan(userId, weekStartDate) {
    try {
      const weekStartString = weekStartDate.toISOString().split('T')[0];
      const mealPlanQuery = query(
        collection(db, 'mealPlans'),
        where('userId', '==', userId),
        where('weekStartDate', '==', weekStartString)
      );
      
      const querySnapshot = await getDocs(mealPlanQuery);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data()
        };
      } else {
        // Return empty meal plan for the week
        return {
          userId,
          weekStartDate: weekStartString,
          meals: {
            Monday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            },
            Tuesday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            },
            Wednesday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            },
            Thursday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            },
            Friday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            },
            Saturday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            },
            Sunday: {
              breakfast: '',
              lunch: '',
              dinner: '',
              snack: ''
            }
          }
        };
      }
    } catch (error) {
      console.error('Error fetching meal plan:', error);
      throw error;
    }
  }
  
  static async saveMealPlan(userId, mealPlanData) {
    try {
      const weekStartString = mealPlanData.weekStartDate.toISOString().split('T')[0];
      
      // Check if a meal plan already exists for this week
      const mealPlanQuery = query(
        collection(db, 'mealPlans'),
        where('userId', '==', userId),
        where('weekStartDate', '==', weekStartString)
      );
      
      const querySnapshot = await getDocs(mealPlanQuery);
      
      if (!querySnapshot.empty) {
        // Update existing meal plan
        const docRef = querySnapshot.docs[0].ref;
        await updateDoc(docRef, {
          ...mealPlanData,
          updatedAt: new Date()
        });
        
        return {
          success: true,
          id: docRef.id
        };
      } else {
        // Create new meal plan
        const docRef = await addDoc(collection(db, 'mealPlans'), {
          userId,
          ...mealPlanData,
          weekStartDate: weekStartString,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        
        return {
          success: true,
          id: docRef.id
        };
      }
    } catch (error) {
      console.error('Error saving meal plan:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  // Food Sharing Map
  static async getFoodListings(filters = {}) {
    try {
      let foodListingsQuery = collection(db, 'foodListings');
      
      // Apply filters if provided
      if (filters.status && filters.status !== 'all') {
        foodListingsQuery = query(
          foodListingsQuery,
          where('status', '==', filters.status)
        );
      }
      
      if (filters.type && filters.type !== 'all') {
        foodListingsQuery = query(
          foodListingsQuery,
          where('type', '==', filters.type)
        );
      }
      
      const querySnapshot = await getDocs(foodListingsQuery);
      const listings = [];
      
      querySnapshot.forEach((doc) => {
        listings.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return listings;
    } catch (error) {
      console.error('Error fetching food listings:', error);
      return [];
    }
  }
  
  static async addFoodListing(listingData) {
    try {
      const docRef = await addDoc(collection(db, 'foodListings'), {
        ...listingData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      return {
        success: true,
        id: docRef.id
      };
    } catch (error) {
      console.error('Error adding food listing:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  static async claimFoodListing(listingId, userId) {
    try {
      const listingRef = doc(db, 'foodListings', listingId);
      await updateDoc(listingRef, {
        status: 'claimed',
        claimedBy: userId,
        updatedAt: new Date()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error claiming food listing:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }
  
  // Education Hub
  static async getEducationalContent(category = 'all') {
    try {
      let educationQuery = collection(db, 'educationContent');
      
      if (category && category !== 'all') {
        educationQuery = query(
          educationQuery,
          where('category', '==', category)
        );
      }
      
      const querySnapshot = await getDocs(educationQuery);
      const content = [];
      
      querySnapshot.forEach((doc) => {
        content.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return content;
    } catch (error) {
      console.error('Error fetching educational content:', error);
      return [];
    }
  }
  
  // Carbon Tracking
  static async getCarbonFootprint(foodItem) {
    try {
      const carbonQuery = query(
        collection(db, 'carbonData'),
        where('foodItem', '==', foodItem)
      );
      
      const querySnapshot = await getDocs(carbonQuery);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data()
        };
      } else {
        // Return default carbon footprint if not found
        return {
          foodItem,
          co2_kg: 1.0,
          waterFootprint: 100
        };
      }
    } catch (error) {
      console.error('Error fetching carbon footprint:', error);
      return {
        foodItem,
        co2_kg: 1.0,
        waterFootprint: 100
      };
    }
  }
}

export default NutriCareAPI;