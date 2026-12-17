# LearnLoop — Smart Study & Quiz Application

A clean, responsive, student-focused Study & Quiz Web Application (**LearnLoop**) built with HTML5, CSS3, Vanilla JavaScript, and browser `LocalStorage`.

## Features

- **Midnight Aurora Design**
  - Softer dark slate (`#182235`), elevated card (`#222f46`), cyan (`#22d3ee`), and emerald (`#34d399`) palette designed for comfortable, focused study sessions.
- **Sign In & Personal Study Decks**
  - Client-side **Sign In** and **Create Account** modal with input validation, show/hide password toggle, **Demo Student** quick sign-in, and **Sign Out**.
  - Stores separate LearnLoops and learning progress per signed-in user in `LocalStorage` and personalizes the Dashboard greeting.
- **Dashboard Overview**
  - Displays Total LearnLoops, Cards Reviewed, Cards Remaining, and an animated Learning Progress bar.
  - Quick navigation to **Start Learning** or **Manage LearnLoops**, plus a **Reset Progress** option.
- **Interactive Learning Mode**
  - Displays one LearnLoop card at a time with a smooth 3D card-flip animation (`Show Answer` / `Hide Answer`).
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
│   └── script.js
├── assets/
│   └── logo.svg
└── README.md
```

## Running Locally

1. Clone or open the `CodeAlpha_flashcard` folder.
2. Open `index.html` directly in any modern web browser (or serve the folder with a static server such as VS Code Live Server or `npx serve`).
