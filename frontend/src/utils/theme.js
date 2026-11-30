const THEME_STORAGE_KEY = 'medcare-theme';

export const getTheme = (defaultTheme = 'light') => {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : defaultTheme;
};

export const applyTheme = (theme) => {
  if (theme !== 'light' && theme !== 'dark') {
    throw new Error(`Unsupported theme: ${theme}`);
  }

  document.documentElement.classList.toggle('dark', theme === 'dark');
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
};
