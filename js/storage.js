
const FAVORITES_KEY = "gitdata_favorites";
const HISTORY_KEY = "gitdata_search_history";

// Get data from LocalStorage
function getStoredData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    console.error("Storage read error:", error);
    return [];
  }
}

// Save data to LocalStorage
function saveStoredData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Get favorites
export function getFavorites() {
  return getStoredData(FAVORITES_KEY);
}

// Add favorite
export function addFavorite(user) {
  const favorites = getFavorites();

  const alreadyExists = favorites.some(
    (favorite) => favorite.login === user.login
  );

  if (alreadyExists) return false;

  favorites.push({
    login: user.login,
    avatar_url: user.avatar_url,
    html_url: user.html_url,
    name: user.name || user.login
  });

  saveStoredData(FAVORITES_KEY, favorites);
  return true;
}

// Remove favorite
export function removeFavorite(username) {
  const favorites = getFavorites();

  const updatedFavorites = favorites.filter(
    (favorite) => favorite.login !== username
  );

  saveStoredData(FAVORITES_KEY, updatedFavorites);
}

// Get search history
export function getSearchHistory() {
  return getStoredData(HISTORY_KEY);
}

// Add search to history
export function addToHistory(username) {
  const history = getSearchHistory();

  const updatedHistory = [
    username,
    ...history.filter((item) => item !== username)
  ].slice(0, 10);

  saveStoredData(HISTORY_KEY, updatedHistory);
}

// Clear search history
export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
