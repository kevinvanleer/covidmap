import React from 'react';
import { createRoot } from 'react-dom/client';
import ReactGA from 'react-ga';
import TagManager from 'react-gtm-module';
import './index.css';
import App from './App';
import { start as startTimeService } from './services/time.js';

import { Provider } from 'react-redux';

import configureAppStore from './state/configureAppStore.js';

const store = configureAppStore();

store.dispatch(startTimeService());

if (import.meta.env.PROD) {
  ReactGA.initialize('UA-55310450-2');
  TagManager.initialize({ gtmId: 'GTM-W923ZS3' });
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
