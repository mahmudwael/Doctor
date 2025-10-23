// Firebase config wrapper (uses same API version as original)
import { initializeApp } from 'firebase/app'
import { getFirestore, serverTimestamp } from 'firebase/firestore'
import { getDatabase, ref, push, onValue, set, remove } from 'firebase/database'

// NOTE: Keep placeholder values; replace via env if needed.
const firebaseConfig = {
  apiKey: 'AIzaSyC...',
  authDomain: 'doctordata-8c0b0.firebaseapp.com',
  projectId: 'doctordata-8c0b0',
  storageBucket: 'doctordata-8c0b0.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abcdef...',
  databaseURL:
    'https://doctordata-8c0b0-default-rtdb.europe-west1.firebasedatabase.app/',
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const rtdb = getDatabase(app)

export { db, serverTimestamp, rtdb, ref, push, onValue, set, remove }
