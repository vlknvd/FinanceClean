import { StyleSheet } from 'react-native';
import { Colors } from './Colors';

export const Typography = StyleSheet.create({
  h21: {
    fontSize: 21,
    fontWeight: '500',
    color: Colors.text,
    fontFamily: 'Inter_500Medium',
  },
  h21_secondary: {
    fontSize: 21,
    fontWeight: '600',
    color: Colors.accent,
    fontFamily: 'Inter_600SemiBold',
  },
  h18_bold: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    fontFamily: 'Inter_600SemiBold',
  },
  h18_bold_secondary: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textGray,
    fontFamily: 'Inter_600SemiBold',
  },
  h18_medium: {
    fontSize: 18,
    fontWeight: '400',
    color: Colors.text,
    fontFamily: 'Inter_400Regular',
  },
  h18_medium_secondary: {
    fontSize: 18,
    fontWeight: '400',
    color: Colors.textGray,
    fontFamily: 'Inter_400Regular',
  },
  t16: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
    fontFamily: 'Inter_500Medium',
  },
  t14: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.text,
    fontFamily: 'Inter_400Regular',
  },
  t14_medium_white: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
    fontFamily: 'Inter_500Medium',
  },
  t14_gray_light: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.textGrayLight,
    fontFamily: 'Inter_400Regular',
  },
  t14_gray_dark: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.textGray,
    fontFamily: 'Inter_400Regular',
  },
  t12_upper: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textGray,
    textTransform: 'uppercase',
    fontFamily: 'Inter_600SemiBold',
  },
  t12_accent: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.accent,
    fontFamily: 'Inter_400Regular',
  },
  t12_regular: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.text,
    fontFamily: 'Inter_400Regular',
  },
  t12_regular_gray_dark: {
    fontSize: 12,
    fontWeight: '400',
    color: '#616161',
    fontFamily: 'Inter_400Regular',
  },
});
