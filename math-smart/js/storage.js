/**
 * storage.js - Đọc/ghi localStorage cho Math Smart
 * Tất cả hàm bọc try/catch, không throw lỗi
 */

const KEYS = {
  NAME: 'ms_name',
  ATTEMPTS: 'ms_attempts',
  MISTAKES: 'ms_mistakes',
  PROGRESS: 'ms_progress'
};

// --- Helper an toàn ---
function safeGet(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

// --- API công khai ---

// Tên học sinh
export function getName() {
  return safeGet(KEYS.NAME, '');
}

export function setName(name) {
  return safeSet(KEYS.NAME, name);
}

// Lịch sử làm bài (attempts)
export function getAttempts() {
  return safeGet(KEYS.ATTEMPTS, []);
}

export function addAttempt(attempt) {
  const list = getAttempts();
  list.push(attempt);
  return safeSet(KEYS.ATTEMPTS, list);
}

// Sổ tay lỗi sai
export function getMistakes() {
  return safeGet(KEYS.MISTAKES, []);
}

export function addMistake(mistake) {
  const list = getMistakes();
  // Nếu đã có câu này, cập nhật
  const idx = list.findIndex(m => m.qid === mistake.qid);
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...mistake, fixed: false };
  } else {
    list.push(mistake);
  }
  return safeSet(KEYS.MISTAKES, list);
}

export function markFixed(qid) {
  const list = getMistakes();
  const idx = list.findIndex(m => m.qid === qid);
  if (idx >= 0) {
    list[idx].fixed = true;
    return safeSet(KEYS.MISTAKES, list);
  }
  return false;
}

// Tiến độ mở khóa cấp độ
export function getProgress() {
  return safeGet(KEYS.PROGRESS, { unlockedLevel: 1 });
}

export function setUnlockedLevel(level) {
  const prog = getProgress();
  if (level > prog.unlockedLevel) {
    prog.unlockedLevel = level;
    return safeSet(KEYS.PROGRESS, prog);
  }
  return true;
}

// Xóa tất cả dữ liệu
export function clearAll() {
  try {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    return true;
  } catch (e) {
    return false;
  }
}

// Nạp dữ liệu demo (để test giao diện) - sẽ triển khai Day 4
export function loadDemoData() {
  // TODO Day 4: tạo attempts, mistakes mẫu
  console.log('loadDemoData() - chưa triển khai');
  return false;
}

// Khởi tạo mặc định (nếu cần)
export function initDefaults() {
  if (!localStorage.getItem(KEYS.PROGRESS)) {
    safeSet(KEYS.PROGRESS, { unlockedLevel: 1 });
  }
}

// Auto init
initDefaults();