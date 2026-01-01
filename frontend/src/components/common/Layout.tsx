import { FC, ReactNode } from 'react';
import { Layout as AntLayout, Menu } from 'antd';
import {
  DashboardOutlined,
  MailOutlined,
  TeamOutlined,
  SettingOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { Colors } from '@/styles/theme';

const { Sider, Content, Header } = AntLayout;

interface LayoutProps {
  children: ReactNode;
}

export const Layout: FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/campaigns',
      icon: <MailOutlined />,
      label: 'Campaigns',
    },
    {
      key: '/customers',
      icon: <TeamOutlined />,
      label: 'Customers',
    },
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
  ];

  const bottomMenuItems = [
    {
      key: '/support',
      icon: <QuestionCircleOutlined />,
      label: 'Support',
    },
  ];

  const getSelectedKey = () => {
    const path = location.pathname;
    if (path.startsWith('/campaigns')) return '/campaigns';
    if (path.startsWith('/customers')) return '/customers';
    if (path.startsWith('/settings')) return '/settings';
    return '/';
  };

  return (
    <StyledLayout>
      <StyledSider width={72}>
        <LogoContainer onClick={() => navigate('/')}>
          <NollieLogo>N</NollieLogo>
        </LogoContainer>
        <MenuContainer>
          <StyledMenu
            mode="inline"
            selectedKeys={[getSelectedKey()]}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
          />
        </MenuContainer>
        <BottomMenuContainer>
          <StyledMenu
            mode="inline"
            selectedKeys={[]}
            items={bottomMenuItems}
            onClick={({ key }) => navigate(key)}
          />
        </BottomMenuContainer>
      </StyledSider>
      <AntLayout>
        <StyledHeader>
          <SearchContainer>
            <SearchInput placeholder="Search anything" />
          </SearchContainer>
          <HeaderRight>
            <NotificationIcon>🔔</NotificationIcon>
            <UserAvatar>J</UserAvatar>
          </HeaderRight>
        </StyledHeader>
        <StyledContent>{children}</StyledContent>
      </AntLayout>
    </StyledLayout>
  );
};

const StyledLayout = styled(AntLayout)`
  min-height: 100vh;
  background-color: ${Colors.black_20};
`;

const StyledSider = styled(Sider)`
  background-color: ${Colors.black_20} !important;
  border-right: 1px solid ${Colors.gray_100};
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 100;

  .ant-layout-sider-children {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
`;

const LogoContainer = styled.div`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-bottom: 1px solid ${Colors.gray_100};
`;

const NollieLogo = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, ${Colors.magenta} 0%, #8b00ff 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 20px;
  color: white;
`;

const MenuContainer = styled.div`
  flex: 1;
  padding-top: 16px;
`;

const BottomMenuContainer = styled.div`
  padding-bottom: 16px;
`;

const StyledMenu = styled(Menu)`
  background: transparent !important;
  border: none !important;

  .ant-menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 64px !important;
    margin: 4px 8px !important;
    padding: 0 !important;
    border-radius: 8px;
    color: ${Colors.gray_90} !important;

    .ant-menu-item-icon {
      font-size: 20px !important;
      margin: 0 !important;
    }

    .ant-menu-title-content {
      font-size: 10px;
      margin-top: 4px;
      margin-inline-start: 0 !important;
    }

    &:hover {
      background-color: ${Colors.gray_230} !important;
      color: ${Colors.white_20} !important;
    }

    &.ant-menu-item-selected {
      background-color: ${Colors.gray_230} !important;
      color: ${Colors.magenta} !important;
    }
  }
`;

const StyledHeader = styled(Header)`
  background-color: ${Colors.black_20} !important;
  border-bottom: 1px solid ${Colors.gray_100};
  padding: 0 24px;
  margin-left: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  position: fixed;
  top: 0;
  right: 0;
  left: 72px;
  z-index: 99;
`;

const SearchContainer = styled.div`
  flex: 1;
  max-width: 400px;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 40px;
  background-color: ${Colors.gray_60};
  border: 1px solid ${Colors.gray_100};
  border-radius: 8px;
  padding: 0 16px;
  color: ${Colors.white_20};
  font-size: 14px;

  &::placeholder {
    color: ${Colors.gray_50};
  }

  &:focus {
    outline: none;
    border-color: ${Colors.magenta};
  }
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const NotificationIcon = styled.div`
  cursor: pointer;
  font-size: 18px;
`;

const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  background-color: ${Colors.magenta};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  color: white;
  cursor: pointer;
`;

const StyledContent = styled(Content)`
  margin-left: 72px;
  margin-top: 64px;
  background-color: ${Colors.black_20};
  min-height: calc(100vh - 64px);
`;

export default Layout;
