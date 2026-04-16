import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { getTheme } from './theme';

interface ThemeProviderProps {
  children: React.ReactNode;
  settings?: any;
}

/**
 * 自定义主题提供者组件
 * 根据Redux store中的主题设置动态提供React Native Paper主题
 */
const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  settings,
}) => {
  const theme = useSelector((state: RootState) => state.settings.theme);
  const paperTheme = getTheme(theme);

  return (
    <PaperProvider theme={paperTheme} settings={settings}>
      {children}
    </PaperProvider>
  );
};

export default ThemeProvider;
