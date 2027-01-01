import { getUserProfile, getAllUserRepositories } from "./api.js";

let comparisonBarChart = null;
let comparisonDoughnutChart = null;

const compareButton = document.querySelector("#compare-btn");

const usernameOneInput = document.querySelector("#compare-user-one");
const usernameTwoInput = document.querySelector("#compare-user-two");

const resultsSection = document.querySelector("#comparison-results");

const cardOne = document.querySelector("#compare-card-one");
const cardTwo = document.querySelector("#compare-card-two");

const statsContainer = document.querySelector("#comparison-stats");

async function getDeveloperData(username) {
  const user = await getUserProfile(username);
  const repositories = await getAllUserRepositories(user.login);

  const totalStars = repositories.reduce(
    (total, repo) => total + repo.stargazers_count,
    0,
  );

  const totalForks = repositories.reduce(
    (total, repo) => total + repo.forks_count,
    0,
  );

  return {
    user,
    repositories,
    totalStars,
    totalForks,
  };
}

function renderDeveloperCard(container, data) {
  const { user, totalStars, totalForks } = data;

  container.innerHTML = `
    <div class="text-center">
      <img
        src="${user.avatar_url}"
        alt="${user.login} avatar"
        class="mx-auto mb-4 h-24 w-24 rounded-full border-4 border-indigo-500"
      />

      <h3 class="text-xl font-bold text-white">
        ${user.name || user.login}
      </h3>

      <p class="mb-4 text-slate-400">@${user.login}</p>

      <a
        href="${user.html_url}"
        target="_blank"
        rel="noopener noreferrer"
        class="text-indigo-400 hover:underline"
      >
        View GitHub Profile
      </a>
    </div>

    <div class="mt-6 grid grid-cols-2 gap-4 text-center">

      <div class="rounded-xl bg-slate-900 p-4">
        <p class="text-2xl font-bold text-white">${user.followers}</p>
        <p class="text-sm text-slate-400">Followers</p>
      </div>

      <div class="rounded-xl bg-slate-900 p-4">
        <p class="text-2xl font-bold text-white">${user.following}</p>
        <p class="text-sm text-slate-400">Following</p>
      </div>

      <div class="rounded-xl bg-slate-900 p-4">
        <p class="text-2xl font-bold text-white">${user.public_repos}</p>
        <p class="text-sm text-slate-400">Repositories</p>
      </div>

      <div class="rounded-xl bg-slate-900 p-4">
        <p class="text-2xl font-bold text-white">${totalStars}</p>
        <p class="text-sm text-slate-400">Total Stars</p>
      </div>

      <div class="col-span-2 rounded-xl bg-slate-900 p-4">
        <p class="text-2xl font-bold text-white">${totalForks}</p>
        <p class="text-sm text-slate-400">Total Forks</p>
      </div>

    </div>
  `;
}

function renderComparisonStats(first, second) {
  const developerOne = first.user.name || first.user.login;
  const developerTwo = second.user.name || second.user.login;

  const metrics = [
    ["Followers", first.user.followers, second.user.followers],
    ["Following", first.user.following, second.user.following],
    ["Public Repositories", first.user.public_repos, second.user.public_repos],
    ["Total Stars", first.totalStars, second.totalStars],
    ["Total Forks", first.totalForks, second.totalForks],
  ];

  statsContainer.innerHTML = `
    <tr class="border-b border-slate-700">
      <th class="p-3 text-left font-semibold text-[#464646]">Metric</th>
      <th class="p-3 text-center font-semibold text-[#464646]">${developerOne}</th>
      <th class="p-3 text-center font-semibold text-[#464646]">${developerTwo}</th>
    </tr>

    ${metrics
      .map(
        ([label, valueOne, valueTwo]) => `
          <tr class="border-b border-slate-700">
            <td class="p-3 font-medium text-[#464646]">${label}</td>
            <td class="p-3 text-center">${valueOne}</td>
            <td class="p-3 text-center">${valueTwo}</td>
          </tr>
        `,
      )
      .join("")}
  `;
}

function renderComparisonCharts(first, second) {
  const labels = ["Followers", "Following", "Repositories", "Stars", "Forks"];

  const firstValues = [
    first.user.followers,
    first.user.following,
    first.user.public_repos,
    first.totalStars,
    first.totalForks,
  ];

  const secondValues = [
    second.user.followers,
    second.user.following,
    second.user.public_repos,
    second.totalStars,
    second.totalForks,
  ];

  // Destroy previous charts
  comparisonBarChart?.destroy();
  comparisonDoughnutChart?.destroy();

  // Bar Chart
  comparisonBarChart = new window.Chart(
    document.querySelector("#comparison-bar-chart"),
    {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: first.user.login,
            data: firstValues,
            backgroundColor: "#6366f1",
            borderRadius: 6,
          },
          {
            label: second.user.login,
            data: secondValues,
            backgroundColor: "#06b6d4",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            labels: {
              color: "#94a3b8",
            },
          },
        },
        scales: {
          x: {
            ticks: { color: "#94a3b8" },
          },
          y: {
            beginAtZero: true,
            ticks: { color: "#94a3b8" },
          },
        },
      },
    },
  );

  // Doughnut Chart
  comparisonDoughnutChart = new window.Chart(
    document.querySelector("#comparison-doughnut-chart"),
    {
      type: "doughnut",
      data: {
        labels: [first.user.login, second.user.login],
        datasets: [
          {
            data: [first.totalStars, second.totalStars],
            backgroundColor: ["#6366f1", "#06b6d4"],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#94a3b8",
            },
          },
        },
      },
    },
  );
}

async function compareDevelopers() {
  const usernameOne = usernameOneInput.value.trim();
  const usernameTwo = usernameTwoInput.value.trim();

  if (!usernameOne || !usernameTwo) {
    alert("Please enter both GitHub usernames.");
    return;
  }

  if (usernameOne.toLowerCase() === usernameTwo.toLowerCase()) {
    alert("Please enter two different usernames.");
    return;
  }

  try {
    compareButton.disabled = true;
    compareButton.textContent = "Comparing...";

    const [first, second] = await Promise.all([
      getDeveloperData(usernameOne),
      getDeveloperData(usernameTwo),
    ]);

    renderDeveloperCard(cardOne, first);
    renderDeveloperCard(cardTwo, second);
    renderComparisonStats(first, second);
    renderComparisonCharts(first, second);

    resultsSection.classList.remove("hidden");
  } catch (error) {
    resultsSection.classList.add("hidden");
    alert(error.message);
    console.error("Comparison error:", error);
  } finally {
    compareButton.disabled = false;
    compareButton.textContent = "Compare Developers";
  }
}

compareButton.addEventListener("click", compareDevelopers);
