# NutriCare - Smart Nutrition Assistant

NutriCare is a comprehensive web platform that addresses nutritional health and food security challenges through AI-powered features including nutrition tracking, meal planning, food scanning, and community food sharing.

## Features

- **AI Food Scanner**: Upload photos of meals for instant nutritional analysis and environmental impact data
- **Personalized Meal Planning**: Customizable weekly meal plans based on dietary preferences and health goals
- **Nutrition Tracking**: Daily nutrition overview with calorie, protein, carb, and fat tracking
- **Community Food Sharing Map**: Interactive map for food donations and surplus sharing
- **Educational Resources**: Learning center with categorized nutrition and sustainability content
- **Progressive Web App (PWA)**: Installable on devices with offline functionality

## Tech Stack

- **Frontend**: React with Vite, Styled Components
- **Routing**: React Router v6
- **State Management**: React Context API
- **AI/ML**: TensorFlow.js for food recognition
- **Backend**: Firebase (Authentication, Firestore)
- **PWA**: Service Workers, Web App Manifest

## Deployment

### GitHub Repository Setup

1. Initialize git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub and push:
   ```bash
   git remote add origin https://github.com/yourusername/nutricare.git
   git branch -M main
   git push -u origin main
   ```

### Vercel Deployment

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy to Vercel:
   ```bash
   vercel --prod
   ```

   Or use the Vercel GitHub integration for automatic deployments on push.

### Environment Variables

Set the following environment variables in Vercel:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Development

### Prerequisites

- Node.js v14 or higher
- npm or yarn

### Installation

```bash
npm install
```

### Running Development Server

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

## Model Integration

The AI Food Scanner uses the BinhQuocNguyen food recognition model from Hugging Face. To use the model:

1. Download the model from [Hugging Face](https://huggingface.co/BinhQuocNguyen/food-recognition-model)
2. Convert it to TensorFlow.js format using `tensorflowjs_converter`
3. Place the converted files in `public/models/binhquocnguyen-food/`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.# Nutricare-App
