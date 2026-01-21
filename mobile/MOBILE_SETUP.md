# CRM Mobile App Setup Guide

## Overview
This is a React Native Expo mobile app version of your CRM application. It shares the same backend with your web app.

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (optional, for testing)

## Project Structure
```
mobile/
├── services/
│   └── api.js              # API calls & authentication
├── context/
│   └── AuthContext.js      # Auth state management
├── screens/
│   ├── LoginScreen.js      # Login page
│   ├── DashboardScreen.js  # Dashboard/home
│   ├── CustomersScreen.js  # Customers list
│   └── TasksScreen.js      # Tasks list
├── navigation/
│   └── RootNavigator.js    # App navigation structure
├── AppMain.js              # Main app entry point
├── app.json                # Expo config
└── package.json            # Dependencies
```

## Installation & Setup

### 1. Install Dependencies
```bash
cd mobile
npm install
```

### 2. Important: Update API URL
In `services/api.js`, update the API_BASE_URL based on your environment:

**For Local Development (Android Emulator/Physical Device):**
```javascript
// Use your machine's IP address if on physical device
// Find it with: ipconfig (Windows) or ifconfig (Mac/Linux)
const API_BASE_URL = 'http://10.x.x.x:5000/api'; // Replace with your IP
```

**For Web Browser Testing:**
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### 3. Start the Backend
Make sure your backend is running:
```bash
cd backend
npm install
npm start
```

### 4. Start the Mobile App

**For Web Browser (easiest for testing):**
```bash
npm run web
```

**For Android Emulator:**
```bash
npm run android
```

**For iOS Simulator (macOS only):**
```bash
npm run ios
```

**Using Expo Go App:**
```bash
npm start
# Scan QR code with Expo Go app on your phone
```

## Features Implemented

✅ **Authentication**
- Login screen with email/password
- Token-based JWT authentication
- Persistent login with AsyncStorage
- Auto logout on token expiration

✅ **Dashboard**
- Quick stats (customers, deals, tasks count)
- Welcome message
- Overview information

✅ **Customers Management**
- View all customers
- Pull-to-refresh functionality
- Customer list with email and phone
- FAB (floating action button) for adding new customers

✅ **Tasks Management**
- View all tasks
- Status indicators (completed, in_progress, pending)
- Due date display
- Pull-to-refresh functionality

✅ **Navigation**
- Bottom tab navigation
- Separate stacks for each section
- Smooth transitions between screens

## API Integration

The app connects to the same backend as the web version. All API calls go through `services/api.js` which handles:

- JWT token management
- Request/response interceptors
- Error handling
- Automatic token injection in headers

### Available Services:
- **authService**: login, register, logout, getCurrentUser
- **customerService**: CRUD operations for customers
- **dealService**: CRUD operations for deals
- **taskService**: CRUD operations for tasks

## Customization

### Change App Name
Edit `app.json`:
```json
{
  "expo": {
    "name": "Your CRM App",
    "slug": "your-crm-app",
    ...
  }
}
```

### Change Colors
Update the `#007AFF` (blue) color throughout screens to your brand color.

### Add More Screens
1. Create a new screen file in `screens/`
2. Add navigation in `navigation/RootNavigator.js`
3. Import and use in the App Stack or another Stack Navigator

## Debugging

### Common Issues:

**API Connection Error**
- Make sure backend is running on port 5000
- Check your IP address is correct in `services/api.js`
- Verify firewall isn't blocking connections

**Authentication Failed**
- Check user credentials in backend database
- Verify JWT_SECRET is set in backend .env
- Check token expiration settings

**Dependencies Issues**
```bash
npm install
npm cache clean --force
```

## Next Steps

1. ✅ **Complete CRUD Operations**: Add screens for creating/editing customers, deals, and tasks
2. ✅ **Add More Features**: Filters, search, sorting
3. ✅ **Improve UI**: Add more icons, animations, dark mode
4. ✅ **Add Notifications**: Push notifications for new tasks/deals
5. ✅ **Offline Support**: Sync data when back online
6. ✅ **Build for Production**: Follow Expo's guide for EAS Build

## Build for Production

### Android APK:
```bash
eas build --platform android --local
```

### iOS IPA:
```bash
eas build --platform ios --local
```

(Requires EAS account and setup)

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)
- [Axios Documentation](https://axios-http.com/)

## Support

If you encounter issues:
1. Check the console logs
2. Verify backend is running
3. Check network connectivity
4. Review the API service for correct endpoints

---

Happy coding! 🚀
