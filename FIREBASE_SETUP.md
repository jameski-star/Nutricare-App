# Firebase Setup Instructions

## Prerequisites
1. Create a Firebase account at https://firebase.google.com/
2. Create a new Firebase project

## Setup Steps

### 1. Create Firebase Project
1. Go to the Firebase Console (https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter a project name (e.g., "NutriCare")
4. Accept the terms and conditions
5. Click "Create project"

### 2. Register Web App
1. In the Firebase Console, click "Add app" or the web icon (</>)
2. Enter an app nickname (e.g., "NutriCare Web")
3. Click "Register app"
4. Copy the Firebase configuration object (firebaseConfig)

### 3. Enable Authentication
1. In the Firebase Console, click "Authentication" in the left sidebar
2. Click "Get started"
3. Click "Email/Password" and enable it
4. Click "Save"

### 4. Enable Firestore Database
1. In the Firebase Console, click "Firestore Database" in the left sidebar
2. Click "Create database"
3. Select "Start in test mode" (for development)
4. Click "Next"
5. Select a location
6. Click "Enable"

### 5. Update Firebase Configuration
Replace the placeholder configuration in `src/services/firebase.js` with your actual Firebase configuration:

```javascript
// TODO: Replace with your Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 6. Firestore Data Structure

The application expects the following collections in Firestore:

1. **users** - User profile information
   - Document ID: User UID from Firebase Authentication
   - Fields: name, email, location, age, gender, occupation, isFarmer, dietGoal, activityLevel, createdAt

2. **nutritionLogs** - Daily nutrition tracking data
   - Fields: userId, date, calories, protein, carbs, fat, meals (subcollection), createdAt, updatedAt

3. **mealPlans** - Weekly meal plans
   - Fields: userId, weekStartDate, meals (object with days and meal types), createdAt, updatedAt

4. **foodListings** - Community food sharing listings
   - Fields: donorId, donorName, title, type, quantity, expiryTime, location, status, claimedBy, createdAt, updatedAt

5. **educationContent** - Educational articles and resources
   - Fields: title, excerpt, category, content, readTime, date, icon

6. **carbonData** - Carbon footprint information for food items
   - Fields: foodItem, co2_kg, waterFootprint

### 7. Security Rules

For development, you can use these basic security rules in Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow users to read and write their own nutrition logs
    match /nutritionLogs/{logId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    
    // Allow users to read and write their own meal plans
    match /mealPlans/{planId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    
    // Allow users to read all food listings and write their own
    match /foodListings/{listingId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Allow users to read education content
    match /educationContent/{contentId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins can write
    }
    
    // Allow users to read carbon data
    match /carbonData/{carbonId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins can write
    }
  }
}
```

## Running the Application

After setting up Firebase:

1. Update the Firebase configuration in `src/services/firebase.js`
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Visit http://localhost:5173 in your browser

## Troubleshooting

If you encounter issues:

1. Ensure all Firebase dependencies are installed: `npm install firebase`
2. Check that your Firebase configuration is correct
3. Verify that Firestore and Authentication are enabled in the Firebase Console
4. Make sure your security rules allow read/write access for authenticated users