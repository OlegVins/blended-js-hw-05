export const LOCAL_STORAGE_KEY_TASKS = "task-list";

export function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
};

export function getStorege(key) {
  const localSetting = localStorage.getItem(key);
  if (localSetting) {
   return JSON.parse(localSetting);
  }
  return null;
};