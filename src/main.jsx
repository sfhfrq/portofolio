import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/**
 * ==============================================================================
 * ENTRY POINT APLIKASI: main.jsx
 * ==============================================================================
 * File pertama yang dieksekusi oleh Vite untuk merender komponen <App /> ke dalam
 * elemen <div id="root"></div> yang berada di index.html.
 * ==============================================================================
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
