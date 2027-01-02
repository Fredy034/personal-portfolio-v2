import PropTypes from 'prop-types';
import { useState } from 'react';
import { savePreference } from '../helpers/storage';
import { ThemeContext } from './useTheme';

export const ThemeProvider = ({ children }) => {
  // public/theme-boot.js sets the theme before the first paint.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    savePreference('theme', next);
    setTheme(next);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
