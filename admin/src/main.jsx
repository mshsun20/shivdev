import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import App from './App.jsx';
import { setupInterceptors } from './configs/axiosInstance.js';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import './index.css';
import store, { persistor } from './redux/store';

setupInterceptors(store);

const appEnvironment = import.meta.env.VITE_APP_ENV || 'development';
const pageTitles = {
  production: 'Shivdev (Admin Portal)',
  quality: 'Shivdev (Admin Portal) - QAS',
  development: 'Shivdev (Admin Portal) - DEV',
};

document.title = pageTitles[appEnvironment] || pageTitles.development;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </StrictMode>,
);
