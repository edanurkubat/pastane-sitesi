// js/utils/storage.js
// localStorage için tekrar kullanılabilir, hataya dayanıklı yardımcı fonksiyonlar.

export function getFromStorage(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`localStorage okuma hatası (${key}):`, error);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`localStorage yazma hatası (${key}):`, error);
  }
}