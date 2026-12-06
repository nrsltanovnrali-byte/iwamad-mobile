import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyDlKu0O4YbnFYKXoARXNkNoLoDiDdk9aNY',
  authDomain: 'iwamad-chat-a156e.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-a156e-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-a156e',
  storageBucket: 'iwamad-chat-a156e.firebasestorage.app',
  messagingSenderId: '1052467471697',
  appId: '1:1052467471697:web:f7e8e3f904ee26193c1f70',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });