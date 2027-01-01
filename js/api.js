
const BASE_URL = "https://api.github.com";

// Reusable API request function
async function apiRequest(endpoint) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);

    if (response.status === 404) {
      throw new Error("GitHub resource not found!");
    }

    if (response.status === 403 || response.status === 429) {
      throw new Error(
        "GitHub API rate limit exceeded. Please try again later."
      );
    }

    if (!response.ok) {
      throw new Error("Something went wrong with GitHub API.");
    }

    return await response.json();

  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Network error. Please check your internet connection.");
    }

    throw error;
  }
}

// Get GitHub user profile
export async function getUserProfile(username) {
  if (!username || !username.trim()) {
    throw new Error("Please enter a valid GitHub username.");
  }

  return await apiRequest(
    `/users/${encodeURIComponent(username.trim())}`
  );
}



export async function getUserRepositories(username, page = 1, perPage = 100) {
  if (!username || !username.trim()) {
    throw new Error("Username is required.");
  }

  return await apiRequest(
    `/users/${encodeURIComponent(username.trim())}/repos?sort=updated&direction=desc&per_page=${perPage}&page=${page}`
  );
}

// Fetch ALL public repositories
export async function getAllUserRepositories(username) {
  let allRepositories = [];
  let page = 1;

  while (true) {
    const repositories = await getUserRepositories(username, page, 100);

    allRepositories = [...allRepositories, ...repositories];

    if (repositories.length < 100) {
      break;
    }

    page++;
  }

  return allRepositories;
}
