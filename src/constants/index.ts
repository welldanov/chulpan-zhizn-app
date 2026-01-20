import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { isAndroid } from '@/utils/isAndroid.ts';

export const TAB_BAR_HEIGHT = 55;
export const HEADER_HEIGHT = 70;
export const ANIMATION_DURATION = 90;

export const SPACINGS: Record<string, number> = {
  none: 0,
  xs: 4,
  s: 8,
  sm: 12,
  m: 16,
  ml: 20,
  l: 24,
  xl: 32,
  xxl: 40,
};

export const ICON_SIZES: Record<string, number> = {
  'extra-small': 16,
  'small': 20,
  'medium': 24,
  'big': 28,
  'extra-big': 32,
};

export const SCREEN_OPTIONS: NativeStackNavigationOptions = {
  presentation: isAndroid ? 'transparentModal' : undefined,
  animation: 'fade',
  animationDuration: 200,
};
