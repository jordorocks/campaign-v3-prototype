import { createGlobalStyle } from 'styled-components';
import { Colors } from './theme';

export const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html, body {
    padding: 0;
    margin: 0;
    height: 100%;
    width: 100%;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
    background-color: ${Colors.black_20};
    color: ${Colors.white_20};
  }

  #root {
    height: 100%;
    width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  p, h1, h2, h3, h4, h5, h6, ul, ol, li {
    margin: 0;
    padding: 0;
  }

  /* Custom scrollbar styles */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: ${Colors.gray_80};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-track {
    background-color: ${Colors.black_20};
  }

  /* Firefox scrollbar */
  * {
    scrollbar-width: thin;
    scrollbar-color: ${Colors.gray_80} ${Colors.black_20};
  }

  /* Ant Design overrides for dark theme */
  .ant-drawer {
    top: 64px;
  }

  .ant-drawer-body {
    padding: 0;
    background-color: ${Colors.black_20};
    border-left: 1px solid ${Colors.gray_80};
    overflow: hidden;
  }

  .ant-modal-title {
    display: none !important;
  }

  .ant-modal-content {
    border-radius: 8px !important;
    background-color: ${Colors.gray_60} !important;
  }

  .ant-modal-close {
    color: ${Colors.white_20} !important;
  }

  .ant-popover .ant-popover-inner {
    border: 1px solid ${Colors.gray_100};
    padding: 0;
    background-color: ${Colors.gray_60};
    box-shadow: 0px 2px 6px 2px rgba(0, 0, 0, 0.15),
      0px 1px 2px 0px rgba(0, 0, 0, 0.3);
  }

  .ant-select-dropdown {
    background-color: ${Colors.gray_60} !important;
    border: 1px solid ${Colors.gray_100} !important;
  }

  .ant-select-item-option {
    color: ${Colors.white_20} !important;
  }

  .ant-select-item-option:hover {
    background-color: ${Colors.gray_230} !important;
  }

  .ant-select-item-option-selected:not(.ant-select-item-option-disabled) {
    color: ${Colors.blue_10} !important;
    background-color: ${Colors.gray_60} !important;
  }

  /* Tag styles */
  .ant-tag {
    border-radius: 4px;
    font-size: 12px;
    padding: 2px 8px;
  }
`;

export default GlobalStyles;
