import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCkfasgxdxeCgu0yw-_BFVAXclApXJdOmA",
  authDomain: "petadoption-43874.firebaseapp.com",
  projectId: "petadoption-43874",
  storageBucket: "petadoption-43874.firebasestorage.app",
  messagingSenderId: "209716360150",
  appId: "1:209716360150:web:cc18bc2af00fdc31b9ea77",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export default app;
