/**
 * Sets an item in local storage.
 * @param {string} name - The key to store the item under.
 * @param {Array} items - The items to store.
 */
export const setLocalStorage = (name, items) => {
  localStorage.setItem(name, JSON.stringify(items));
};

/**
 * Gets an item from local storage.
 * @param {string} name - The key to retrieve the item from.
 * @returns {Array} The stored items, or an empty array if none exist.
 */
export const getLocalStorage = (name) => {
  const data = localStorage.getItem(name);
  if (data) {
    return JSON.parse(data);
  } else {
    localStorage.setItem(name, JSON.stringify([]));
    return [];
  }
};