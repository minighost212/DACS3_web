import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Cấu hình Firebase của bạn
const firebaseConfig = {
  apiKey: "AIzaSyDyV9otQf3dYlRKETF0DchvwmjszkuW6Yk",
  authDomain: "dacs3-f7847.firebaseapp.com",
  projectId: "dacs3-f7847",
  storageBucket: "dacs3-f7847.firebasestorage.app",
  messagingSenderId: "506602411341",
  appId: "1:506602411341:web:89ae91794bb9676a969304",
  measurementId: "G-BQ7P73CDCX"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, analytics, db, auth, storage };
