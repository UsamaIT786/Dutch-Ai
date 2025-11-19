# TODO for Developers: Firebase Frontend Setup

This document provides the necessary Firebase commands to prepare this frontend project for use with Firebase services.

### 1. Install Firebase Tools

If you don't have the Firebase CLI installed globally, you can install it using npm:

```bash
npm install -g firebase-tools
```

### 2. Install Firebase Package

The core Firebase SDK is required for interacting with Firebase services from the frontend.

```bash
npm install firebase
```
*(Note: This should already be included in the project's `package.json`.)*

### 3. Initialize Firebase in Your Project

Run this command from the root of your project directory. It will guide you through connecting your project to a Firebase project on the Firebase console.

```bash
firebase init
```

Follow the prompts. You will typically need to configure:
- **Hosting**: To deploy the Next.js app.
- **Firestore**: If you plan to use the database.
- **Auth**: For user authentication.

### 4. Add Firebase Configuration

Create a file at `/src/lib/firebase.ts` (or similar) and add your Firebase project configuration. You can get this from your Firebase project settings on the console.

**File: `/src/lib/firebase.ts`**
```typescript
// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef1234567890",
  measurementId: "G-XXXXXXXXXX"
};

// Initialize Firebase
let firebase_app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export default firebase_app;
```

**IMPORTANT**: Replace the placeholder `firebaseConfig` values with the actual configuration from your Firebase project. **DO NOT** commit your actual API keys to a public repository. Use environment variables for sensitive information.
