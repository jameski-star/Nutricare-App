# How to Run the NutriCare Application

## Prerequisites

Before running the application, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (comes with Node.js)
- Python (for local server testing)

## Method 1: Using npm (Recommended)

### Step 1: Install Dependencies

1. Open PowerShell as Administrator
2. Run the following command to bypass execution policy:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope CurrentUser
   ```
3. Navigate to the project directory:
   ```powershell
   cd C:\Users\JAY\Desktop\PROJECT
   ```
4. Install all required dependencies:
   ```powershell
   npm install
   ```

### Step 2: Start the Development Server

After installing dependencies, start the development server:
```powershell
npm run dev
```

The application will be available at http://localhost:5173

### Step 3: Build for Production (Optional)

To create a production build:
```powershell
npm run build
```

The built files will be in the `dist` folder.

## Method 2: Using the Batch File

We've provided a batch file to simplify the process:

1. Navigate to the project directory:
   ```powershell
   cd C:\Users\JAY\Desktop\PROJECT
   ```
2. Run the batch file:
   ```powershell
   .\start.bat
   ```

This will automatically install dependencies and start the development server.

## Method 3: Using Python for Static Serving

If you want to serve the static files without running the development server:

1. Build the project first:
   ```powershell
   npm run build
   ```
2. Serve the files using Python:
   ```powershell
   python -m http.server 3000
   ```

The application will be available at http://localhost:3000

## Troubleshooting

### Common Issues

1. **Permission Errors**: If you encounter permission errors, make sure to run PowerShell as Administrator and set the execution policy as shown above.

2. **Port Conflicts**: If port 5173 is already in use, Vite will automatically use the next available port.

3. **Missing Dependencies**: If you see module not found errors, make sure you've run `npm install` successfully.

### Resetting the Project

If you need to reset the project:

1. Delete the `node_modules` folder:
   ```powershell
   rm -r node_modules
   ```
2. Delete the `package-lock.json` file:
   ```powershell
   rm package-lock.json
   ```
3. Reinstall dependencies:
   ```powershell
   npm install
   ```

## Application Features

Once running, you can access all the implemented features:

- **Home Page**: Overview of the platform and its features
- **Authentication**: Login and registration pages
- **Dashboard**: Personalized health metrics and quick actions
- **Nutrition Tracker**: Daily nutrition logging and visualization
- **Meal Planner**: Weekly meal planning with dietary customization
- **Food Scanner**: AI-powered food recognition interface
- **Food Sharing Map**: Community-driven food donation platform
- **Education Hub**: Learning center with categorized content
- **User Profile**: Complete profile management system

## Development Notes

- All source code is in the `src` directory
- Static assets are in the `public` directory
- The main entry point is `src/main.jsx`
- Routing is handled by React Router in `src/App.jsx`
- Global state management is implemented with React Context API in `src/contexts/AppContext.jsx`

## Support

For any issues or questions about running the application, please refer to:
- `README.md` for project overview
- `DEVELOPMENT.md` for detailed development guidelines
- `PROJECT_SUMMARY.md` for implementation details

The application is designed to be self-contained and should run without additional configuration.