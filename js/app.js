import { getUserProfile, getAllUserRepositories } from "./api.js";

import { renderRepositories, renderFavorites, renderHistory } from "./ui.js";

import { renderAnalytics } from "./analytics.js";

import { addFavorite, addToHistory, clearHistory } from "./storage.js";

const usernameInput = document.querySelector("#username-input");
const searchButton = document.querySelector("#search-btn");

const profileResult = document.querySelector("#profile-result");
const repositoriesSection = document.querySelector("#repositories-section");
const analyticsSection = document.querySelector("#analytics-section");

const avatar = document.querySelector("#avatar");
const nameElement = document.querySelector("#name");
const usernameElement = document.querySelector("#username");
const bioElement = document.querySelector("#bio");
const githubLink = document.querySelector("#github-link");

const followersElement = document.querySelector("#followers");
const followingElement = document.querySelector("#following");
const reposElement = document.querySelector("#repos");

const favoriteButton = document.querySelector("#favorite-btn");

let currentUser = null;

async function handleSearch(username = usernameInput.value.trim()) {
  if (!username) {
    alert("Please enter a GitHub username!");
    return;
  }

  usernameInput.value = username;

  try {
    searchButton.disabled = true;
    searchButton.textContent = "Searching...";

    const user = await getUserProfile(username);

    currentUser = user;

    avatar.src = user.avatar_url;
    avatar.alt = `${user.login}'s GitHub avatar`;

    nameElement.textContent = user.name || user.login;
    usernameElement.textContent = `@${user.login}`;
    bioElement.textContent = user.bio || "No bio available.";

    githubLink.href = user.html_url;

    followersElement.textContent = user.followers;
    followingElement.textContent = user.following;
    reposElement.textContent = user.public_repos;

    profileResult.classList.remove("hidden");
    profileResult.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    const repositories = await getAllUserRepositories(user.login);

    renderRepositories(repositories);
    repositoriesSection.classList.remove("hidden");

    renderAnalytics(repositories);
    analyticsSection.classList.remove("hidden");

    addToHistory(user.login);
    renderHistory(handleSearch);

    favoriteButton.textContent = "⭐ Add to Favorites";
  } catch (error) {
    console.error(error.message);
    alert(error.message);

    repositoriesSection.classList.add("hidden");
    analyticsSection.classList.add("hidden");
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Explore Profile";
  }
}

// Search button
searchButton.addEventListener("click", () => {
  handleSearch();
});

// Enter key
usernameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});

// Add favorite
favoriteButton.addEventListener("click", () => {
  if (!currentUser) return;

  const added = addFavorite(currentUser);

  favoriteButton.textContent = added
    ? "⭐ Added to Favorites"
    : "⭐ Already Saved";

  renderFavorites(handleSearch);
});

// Clear history
document.querySelector("#clear-history-btn").addEventListener("click", () => {
  clearHistory();
  renderHistory(handleSearch);
});

// Load saved data
renderFavorites(handleSearch);
renderHistory(handleSearch);
