// Browsers that block storage throw on any access, so preferences are optional:
// without them the site follows the language and theme of the system.

export const readPreference = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const savePreference = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The choice still applies until the page is closed.
  }
};
