# GITDATA — GitHub Profile Explorer

A professional GitHub Profile Explorer built with **Vanilla JavaScript, Tailwind CSS, and the GitHub REST API**.

GITDATA allows users to explore GitHub profiles, discover repositories, analyze developer statistics, save favorite profiles, and compare developers through interactive charts.

## 📸 Project Screenshots

### Homepage
![GITDATA Homepage](assets/images/gitdata-homepage.png)

### Developer Analytics
![Developer Analytics](assets/images/gitdata-analytics.png)

### Developer Comparison
![Developer Comparison](assets/images/gitdata-comparison.png)

## ✨ Features

- **GitHub Profile Search** — Search and explore public GitHub profiles.
- **Repository Explorer** — View repositories with search, filtering, and sorting.
- **Developer Analytics** — Analyze total stars, forks, average stars, and programming languages.
- **Interactive Charts** — Visualize repository and language statistics using Chart.js.
- **Developer Comparison** — Compare two GitHub developers side by side.
- **Favorite Profiles** — Save favorite GitHub profiles using LocalStorage.
- **Search History** — Keep track of recently searched profiles.
- **Responsive Design** — Optimized for mobile, tablet, laptop, and desktop screens.

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Tailwind CSS v4
- GitHub REST API
- Chart.js
- Browser LocalStorage

## 📁 Project Structure

```text
GIT DATA/
├── assets/
│   └── images/
│       ├── gitdata-homepage.png
│       ├── gitdata-analytics.png
│       └── gitdata-comparison.png
├── css/
│   ├── input.css
│   └── output.css
├── js/
│   ├── analytics.js
│   ├── api.js
│   ├── app.js
│   ├── compare.js
│   ├── storage.js
│   └── ui.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Visual Studio Code
- Live Preview extension (or another local development server)

### Installation

1. Clone the repository:

   ```bash
   git clone [YOUR_REPOSITORY_URL](https://analyst-muhammad-ahmad.github.io/GITDATA/)
   ```

2. Open the project folder:

   ```bash
   cd GIT-DATA
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Tailwind CSS watcher:

   ```bash
   npm run dev
   ```

5. Open `index.html` using VS Code Live Preview.

> Note: `npm run dev` watches and compiles Tailwind CSS. It does not start the website server itself.

### Production CSS Build

To generate a minified CSS file, run:

```bash
npm run build
```

## 💡 How to Use

1. Enter a GitHub username in the search field.
2. Explore the developer's profile and public repositories.
3. Use repository search, filtering, and sorting options.
4. View developer analytics and interactive charts.
5. Save profiles to your favorites.
6. Review your recent search history.
7. Compare two GitHub developers using the comparison feature.

## 🔮 Future Improvements

- GitHub authentication support.
- Advanced repository insights.
- More developer analytics.
- Improved error handling and API rate-limit management.

## 👨‍💻 Author

**MUHAMMAD AHMAD**

Built with ❤️ using JavaScript and Tailwind CSS.

---

⭐ If you like this project, consider giving it a star!
