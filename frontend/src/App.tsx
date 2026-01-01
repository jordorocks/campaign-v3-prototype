import { FC } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { GlobalStyles } from '@/styles/global';
import { antdTheme } from '@/styles/theme';
import { Layout } from '@/components/common/Layout';
import { CreateCampaignPage } from '@/components/SchedulePage/CreateCampaignPage';

// Dashboard placeholder
const Dashboard: FC = () => (
  <div style={{ padding: 24 }}>
    <h1>Dashboard</h1>
    <p>Welcome to nollie Campaign V3 Prototype</p>
  </div>
);

// Campaigns list placeholder
const CampaignsList: FC = () => (
  <div style={{ padding: 24 }}>
    <h1>Campaigns</h1>
    <p>Your campaigns will appear here.</p>
  </div>
);

// Settings placeholder
const Settings: FC = () => (
  <div style={{ padding: 24 }}>
    <h1>Settings</h1>
    <p>Settings page coming soon.</p>
  </div>
);

const App: FC = () => {
  return (
    <ConfigProvider theme={antdTheme}>
      <GlobalStyles />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/campaigns" element={<CampaignsList />} />
            <Route path="/campaigns/create" element={<CreateCampaignPage />} />
            <Route path="/campaigns/create/:campaignId" element={<CreateCampaignPage />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
