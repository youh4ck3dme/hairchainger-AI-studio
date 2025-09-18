// config/firebaseConfig.ts

// IMPORTANT: Replace these placeholder values with your actual Firebase project configuration.
// You can find this in your Firebase project settings under "General".
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// IMPORTANT: This is your VAPID key from Firebase project settings -> Cloud Messaging -> Web Push certificates.
// It's used to secure push notifications. Generate a new key pair if you don't have one.
export const VAPID_KEY = "YOUR_VAPID_KEY";
