# PawMatch - Feature Expansion Prompt

## Project Context
I'm building **PawMatch**, a React Native + Expo Router app with Firebase authentication.

**Stack:**
- Frontend: React Native 0.81.5 + Expo 54
- Routing: Expo Router (file-based routing with layouts)
- Auth: Firebase Authentication
- State: React Context API
- Language: TypeScript
- Styling: React Native StyleSheet

## Current Architecture

### 1. Routing Structure
- `(auth)` group: Login & Signup screens
- `(tabs)` group: Main app screens
- Root layout handles auth state & redirects

### 2. Authentication
- Firebase-based auth with context provider
- Async state management with loading states
- Protected routes (redirect to login if not authenticated)

### 3. Current Dependencies
```json
{
  "expo": "~54.0.34",
  "expo-router": "~6.0.23",
  "firebase": "^12.14.0",
  "react-native": "0.81.5",
  "typescript": "~5.9.2",
  "@react-native-async-storage/async-storage": "2.2.0",
  "react-native-reanimated": "~4.1.1"
}
```

### 4. Project Files Structure
- `app/_layout.tsx` - Root layout with auth routing
- `app/(tabs)/_layout.tsx` - Tab navigation
- `app/(tabs)/index.tsx` - Home screen
- `context/AuthContext.tsx` - Auth state management
- `constants/Colors.ts` - Theme/colors
- `config/firebaseConfig.js` - Firebase setup

## What I Need Help With

**[REPLACE THIS WITH YOUR FEATURE REQUEST]**

Examples:
- Add user profile management & Firestore database
- Create pet listing/matching feature
- Add image upload functionality
- Build messaging/chat system
- Add notifications
- Create user preferences/settings

---

## How to Use This Prompt

1. Replace `[REPLACE THIS WITH YOUR FEATURE REQUEST]` with your actual feature
2. Attach the ZIP file containing the project files
3. Send to ChatGPT

**ChatGPT will provide:**
- Code structure recommendations
- New components/screens to create
- Database schema (if needed)
- Dependency suggestions
- Implementation steps
