import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import Sidebar from './components/common/Sidebar';
import InsightDrawerDemo from './components/InsightDrawer/InsightDrawerDemo';
import TemplatePreviewDemo from './components/TemplatePreview/TemplatePreviewDemo';
import SchedulePageDemo from './components/SchedulePage/SchedulePageDemo';
import { LinksSettingsDemo } from './components/VenueSettings';

const { Content, Sider } = Layout;

function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider
          width={64}
          style={{
            background: '#0a0a0a',
            borderRight: '1px solid #242424',
          }}
        >
          <Sidebar />
        </Sider>
        <Layout>
          <Content
            style={{
              background: '#0a0a0a',
              padding: 0,
            }}
          >
            <Routes>
              <Route path="/" element={<Navigate to="/demo/insight" replace />} />
              <Route path="/demo/insight" element={<InsightDrawerDemo />} />
              <Route path="/demo/template" element={<TemplatePreviewDemo />} />
              <Route path="/demo/schedule" element={<SchedulePageDemo />} />
              <Route path="/demo/settings/links" element={<LinksSettingsDemo />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
