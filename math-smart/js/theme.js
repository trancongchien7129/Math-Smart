/**
 * Math Smart - theme controller
 * Applies and persists the shared Sáng/Tối/Hệ thống preference.
 */

(function() {
  'use strict';

  const validPreferences = ['light', 'dark', 'system'];
  const systemTheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isValidPreference(value) {
    return validPreferences.includes(value);
  }

  function readPreference() {
    try {
      const savedSettings = localStorage.getItem('ms_settings');
      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        if (settings && isValidPreference(settings.theme)) return settings.theme;
      }

      const legacyPreference = localStorage.getItem('ms_theme');
      return isValidPreference(legacyPreference) ? legacyPreference : 'system';
    } catch (error) {
      console.warn('[Theme] Could not load the saved theme preference:', error);
      return 'system';
    }
  }

  let preference = readPreference();

  function isDark() {
    return preference === 'dark' || (preference === 'system' && Boolean(systemTheme && systemTheme.matches));
  }

  function applyTheme() {
    const dark = isDark();
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme-preference', preference);
    window.dispatchEvent(new CustomEvent('ms-theme-change', {
      detail: { preference, isDark: dark }
    }));
  }

  function setPreference(value) {
    if (!isValidPreference(value)) {
      throw new TypeError(`Invalid theme preference: ${value}`);
    }

    const savedSettings = localStorage.getItem('ms_settings');
    let settings = {};
    if (savedSettings) {
      try {
        settings = JSON.parse(savedSettings);
      } catch (error) {
        console.warn('[Theme] Saved settings are invalid; resetting them before saving the theme:', error);
      }
    }
    if (!settings || Array.isArray(settings) || typeof settings !== 'object') {
      console.warn('[Theme] Saved settings are not an object; resetting them before saving the theme.');
      settings = {};
    }

    settings.theme = value;
    localStorage.setItem('ms_settings', JSON.stringify(settings));
    localStorage.setItem('ms_theme', value);
    preference = value;
    applyTheme();
  }

  window.MS_THEME = {
    getPreference: () => preference,
    isDark,
    setPreference
  };

  if (systemTheme) {
    const handleSystemThemeChange = () => {
      if (preference === 'system') applyTheme();
    };
    if (systemTheme.addEventListener) {
      systemTheme.addEventListener('change', handleSystemThemeChange);
    } else if (systemTheme.addListener) {
      systemTheme.addListener(handleSystemThemeChange);
    }
  }

  applyTheme();
})();
