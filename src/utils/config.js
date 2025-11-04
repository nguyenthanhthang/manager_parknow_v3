import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { app } from "./firebase";

// const app = initializeApp(firebaseConfig);
let messaging;

if (typeof window !== "undefined") {
  messaging = getMessaging(app);
}

export const getMessagingToken = async () => {
  let currentToken = "";
  if (!messaging) return "";
  
  // Check if notification permission is granted
  if ("Notification" in window) {
    const permission = Notification.permission;
    if (permission === "denied" || permission === "blocked") {
      console.log("Notification permission is denied or blocked");
      return "";
    }
  }
  
  try {
    currentToken = await getToken(messaging, {
      vapidKey:
        "BDAZlaxdnsEPWTIgTv0VsWYoemnL76zcJZFxD6NiFvOIaJg9D9mEJ7H_OAYeAtA81d9sGlUv3fY0mC-DrJvO9V8",
    });
    if (currentToken) {
      console.log("FCM registration token", currentToken);
      localStorage.setItem("FCMToken", currentToken);
    }
  } catch (error) {
    // Handle specific Firebase messaging errors gracefully
    if (error.code === "messaging/permission-blocked" || 
        error.code === "messaging/permission-default") {
      console.log("Notification permission not granted:", error.code);
    } else {
      console.log("An error occurred while retrieving token:", error);
    }
  }
  return currentToken;
};

export const onMessageListener = (callback) => {
  if (!messaging) {
    console.log("Messaging not initialized");
    return () => {}; // Return no-op cleanup function
  }
  
  try {
    // onMessage returns an unsubscribe function
    const unsubscribe = onMessage(messaging, (payload) => {
      if (callback && typeof callback === "function") {
        callback(payload);
      }
    });
    
    // Return unsubscribe function for cleanup
    return unsubscribe || (() => {});
  } catch (error) {
    console.log("Error setting up message listener:", error);
    return () => {}; // Return no-op cleanup function
  }
};
