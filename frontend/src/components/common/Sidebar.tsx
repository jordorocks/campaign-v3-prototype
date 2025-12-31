import { Link, useLocation } from 'react-router-dom';
import { Tooltip } from 'antd';
import {
  BulbOutlined,
  FileTextOutlined,
  CalendarOutlined,
  SettingOutlined,
} from '@ant-design/icons';

const menuItems = [
  {
    key: '/demo/insight',
    icon: <BulbOutlined style={{ fontSize: 20 }} />,
    label: 'Insight Drawer',
    tooltip: 'Demo: "Create it for me" feature',
  },
  {
    key: '/demo/template',
    icon: <FileTextOutlined style={{ fontSize: 20 }} />,
    label: 'Template Preview',
    tooltip: 'Demo: "Apply my brand" feature',
  },
  {
    key: '/demo/schedule',
    icon: <CalendarOutlined style={{ fontSize: 20 }} />,
    label: 'Schedule Page',
    tooltip: 'Demo: "Remix" feature',
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 20,
        gap: 8,
      }}
    >
      {/* nollie Logo */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 8,
          background: 'linear-gradient(135deg, #ea00cf 0%, #ff6b6b 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
          fontWeight: 700,
          fontSize: 18,
          color: '#fff',
        }}
      >
        N
      </div>

      {/* Navigation */}
      {menuItems.map((item) => {
        const isActive = location.pathname === item.key;
        return (
          <Tooltip key={item.key} title={item.tooltip} placement="right">
            <Link
              to={item.key}
              style={{
                width: 44,
                height: 44,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isActive ? '#ea00cf' : '#666',
                background: isActive ? 'rgba(234, 0, 207, 0.1)' : 'transparent',
                transition: 'all 0.2s',
              }}
            >
              {item.icon}
            </Link>
          </Tooltip>
        );
      })}

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Settings */}
      <Tooltip title="Demo: Link Settings" placement="right">
        <Link
          to="/demo/settings/links"
          style={{
            width: 44,
            height: 44,
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: location.pathname === '/demo/settings/links' ? '#ea00cf' : '#666',
            background: location.pathname === '/demo/settings/links' ? 'rgba(234, 0, 207, 0.1)' : 'transparent',
            transition: 'all 0.2s',
            marginBottom: 8,
          }}
        >
          <SettingOutlined style={{ fontSize: 20 }} />
        </Link>
      </Tooltip>

      {/* Version badge */}
      <div
        style={{
          marginBottom: 20,
          fontSize: 10,
          color: '#666',
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
        }}
      >
        V3 PROTO
      </div>
    </div>
  );
}
