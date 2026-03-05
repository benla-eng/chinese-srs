import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { SRSProvider } from './context/SRSContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <SRSProvider>
        <App />
      </SRSProvider>
    </AuthProvider>
  </React.StrictMode>,
);
