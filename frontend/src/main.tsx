import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ConfigProvider, theme } from 'antd';
import { store } from './store';
import App from './App';
import './styles/global.css';

// nollie dark theme configuration
const nollieTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#ea00cf', // nollie magenta
    colorBgContainer: '#1a1a1a',
    colorBgElevated: '#242424',
    colorBgLayout: '#0a0a0a',
    colorText: '#ffffff',
    colorTextSecondary: '#a0a0a0',
    colorBorder: '#333333',
    borderRadius: 8,
    fontFamily: 'Inter, system-ui, sans-serif',
  },
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ConfigProvider theme={nollieTheme}>
        <App />
      </ConfigProvider>
    </Provider>
  </React.StrictMode>
);
