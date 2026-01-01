// nollie theme - extracted from nollie-app
export const Colors = {
  // Black
  black_10: '#000',
  black_20: '#262b32',
  black_30: '#030303',
  black_40: 'rgba(0, 0, 0, 0.45)',
  black_50: '#1A1A1AE6',
  black_60: '#111827',

  // Gray
  gray_10: '#b2b8c1',
  gray_20: '#d9d9d9',
  gray_30: '#f5f5f5',
  gray_40: '#586575',
  gray_50: '#7C8797',
  gray_60: '#2e343d',
  gray_70: '#5e6269',
  gray_80: '#48525E',
  gray_90: '#939ca9',
  gray_100: '#383f49',
  gray_110: '#c0c2c5',
  gray_130: '#52565b',
  gray_140: '#1A1A1A80',
  gray_150: '#f7f7f7',
  gray_160: '#1A1A1A1A',
  gray_170: '#edeeee0d',
  gray_180: '#edeeee1a',
  gray_190: '#657385',
  gray_200: '#3b1010ff',
  gray_210: 'rgba(255, 255, 255, 0.10)',
  gray_220: '#383f4980',
  gray_230: '#383d45',

  // White
  white_10: '#fff',
  white_20: '#edeeee',
  white_30: '#D1D4D9',
  white_40: '#FFFFFF99',
  white_50: '#FFFFFF80',
  white_60: '#FFFFFF1A',

  // Red
  red_10: '#ff4d4f',
  red_20: '#ff7678',
  red_30: '#902628',
  red_40: '#f70202',

  // Blue
  blue_10: '#449fed',
  blue_20: '#1b5fb7',
  blue_30: '#278fea',
  blue_40: '#265d8e',
  blue_50: '#2481DC',
  blue_60: '#134198',
  blue_70: '#64AFEF',
  blue_80: 'rgba(5, 145, 255, 0.1)',
  blue_90: '#25C4B1',
  blue_100: 'rgba(27, 95, 183, 0.20)',
  blue_110: '#8FC6F4',
  blue_120: '#BADBF8',
  blue_130: 'rgba(27, 95, 183, 0.4)',

  // Purple / Brand
  purple_10: '#6D359B',
  purple_20: 'rgba(109, 53, 155, 0.30)',
  purple_30: '#7F3BA4',
  purple_40: '#A02F64',
  purple_50: '#AE72C5',

  // Green
  green_10: '#00956B',
  green_20: '#0E665B',
  green_30: '#406A38',
  green_40: '#80C472',
  green_50: '#4b9980',
  green_60: '#67ffc280',
  green_70: '#22C56E',

  // Yellow
  yellow_10: '#F9C12A',
  yellow_20: '#facc15',

  // Pink / Magenta (nollie brand accent)
  pink_10: '#EF509A',
  magenta: '#ea00cf',

  // Orange
  orange_10: '#F5751A',
  orange_20: '#FF9F5B',

  // Transparent
  transparent: 'transparent',
} as const;

// Semantic color mappings for the app
export const theme = {
  // Background colors
  bgPrimary: Colors.black_20,      // Main app background
  bgSecondary: Colors.gray_60,     // Cards, popovers, drawers
  bgTertiary: Colors.gray_100,     // Borders, dividers
  bgHover: Colors.gray_230,        // Hover states

  // Text colors
  textPrimary: Colors.white_20,    // Primary text
  textSecondary: Colors.gray_90,   // Secondary/muted text
  textMuted: Colors.gray_50,       // Placeholder, hints

  // Brand colors
  brandPrimary: Colors.magenta,    // Primary accent (magenta)
  brandSecondary: Colors.blue_10,  // Secondary accent (blue for selected)

  // Border colors
  borderPrimary: Colors.gray_100,
  borderSecondary: Colors.gray_80,

  // Status colors
  success: Colors.green_70,
  warning: Colors.yellow_10,
  error: Colors.red_10,
  info: Colors.blue_10,

  // Scrollbar
  scrollbarThumb: Colors.gray_80,
  scrollbarTrack: Colors.black_20,
} as const;

// Ant Design theme configuration
export const antdTheme = {
  token: {
    // Colors
    colorPrimary: Colors.magenta,
    colorBgContainer: Colors.gray_60,
    colorBgElevated: Colors.gray_60,
    colorBgLayout: Colors.black_20,
    colorBgSpotlight: Colors.gray_230,
    colorBorder: Colors.gray_100,
    colorBorderSecondary: Colors.gray_80,
    colorText: Colors.white_20,
    colorTextSecondary: Colors.gray_90,
    colorTextTertiary: Colors.gray_50,
    colorTextQuaternary: Colors.gray_40,

    // Typography
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontSize: 14,
    fontSizeHeading1: 28,
    fontSizeHeading2: 24,
    fontSizeHeading3: 20,
    fontSizeHeading4: 16,

    // Border radius
    borderRadius: 4,
    borderRadiusLG: 8,
    borderRadiusSM: 2,

    // Spacing
    padding: 16,
    paddingLG: 24,
    paddingSM: 12,
    paddingXS: 8,

    // Control
    controlHeight: 40,
    controlHeightLG: 48,
    controlHeightSM: 32,
  },
  components: {
    Button: {
      colorPrimary: Colors.magenta,
      colorPrimaryHover: '#ff1ad9',
      colorPrimaryActive: '#c700a8',
      defaultBg: Colors.gray_60,
      defaultColor: Colors.white_20,
      defaultBorderColor: Colors.gray_100,
    },
    Input: {
      colorBgContainer: Colors.gray_60,
      colorBorder: Colors.gray_100,
      colorText: Colors.white_20,
      colorTextPlaceholder: Colors.gray_50,
    },
    Select: {
      colorBgContainer: Colors.gray_60,
      colorBgElevated: Colors.gray_60,
      colorBorder: Colors.gray_100,
      colorText: Colors.white_20,
      optionSelectedBg: Colors.gray_230,
    },
    Drawer: {
      colorBgElevated: Colors.black_20,
    },
    Modal: {
      colorBgElevated: Colors.gray_60,
      contentBg: Colors.gray_60,
      headerBg: Colors.gray_60,
    },
    Card: {
      colorBgContainer: Colors.gray_60,
      colorBorder: Colors.gray_100,
    },
    Menu: {
      colorBgContainer: Colors.black_20,
      colorItemBg: 'transparent',
      colorItemBgSelected: Colors.gray_230,
      colorItemText: Colors.white_20,
      colorItemTextSelected: Colors.white_10,
    },
    Steps: {
      colorPrimary: Colors.magenta,
      colorTextDescription: Colors.gray_90,
    },
    Tag: {
      colorBgContainer: Colors.gray_100,
      colorBorder: Colors.gray_100,
      colorText: Colors.white_20,
    },
    Tooltip: {
      colorBgSpotlight: Colors.gray_60,
      colorTextLightSolid: Colors.white_20,
    },
  },
};

export default theme;
