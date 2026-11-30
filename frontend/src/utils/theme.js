const THEME_STORAGE_KEY = 'medcare-theme';

export const getTheme = () =>
  window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';

export const applyTheme = (theme) => {
  if (theme !== 'light' && theme !== 'dark') {
    throw new Error(`Unsupported theme: ${theme}`);
  }

  document.documentElement.classList.toggle('dark', theme === 'dark');
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
};
