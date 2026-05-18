import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAvs5GQwBv4x2o7claZbWFhvvYbRQV3fO4",
  authDomain: "species-app-7bedd.firebaseapp.com",
  projectId: "species-app-7bedd",
  storageBucket: "species-app-7bedd.firebasestorage.app",
  messagingSenderId: "194535908808",
  appId: "1:194535908808:web:3aa7163fc0bffcf97d8cfd",
  databaseURL:"https://species-app-7bedd-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Realtime Database and get a reference to the service
export const db = getDatabase(app);
export const storage = getStorage(app);