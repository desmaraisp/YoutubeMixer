import { browserSessionPersistence, connectAuthEmulator, getAuth, setPersistence } from "@firebase/auth";
import { initializeApp } from "@firebase/app";

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
setPersistence(auth, browserSessionPersistence);

if (import.meta.env.DEV) {
	connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
}

export { auth };