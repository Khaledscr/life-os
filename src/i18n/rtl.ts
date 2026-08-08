import { I18nManager } from 'react-native';

export const isRTL = I18nManager.isRTL;

export const getFlexDirection = (rtl = isRTL) => 
  rtl ? 'row-reverse' : 'row';

export const getTextAlign = (rtl = isRTL) => 
  rtl ? 'right' : 'left';

export const getAlignment = (rtl = isRTL) => 
  rtl ? 'flex-end' : 'flex-start';