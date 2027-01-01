import {
  getFavorites,
  getSearchHistory,
  removeFavorite
} from "./storage.js";


const container = document.querySelector("#repositories-list");

const searchInput = document.querySelector("#repo-search");
const languageFilter = document.querySelector("#language-filter");
const sortSelect = document.querySelector("#sort-repositories");
const repoCount = document.querySelector("#repo-count");

let allRepositories = [];

export function renderRepositories(repositories) {
  allRepositories = repositories;

  populateLanguages();

  applyRepositoryFilters();
}

function populateLanguages() {
  const languages = [
    ...new Set(
      allRepositories
        .map((repo) => repo.language)
        .filter(Boolean)
    )
  ].sort();

  languageFilter.innerHTML = `
    <option value="all">All Languages</option>
  `;

  languages.forEach((language) => {
    const option = document.createElement("option");

    option.value = language;
    option.textContent = language;

    languageFilter.appendChild(option);
  });
}

function applyRepositoryFilters() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedLanguage = languageFilter.value;
  const sortBy = sortSelect.value;

  let filteredRepositories = allRepositories.filter((repo) => {
    const matchesSearch = repo.name.toLowerCase().includes(searchTerm);

    const matchesLanguage =
      selectedLanguage === "all" ||
      repo.language === selectedLanguage;

    return matchesSearch && matchesLanguage;
  });

  if (sortBy === "stars") {
    filteredRepositories.sort(
      (a, b) => b.stargazers_count - a.stargazers_count
    );
  }

  if (sortBy === "updated") {
    filteredRepositories.sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );
  }

  if (sortBy === "name") {
    filteredRepositories.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  displayRepositories(filteredRepositories);
}


function displayRepositories(repositories) {
  container.innerHTML = "";

  repoCount.textContent =
    `Showing ${repositories.length} of ${allRepositories.length} repositories`;

  if (repositories.length === 0) {
    container.innerHTML = `
      <div class="col-span-full rounded-2xl border border-[#b7b7b7]/50 bg-white p-10 text-center shadow-sm">
        <div class="mb-3 text-4xl">🔍</div>
        <h3 class="text-lg font-bold text-[#09347a]">
          No repositories found
        </h3>
        <p class="mt-2 text-sm text-[#666666]">
          Try another search term or select a different language.
        </p>
      </div>
    `;

    return;
  }

  repositories.forEach((repo) => {
    const card = document.createElement("article");

    card.className = `
      group relative overflow-hidden rounded-2xl
      border border-[#b7b7b7]/50 bg-white p-6
      shadow-sm transition duration-300
      hover:-translate-y-1 hover:border-[#007dc3]/50
      hover:shadow-lg
    `;

    // Top accent
    const accent = document.createElement("div");
    accent.className =
      "absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#09347a] via-[#007dc3] to-[#3399cc]";

    // Repository title
    const title = document.createElement("a");

    title.href = repo.html_url;
    title.target = "_blank";
    title.rel = "noopener noreferrer";
    title.textContent = `📁 ${repo.name}`;

    title.className =
      "block break-words text-lg font-extrabold text-[#09347a] transition group-hover:text-[#007dc3] hover:underline";

    // Repository description
    const description = document.createElement("p");

    description.className =
      "mt-3 min-h-12 text-sm leading-6 text-[#666666]";

    description.textContent =
      repo.description || "No description available.";

    // Repository statistics
    const stats = document.createElement("div");

    stats.className =
      "mt-6 flex flex-wrap items-center gap-3 border-t border-[#b7b7b7]/40 pt-4";

    // Stars
    const stars = document.createElement("span");

    stars.className =
      "rounded-lg bg-[#f1632a]/10 px-3 py-2 text-sm font-bold text-[#09347a]";

    stars.textContent = `⭐ ${repo.stargazers_count}`;

    // Forks
    const forks = document.createElement("span");

    forks.className =
      "rounded-lg bg-[#3399cc]/10 px-3 py-2 text-sm font-bold text-[#0169a4]";

    forks.textContent = `🍴 ${repo.forks_count}`;

    // Programming language
    const language = document.createElement("span");

    language.className =
      "rounded-lg border border-[#007dc3]/20 bg-[#007dc3]/5 px-3 py-2 text-sm font-semibold text-[#0169a4]";

    language.textContent = repo.language || "Not specified";

    stats.append(stars, forks, language);

    card.append(accent, title, description, stats);

    container.appendChild(card);
  });
}


// Search listener
searchInput.addEventListener("input", applyRepositoryFilters);

// Language filter listener
languageFilter.addEventListener("change", applyRepositoryFilters);

// Sorting listener
sortSelect.addEventListener("change", applyRepositoryFilters);






// Render Favorite Profiles
export function renderFavorites(onSearch) {
  const favoritesList = document.querySelector("#favorites-list");
  const emptyFavorites = document.querySelector("#empty-favorites");
  const savedSection = document.querySelector("#saved-section");

  const favorites = getFavorites();

  savedSection?.classList.remove("hidden");
  favoritesList.innerHTML = "";

  emptyFavorites.classList.toggle("hidden", favorites.length > 0);

  favorites.forEach((user) => {
    const card = document.createElement("div");

    card.className =
      "rounded-2xl border border-[#b7b7b7]/50 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg";

    const avatar = document.createElement("img");
    avatar.src = user.avatar_url;
    avatar.alt = `${user.login} avatar`;
    avatar.className =
      "mb-4 h-16 w-16 rounded-2xl border-2 border-[#3399cc]/30 object-cover";

    const name = document.createElement("h4");
    name.className = "font-bold text-[#09347a]";
    name.textContent = user.name;

    const username = document.createElement("p");
    username.className = "mb-5 mt-1 text-sm text-[#666666]";
    username.textContent = `@${user.login}`;

    const actions = document.createElement("div");
    actions.className = "flex flex-wrap gap-3";

    const viewButton = document.createElement("button");
    viewButton.textContent = "View Profile";
    viewButton.className =
      "rounded-lg bg-[#09347a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0169a4]";

    viewButton.addEventListener("click", () => onSearch(user.login));

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className =
      "rounded-lg border border-[#f1632a]/40 bg-[#f1632a]/10 px-4 py-2 text-sm font-semibold text-[#b83d12] transition hover:bg-[#f1632a]/20";

    removeButton.addEventListener("click", () => {
      removeFavorite(user.login);
      renderFavorites(onSearch);
    });

    actions.append(viewButton, removeButton);
    card.append(avatar, name, username, actions);
    favoritesList.appendChild(card);
  });
}


// Render Search History
export function renderHistory(onSearch) {
  const historyList = document.querySelector("#history-list");
  const emptyHistory = document.querySelector("#empty-history");

  const history = getSearchHistory();

  historyList.innerHTML = "";

  emptyHistory.classList.toggle("hidden", history.length > 0);

  history.forEach((username) => {
    const button = document.createElement("button");

    button.textContent = `👤 @${username}`;

    button.className =
      "rounded-full border border-[#007dc3]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#0169a4] shadow-sm transition hover:border-[#f1632a] hover:bg-[#3399cc]/10 hover:text-[#09347a]";

    button.addEventListener("click", () => onSearch(username));

    historyList.appendChild(button);
  });
}


