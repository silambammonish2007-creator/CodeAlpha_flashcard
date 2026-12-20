# LearnLoop — Smart Study & Quiz Application

A clean, responsive, student-focused Study & Quiz Web Application (**LearnLoop**) built with HTML5, CSS3, Vanilla JavaScript, and browser `LocalStorage`.

## Features

- **Soft Pink, Lavender & Mint Design**
  - Dreamy pastel lavender (`#8b5cf6`), soft pink (`#fce7f3` / `#ec4899`), and fresh mint (`#d1fae5` / `#059669`) palette with extra-rounded cards and friendly icons.
- **Sign In Start Page & Modern EdTech Profile**
  - Starts on a dedicated **Sign In** / **Create Account** page with input validation, show/hide password toggle, **Demo Student** quick sign-in, and **Logout**.
  - Full **Student Profile** page featuring circular avatar upload/preview, profile completion indicator, 4 dynamic learning statistic cards, weekly activity bar chart, quiz performance donut & answer breakdown, 6 unlockable achievement badges, saved subject collections with **Continue Studying**, and account/notification preferences.
  - Stores separate LearnLoops, profiles, analytics, and learning progress per user in `LocalStorage`.
- **Dashboard Overview**
  - Displays Total LearnLoops, Cards Reviewed, Cards Remaining, and an animated Learning Progress bar.
  - Quick navigation to **Start Learning** or **Manage LearnLoops**, plus a **Reset Progress** option.
- **Interactive Learning Mode**
  - Displays one LearnLoop card at a time with a smooth 3D card-flip animation (`Show Answer` / `Hide Answer`).
  - Includes a **Your Answer** input with **Check Answer** validation so learners can type answers directly to each question, get instant feedback, and track accuracy on their Profile.
  - Tracks current position (`Card X of Y`) and disables `Previous` on the first card and `Next` on the last card.
  - Automatically hides the answer when moving to another card.
  - Includes **Shuffle**, **Restart**, keyboard shortcuts (`Space` to flip, `←`/`→` to navigate), and a completion banner once all cards are reviewed.
- **LearnLoop Management**
  - Add new LearnLoops with empty-field validation.
  - Edit existing questions and answers via modal dialog.
  - Delete LearnLoops with a confirmation prompt.
  - Real-time search across questions and answers, plus friendly empty states.

## Project Structure

```text
CodeAlpha_flashcard/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── c-cpp-questions.js
│   └── script.js
├── assets/
│   └── logo.svg
└── README.md
```

## Running Locally

1. Clone or open the `CodeAlpha_flashcard` folder.
2. Open `index.html` directly in any modern web browser (or serve the folder with a static server such as VS Code Live Server or `npx serve`).
