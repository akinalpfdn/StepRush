import { StyleSheet } from 'react-native';

// Color palette matching the original Tailwind design
export const colors = {
  primary: {
    50: '#fef7ed',
    100: '#fdedd4',
    200: '#fbd7a5',
    300: '#f8bb6d',
    400: '#f59532',
    500: '#f3770a',
    600: '#e45d05',
    700: '#bd4508',
    800: '#97370e',
    900: '#7a2f0f',
  },
  cream: {
    50: '#faf8f5',
    100: '#f5f1eb',
    200: '#ebe2d4',
    300: '#dfd0bc',
    400: '#d1b99a',
    500: '#c4a27a',
    600: '#b68f62',
    700: '#9a7551',
    800: '#7d5f45',
    900: '#664e3b',
  },
  warm: {
    50: '#faf8f5',
    100: '#f5f1eb',
    200: '#ebe2d4',
    300: '#dfd0bc',
    400: '#d1b99a',
    500: '#c4a27a',
    600: '#b68f62',
    700: '#9a7551',
    800: '#7d5f45',
    900: '#664e3b',
  },
  red: {
    500: '#ef4444',
  },
  green: {
    50: '#f0fdf4',
    500: '#22c55e',
    800: '#166534',
  },
  orange: {
    500: '#f97316',
    600: '#ea580c',
  },
  yellow: {
    500: '#eab308',
    600: '#ca8a04',
  },
  purple: {
    500: '#a855f7',
    600: '#9333ea',
  },
  white: '#ffffff',
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
};

// Common styles
export const commonStyles = StyleSheet.create({
  // Layout
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' },
  flexWrap: { flexWrap: 'wrap' },
  itemsCenter: { alignItems: 'center' },
  justifyCenter: { justifyContent: 'center' },
  justifyBetween: { justifyContent: 'space-between' },
  
  // Spacing
  p4: { padding: 16 },
  p6: { padding: 24 },
  p3: { padding: 12 },
  px4: { paddingHorizontal: 16 },
  py2: { paddingVertical: 8 },
  py3: { paddingVertical: 12 },
  mb2: { marginBottom: 8 },
  mb3: { marginBottom: 12 },
  mb4: { marginBottom: 16 },
  mb6: { marginBottom: 24 },
  mb8: { marginBottom: 32 },
  mt2: { marginTop: 8 },
  mt8: { marginTop: 32 },
  mr2: { marginRight: 8 },
  
  // Background colors
  bgCream50: { backgroundColor: colors.cream[50] },
  bgWhite: { backgroundColor: colors.white },
  bgPrimary50: { backgroundColor: colors.primary[50] },
  bgGreen50: { backgroundColor: colors.green[50] },
  bgOrange500: { backgroundColor: colors.orange[500] },
  bgYellow500: { backgroundColor: colors.yellow[500] },
  bgGreen500: { backgroundColor: colors.green[500] },
  bgPurple500: { backgroundColor: colors.purple[500] },
  bgGray100: { backgroundColor: colors.gray[100] },
  
  // Text colors
  textWarm900: { color: colors.warm[900] },
  textWarm800: { color: colors.warm[800] },
  textWarm600: { color: colors.warm[600] },
  textPrimary600: { color: colors.primary[600] },
  textPrimary800: { color: colors.primary[800] },
  textGreen800: { color: colors.green[800] },
  textRed500: { color: colors.red[500] },
  textWhite: { color: colors.white },
  
  // Text sizes and weights
  textXs: { fontSize: 12 },
  textSm: { fontSize: 14 },
  textBase: { fontSize: 16 },
  textLg: { fontSize: 18 },
  textXl: { fontSize: 20 },
  text2xl: { fontSize: 24 },
  text3xl: { fontSize: 30 },
  text4xl: { fontSize: 36 },
  
  fontMedium: { fontWeight: '500' },
  fontSemibold: { fontWeight: '600' },
  fontBold: { fontWeight: '700' },
  
  // Borders and shadows
  roundedLg: { borderRadius: 8 },
  roundedXl: { borderRadius: 12 },
  rounded2xl: { borderRadius: 16 },
  
  borderCream200: { 
    borderWidth: 1, 
    borderColor: colors.cream[200] 
  },
  borderOrange600: { 
    borderWidth: 1, 
    borderColor: colors.orange[600] 
  },
  borderYellow600: { 
    borderWidth: 1, 
    borderColor: colors.yellow[600] 
  },
  borderGreen600: { 
    borderWidth: 1, 
    borderColor: colors.green[600] 
  },
  borderPurple600: { 
    borderWidth: 1, 
    borderColor: colors.purple[600] 
  },
  
  // Shadows
  shadowSm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  shadowMd: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  shadowLg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  
  // Specific component styles
  cardStyle: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  
  streakCard: {
    borderRadius: 16,
    padding: 12,
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 6,
  },
  
  // Spacing utilities
  spaceY3: {
    gap: 12,
  },
});
