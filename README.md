<div align="center">

# 🌐 Pardis Aghamohammadrafi — Personal Website

**Python · Machine Learning · Medical Computer Vision (in progress)**

[![Live Site](https://img.shields.io/badge/🔗_Live-Website-00c2a8?style=for-the-badge)](https://aghamohammadrafipardis-tech.github.io/pardis-site/index.html)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-181717?style=for-the-badge&logo=github)
![Language](https://img.shields.io/badge/Language-فارسی_(RTL)-blue?style=for-the-badge)
![Theme](https://img.shields.io/badge/Theme-Light_%7C_Dark-purple?style=for-the-badge)

</div>

---

## 📑 Table of Contents

- [About the Website](#-about-the-website)
- [Who Is This For](#-who-is-this-for)
- [Pages & Content](#-pages--content)
- [Features](#-features)
- [Design Notes](#-design-notes)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Run Locally](#️-run-locally)
- [Deployment](#-deployment)
- [Customization](#-customization)
- [Roadmap](#️-roadmap)
- [Contact](#-contact)
- [License](#-license)
- [نسخه‌ی فارسی](#-درباره-این-سایت-نسخهی-فارسی)

---

## 🌟 About the Website

This is my personal portfolio website. It is the central place where I publish my projects, document my learning path, and share my CV.

I am a computer engineering undergraduate at Islamic Azad University, Khorasgan Branch (Isfahan, Iran). I build Python projects to learn the language in depth and I'm advancing in machine learning step by step. My long-term goal is **medical computer vision**, followed by a master's degree (and beyond) in artificial intelligence.

🔗 **Live site:** https://aghamohammadrafipardis-tech.github.io/pardis-site/index.html

## 🎯 Who Is This For

- 🎓 **Admissions committees and professors**: to see my background, projects and direction.
- 🧑‍💼 **Recruiters and teams**: to review my skills, projects and contact details.
- 🤝 **Fellow students and developers**: to follow my learning path and collaborate.

## 📄 Pages & Content

| Page | File | What it contains |
|------|------|------------------|
| 🏠 **Home** | `index.html` | Hero section with a terminal-style profile card, three focus areas, featured projects, current learning paths, and a call to action |
| 🙋‍♀️ **About** | `about.html` | Background, education, interests and goals |
| 🧪 **Projects** | `projects.html` | All projects with descriptions, tech stack and results |
| 🧰 **Skills & Certificates** | `skills.html` | Skills, tools, research interests and certificates with verification links |
| 📚 **Learning** | `courses.html` | Index of my learning paths |
| 🐍 &nbsp;&nbsp;↳ Python & CLI | `courses/python-and-cli.html` | 8-step path: Python basics to a complete command-line tool |
| 🤖 &nbsp;&nbsp;↳ Machine Learning | `courses/machine-learning.html` | 10-step path: data, features, models and evaluation |
| 📝 **CV** | `cv.html` | Resume |
| ✉️ **Contact** | `contact.html` | Email and social links |

### 🧭 Focus areas shown on the home page

1. 🐍 **Python & Data Analysis**: NumPy, Pandas, Matplotlib/Seaborn for exploratory analysis, data cleaning and readable reports.
2. 🤖 **Machine Learning**: feature engineering, scaling, regression, hyperparameter tuning with GridSearchCV, cross-validation, and RMSE/MSE/R² metrics.
3. 🖥️ **C# & Desktop Software**: Windows Forms apps with .NET, from CRUD and data management to GUI and event handling.

### 🚀 Featured projects

| Project | Stack | Highlights |
|---------|-------|-----------|
| 🚗 **Car Price Prediction** | Python, scikit-learn | Linear vs. Ridge vs. polynomial regression, feature engineering, GridSearchCV, 5- and 10-fold cross-validation. **R² = 0.9615** |
| 📖 **Personal Library Manager** | C#, .NET 8, Windows Forms | University project: user login with MD5, book CRUD, advanced search, statistics, CSV storage |
| 💰 **Expense Manager (CLI)** | Python, Pandas | Record expenses by category, per-category totals, CSV storage, interactive terminal menu |

## ✨ Features

- 🌍 **Bilingual interface** — Persian (RTL) and English (LTR), with a FA/EN switch that remembers the choice
- 🌗 **Light / dark theme toggle**
- 📱 **Responsive design** for mobile, tablet and desktop
- ♿ **Accessibility**: skip-to-content link, semantic structure, descriptive link text
- 🔍 **SEO-friendly**: page titles, meta descriptions, Open Graph tags
- 💻 **Terminal-style hero card** (`whoami`, `cat profile.yml`) that summarizes my profile at a glance
- 🧩 **Consistent navigation and footer** across all pages
- 🔗 **Direct links** to GitHub, LinkedIn and email
- ⚡ **Static site**: fast, no backend, free hosting

## 🎨 Design Notes

- Dark, techy look with subtle neon accents, balanced by a clean light theme
- Card-based layout for projects and learning paths
- Numbered focus sections (۰۱، ۰۲، ۰۳) for quick scanning
- Terminal motif to reflect the developer identity
- [add: fonts, color palette, icon set you used]

## 🛠️ Tech Stack

- **Markup:** HTML5
- **Styling:** CSS3 [add: custom properties / Flexbox / Grid / framework if any]
- **Scripting:** JavaScript [add: theme toggle, mobile menu, etc.]
- **Fonts:** [add, e.g. Vazirmatn]
- **Hosting:** GitHub Pages

> ✏️ Update this section to match exactly what you used.

## 📁 Project Structure

```
pardis-site/
├── index.html            # Home
├── about.html            # About me
├── projects.html         # Projects
├── courses.html          # Learning paths index
├── courses/
│   ├── python-and-cli.html
│   └── machine-learning.html
├── cv.html               # Resume
├── contact.html          # Contact
└── [css/ js/ assets/ images/ — adjust to your actual folders]
```

## ▶️ Run Locally

No build step is required.

```bash
# 1. Clone the repository
git clone https://github.com/aghamohammadrafipardis-tech/pardis-site.git

# 2. Enter the folder
cd pardis-site

# 3. Start a local server
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.
(You can also open `index.html` directly, but a local server is closer to the real hosting.)

## 🚢 Deployment

The site is deployed with **GitHub Pages**:

1. Push your changes to the main branch.
2. Go to **Settings → Pages** in the repository.
3. Choose the branch and root folder as the source.
4. Wait a minute; the site is published at
   `https://aghamohammadrafipardis-tech.github.io/pardis-site/`

## 🔧 Customization

- ✍️ **Text and content:** edit the relevant `.html` page.
- ➕ **Add a project:** add a new card on `projects.html` (and on the home page if featured).
- 🎨 **Colors and theme:** change the CSS variables in [your CSS file].
- 📚 **Add a learning path:** create a new page inside `courses/` and link it from `courses.html`.

## 🗺️ Roadmap

- [ ] 🌐 English version of the site with a language switcher
- [ ] 🩻 A medical computer vision project (e.g. image classification) in the featured section
- [ ] 🔗 Direct GitHub and demo links on every project card
- [ ] 📄 Downloadable PDF resume
- [ ] 🏅 Certificates section (Kaggle, Faradars, etc.)
- [ ] 🖼️ Open Graph preview image and favicon
- [ ] 📬 Working contact form
- [ ] 📈 Lighthouse performance and accessibility audit

## 📬 Contact

- 📧 **Email:** aghamohammadrafipardis@gmail.com
- 🐙 **GitHub:** [@aghamohammadrafipardis-tech](https://github.com/aghamohammadrafipardis-tech)
- 💼 **LinkedIn:** [pardis-aghamohammadrafi](https://www.linkedin.com/in/pardis-aghamohammadrafi)

Feedback and suggestions are welcome: open an issue or send me a message. 🙌

## 📜 License

© 2026 Pardis Aghamohammadrafi. All rights reserved.
[Or choose a license such as MIT if you want others to reuse the code.]

---
