import React from 'react';
import { Provider } from 'react-redux';

import configureAppStore from '../src/state/configureAppStore';

const store = configureAppStore();

export default {
  decorators: [
    (Story) => (
      <Provider store={store}>
        <Story />
      </Provider>
    ),
  ],
};
