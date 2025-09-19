// This script runs as soon as possible to prevent flash of wrong theme
(function() {
  function getInitialTheme() {
    const persistedPreference = window.localStorage.getItem('theme');
    const hasPersistedPreference = typeof persistedPreference === 'string';
    
    if (hasPersistedPreference) {
      return persistedPreference;
    }
    
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const hasMediaQueryPreference = typeof mql.matches === 'boolean';
    
    if (hasMediaQueryPreference) {
      return mql.matches ? 'dark' : 'light';
    }
    
    return 'light';
  }
  
  const theme = getInitialTheme();
  
  document.documentElement.classList.toggle('dark', theme === 'dark');
})();