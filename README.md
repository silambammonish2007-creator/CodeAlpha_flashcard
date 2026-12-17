# Flashcard — Quiz Application

A clean, responsive, student-focused Flashcard Quiz Web Application built with HTML5, CSS3, Vanilla JavaScript, and browser `LocalStorage`.

## Features

- **Dashboard Overview**
  - Displays Total Flashcards, Cards Reviewed, Cards Remaining, and an animated Learning Progress bar.
  - Quick navigation to **Start Learning** or **Manage Flashcards**, plus a **Reset Progress** option.
  - Statistics automatically stay in sync whenever cards are added, edited, deleted, or reviewed.
- **Interactive Learning Mode**
  - Displays one flashcard at a time with a smooth 3D card-flip animation (`Show Answer` / `Hide Answer`).
  - Tracks current position (`Card X of Y`) and disables `Previous` on the first card and `Next` on the last card.
  - Automatically hides the answer when moving to another card.
  - Includes **Shuffle**, **Restart**, keyboard shortcuts (`Space` to flip, `←`/`→` to navigate), and a completion banner once all cards are reviewed.
- **Flashcard Management**
  - Add new flashcards with empty-field validation.
  - Edit existing questions and answers via modal dialog.
  - Delete flashcards with a confirmation prompt.
  - Real-time search across questions and answers, plus friendly empty states.
- **LocalStorage Persistence**
  - Automatically saves flashcards and reviewed progress in the browser.
  - Preloads a starter sample deck on first visit.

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
2. Open `index.html` directly in any modern web browser (or serve the folder with a static server such as VS Code Live Server or `python -m http.server`).
