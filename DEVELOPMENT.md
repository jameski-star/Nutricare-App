# NutriCare Development Setup Guide

## Prerequisites

1. Node.js (v14 or higher)
2. npm (comes with Node.js)

## Installation

1. Open PowerShell as Administrator
2. Run the following command to bypass execution policy:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope CurrentUser
   ```
3. Navigate to the project directory:
   ```powershell
   cd C:\Users\JAY\Desktop\PROJECT
   ```
4. Install dependencies:
   ```powershell
   npm install
   ```

## Running the Development Server

After installing dependencies, start the development server:
```powershell
npm run dev
```

The application will be available at http://localhost:5173

## Building for Production

To create a production build:
```powershell
npm run build
```

## Project Structure

```
nutricare/
├── public/              # Static assets
├── src/                 # Source code
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── contexts/        # React contexts
│   ├── services/        # API services
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # Project documentation
```

## Features Implemented

1. **User Authentication**
   - Login and Registration pages
   - User context management

2. **Nutrition Tracking**
   - Daily nutrition dashboard
   - Meal logging interface

3. **Meal Planning**
   - Weekly meal plans
   - Dietary preference settings

4. **Food Scanner**
   - Image upload interface
   - Mock AI food recognition

5. **Community Food Sharing**
   - Interactive map interface
   - Food listing and filtering

6. **Education Hub**
   - Categorized learning content
   - Search functionality

7. **Profile Management**
   - User profile editing
   - Health goals configuration

8. **Progressive Web App (PWA)**
   - Offline capability
   - Installable on devices

## Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **Styled Components** - CSS-in-JS styling
- **React Router** - Client-side routing
- **Context API** - State management
- **TensorFlow.js** - AI/ML capabilities (mocked)
- **Service Workers** - PWA functionality

## Development Guidelines

1. All new components should be created in the `src/components/` directory
2. Pages should be created in the `src/pages/` directory
3. Reusable utility functions should go in `src/utils/`
4. API service calls should be in `src/services/`
5. Global state management should use the AppContext in `src/contexts/`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## Support

For any issues or questions, please contact the development team.