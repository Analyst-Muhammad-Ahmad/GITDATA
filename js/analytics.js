


let languageChart = null;
let starsChart = null;

export function renderAnalytics(repositories) {
  const totalStars = repositories.reduce(
    (total, repo) => total + repo.stargazers_count,
    0
  );

  const totalForks = repositories.reduce(
    (total, repo) => total + repo.forks_count,
    0
  );

  const averageStars = repositories.length
    ? (totalStars / repositories.length).toFixed(1)
    : 0;

  // Language statistics
  const languageStats = {};

  repositories.forEach((repo) => {
    if (repo.language) {
      languageStats[repo.language] =
        (languageStats[repo.language] || 0) + 1;
    }
  });

  const sortedLanguages = Object.entries(languageStats)
    .sort((a, b) => b[1] - a[1]);

  const topLanguage = sortedLanguages[0]?.[0] || "N/A";

  // Update statistics
  document.querySelector("#total-stars").textContent = totalStars;

  document.querySelector("#total-forks").textContent = totalForks;

  document.querySelector("#top-language").textContent = topLanguage;

  document.querySelector("#average-stars").textContent = averageStars;

  // Destroy previous charts
  languageChart?.destroy();
  starsChart?.destroy();

  // Language chart
  languageChart = new window.Chart(
    document.querySelector("#language-chart"),
    {
      type: "doughnut",

      data: {
        labels: sortedLanguages.map(([language]) => language),

        datasets: [{
          data: sortedLanguages.map(([, count]) => count),
          backgroundColor: [
            "#6366f1",
            "#22c55e",
            "#f59e0b",
            "#06b6d4",
            "#ec4899",
            "#a855f7",
            "#f97316"
          ],
          borderWidth: 0
        }]
      },

      options: {
        responsive: true,

        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#94a3b8"
            }
          }
        }
      }
    }
  );

  // Top repositories
  const topRepositories = [...repositories]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  starsChart = new window.Chart(
    document.querySelector("#stars-chart"),
    {
      type: "bar",

      data: {
        labels: topRepositories.map((repo) => repo.name),

        datasets: [{
          label: "Stars",
          data: topRepositories.map((repo) => repo.stargazers_count),
          backgroundColor: "#6366f1",
          borderRadius: 6
        }]
      },

      options: {
        responsive: true,

        plugins: {
          legend: {
            labels: {
              color: "#94a3b8"
            }
          }
        },

        scales: {
          x: {
            ticks: {
              color: "#94a3b8"
            }
          },

          y: {
            beginAtZero: true,
            ticks: {
              color: "#94a3b8",
              precision: 0
            }
          }
        }
      }
    }
  );
}
