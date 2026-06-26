/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const STORAGE_KEYS = {
  USER_INFO: 'aibo_lab_user_info',
  PROGRESS: 'aibo_lab_progress',
  SETTINGS: 'aibo_lab_settings'
};

const DEFAULT_PROGRESS = {
  materi: false,
  simulasi: false,
  game: Array(10).fill(false), // Progress for 10 missions
  gameScores: Array(10).fill(0),
  latihan: false,
  latihanScore: 0
};

const DEFAULT_SETTINGS = {
  music: true,
  sfx: true,
  theme: 'light'
};

const StorageManager = {
  // User Info
  saveUserInfo(name, className) {
    const data = { name, className, role: 'Peneliti AI Cilik' };
    localStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(data));
    return data;
  },

  getUserInfo() {
    const data = localStorage.getItem(STORAGE_KEYS.USER_INFO);
    return data ? JSON.parse(data) : null;
  },

  clearUserInfo() {
    localStorage.removeItem(STORAGE_KEYS.USER_INFO);
  },

  // Progress
  getProgress() {
    const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!data) {
      this.saveProgress(DEFAULT_PROGRESS);
      return { ...DEFAULT_PROGRESS };
    }
    try {
      const parsed = JSON.parse(data);
      // Ensure game is correctly formatted as array
      if (!Array.isArray(parsed.game)) parsed.game = Array(10).fill(false);
      if (!Array.isArray(parsed.gameScores)) parsed.gameScores = Array(10).fill(0);
      return parsed;
    } catch (e) {
      return { ...DEFAULT_PROGRESS };
    }
  },

  saveProgress(progress) {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  },

  updateMateriStatus(completed) {
    const progress = this.getProgress();
    progress.materi = completed;
    this.saveProgress(progress);
  },

  updateSimulasiStatus(completed) {
    const progress = this.getProgress();
    progress.simulasi = completed;
    this.saveProgress(progress);
  },

  updateMissionStatus(missionIndex, completed, score = 0) {
    const progress = this.getProgress();
    if (missionIndex >= 0 && missionIndex < 10) {
      progress.game[missionIndex] = completed;
      if (score > progress.gameScores[missionIndex]) {
        progress.gameScores[missionIndex] = score;
      }
      this.saveProgress(progress);
    }
  },

  updateLatihanStatus(completed, score) {
    const progress = this.getProgress();
    progress.latihan = completed;
    if (score > progress.latihanScore) {
      progress.latihanScore = score;
    }
    this.saveProgress(progress);
  },

  resetAllData() {
    localStorage.removeItem(STORAGE_KEYS.USER_INFO);
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(DEFAULT_PROGRESS));
    // Keep settings, or reset them too
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
  },

  // Settings
  getSettings() {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!data) {
      this.saveSettings(DEFAULT_SETTINGS);
      return { ...DEFAULT_SETTINGS };
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return { ...DEFAULT_SETTINGS };
    }
  },

  saveSettings(settings) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  updateSetting(key, value) {
    const settings = this.getSettings();
    settings[key] = value;
    this.saveSettings(settings);
  },

  // Overall progress calculation (percentage)
  calculateOverallProgress() {
    const progress = this.getProgress();
    let completedSteps = 0;
    const totalSteps = 1 + 1 + 10 + 1; // materi (1), simulasi (1), game missions (10), latihan (1)

    if (progress.materi) completedSteps++;
    if (progress.simulasi) completedSteps++;
    
    const completedMissions = progress.game.filter(Boolean).length;
    completedSteps += completedMissions;

    if (progress.latihan) completedSteps++;

    return Math.round((completedSteps / totalSteps) * 100);
  },

  isSertifikatEligible() {
    const progress = this.getProgress();
    const userInfo = this.getUserInfo();
    const completedMissions = progress.game.filter(Boolean).length === 10;
    return !!(
      userInfo &&
      progress.materi &&
      progress.simulasi &&
      completedMissions &&
      progress.latihan &&
      progress.latihanScore >= 70
    );
  }
};
