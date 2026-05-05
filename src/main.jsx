import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './styles/dashboard.css';
import './styles/dashboard-v2.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
