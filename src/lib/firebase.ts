import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyAWf9AFYf5PGbIFl5v-GTXxQ9d9jN_b5ts",
  authDomain: "carbon-d2aef.firebaseapp.com",
  projectId: "carbon-d2aef",
  storageBucket: "carbon-d2aef.firebasestorage.app",
  messagingSenderId: "942875088290",
  appId: "1:942875088290:web:0bc2184cc9df85c64e4efb",
  measurementId: "G-RW30G20WH7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
let analytics = null;

if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Initialize Firestore indexes
const initializeFirestore = async () => {
  try {
    // Create composite index for emissions collection
    const indexConfig = {
      collectionGroup: 'emissions',
      queryScope: 'COLLECTION',
      fields: [
        { fieldPath: 'userId', order: 'ASCENDING' },
        { fieldPath: 'timestamp', order: 'DESCENDING' }
      ]
    };
    
    // Note: In production, indexes should be created through Firebase Console
    // This is just for development purposes
    if (process.env.NODE_ENV === 'development') {
      // Add development-specific initialization if needed
    }
  } catch (error) {
    console.error('Error initializing Firestore:', error);
  }
};

initializeFirestore();

export { db, auth, analytics };