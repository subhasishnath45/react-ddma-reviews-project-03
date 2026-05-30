/**
 * Application entry point.
 * Mounts the React app into the DOM element with id="root" (see public/index.html).
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Create a React 18 root and render the main App component inside StrictMode.
// StrictMode helps catch common development issues (e.g. unsafe lifecycles).
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
