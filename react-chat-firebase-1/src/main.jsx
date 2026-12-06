import React from 'react';
import ReactDOM from 'react-dom/client';

import { BrowserRouter } from 'react-router'

import App from './components/App.jsx';

//import CSS
import 'bootstrap/dist/css/bootstrap.css';
import './index.css';


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDy8W8DCqDQecmraLPkpOvnCnruzOAPXEE",
  authDomain: "react-chat-au26b.firebaseapp.com",
  databaseURL: "https://react-chat-au26b-default-rtdb.firebaseio.com",
  projectId: "react-chat-au26b",
  storageBucket: "react-chat-au26b.firebasestorage.app",
  messagingSenderId: "545436041158",
  appId: "1:545436041158:web:1df532e0a9016291b9fcc7"
};

// Initialize Firebase
initializeApp(firebaseConfig);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);