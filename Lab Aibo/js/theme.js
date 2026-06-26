/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const ThemeManager = {
  init() {
    const settings = StorageManager.getSettings();
    this.applyTheme(settings.theme);
  },

  applyTheme(theme) {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  },

  toggleTheme() {
    const settings = StorageManager.getSettings();
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    StorageManager.updateSetting('theme', newTheme);
    this.applyTheme(newTheme);
    return newTheme;
  },

  getCurrentTheme() {
    return StorageManager.getSettings().theme;
  }
};
