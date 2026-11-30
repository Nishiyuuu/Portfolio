// localStorage can be blocked (for example in some private modes),
// so every access is wrapped in try/catch.
export function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The site still works, the choice is just not remembered.
  }
}
