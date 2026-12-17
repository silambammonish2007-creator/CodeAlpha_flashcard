/**
 * CodeAlpha Flashcard Quiz Application
 * Pure HTML5, CSS3, Vanilla JS + LocalStorage (Themes + Client-Side Sign In)
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    CARDS: "codealpha_flashcards_v1",
    REVIEWED: "codealpha_flashcards_reviewed_v1",
    INITIALIZED: "codealpha_flashcards_init_v1",
    THEME: "codealpha_flashcards_theme_v1",
    USERS: "codealpha_flashcards_users_v1",
    SESSION: "codealpha_flashcards_session_v1",
  };

  const VALID_THEMES = {
    midnight: "Midnight",
    daylight: "Daylight",
    forest: "Forest",
  };

  const SAMPLE_FLASHCARDS = [
    {
      question: "What does semantic HTML mean, and why is it important?",
      answer:
        "Semantic HTML uses elements like <header>, <main>, <article>, and <footer> that clearly describe their meaning to browsers, search engines, and assistive technologies.",
    },
    {
      question: "What is the difference between let, const, and var in JavaScript?",
      answer:
        "let and const are block-scoped (const cannot be reassigned), whereas var is function-scoped and hoisted with an initial value of undefined.",
    },
    {
      question: "How does CSS Flexbox justify-content differ from align-items?",
      answer:
        "justify-content aligns flex items along the main axis (horizontal by default), while align-items aligns them along the cross axis (vertical by default).",
    },
    {
      question: "What is browser LocalStorage and how much data can it typically hold?",
      answer:
        "LocalStorage is a Web Storage API that persists key-value string pairs across browser sessions with no expiration, typically offering around 5 MB per origin.",
    },
    {
      question: "What is the time complexity of binary search on a sorted array?",
      answer:
        "O(log n), because the search interval is cut in half on every comparison.",
    },
    {
      question: "What does HTTP status code 404 indicate?",
      answer:
        "404 Not Found indicates that the server could not find the requested resource at the given URL.",
    },
  ];

  // Application State
  const state = {
    cards: [],
    studyOrder: [],
    reviewedIds: new Set(),
    currentIndex: 0,
    isFlipped: false,
    activeView: "dashboard",
    searchQuery: "",
    editingId: null,
    confirmAction: null,
    theme: "midnight",
    currentUser: null,
    authMode: "signin",
  };

  // DOM References
  const dom = {
    navButtons: document.querySelectorAll(".nav__btn"),
    brandHomeLink: document.getElementById("brand-home-link"),
    themeButtons: document.querySelectorAll(".theme-btn"),
    views: {
      dashboard: document.getElementById("dashboard-section"),
      learn: document.getElementById("learn-section"),
      manage: document.getElementById("manage-section"),
    },

    // Auth Navbar & Hero
    btnOpenSignIn: document.getElementById("btn-open-signin"),
    btnHeroSignIn: document.getElementById("btn-hero-signin"),
    userPill: document.getElementById("user-pill"),
    userAvatar: document.getElementById("user-avatar"),
    userDisplayName: document.getElementById("user-display-name"),
    btnSignOut: document.getElementById("btn-signout"),
    heroAccountBadge: document.getElementById("hero-account-badge"),
    dashboardHeading: document.getElementById("dashboard-heading"),

    // Dashboard
    statTotal: document.getElementById("stat-total"),
    statReviewed: document.getElementById("stat-reviewed"),
    statRemaining: document.getElementById("stat-remaining"),
    statProgressPercent: document.getElementById("stat-progress-percent"),
    progressSummaryText: document.getElementById("progress-summary-text"),
    dashboardProgressBar: document.getElementById("dashboard-progress-bar"),
    dashboardProgressFill: document.getElementById("dashboard-progress-fill"),
    btnStartLearning: document.getElementById("btn-start-learning"),
    btnManageCards: document.getElementById("btn-manage-cards"),
    btnResetProgress: document.getElementById("btn-reset-progress"),

    // Learn
    learnToolbar: document.getElementById("learn-toolbar"),
    learnWorkspace: document.getElementById("learn-workspace"),
    learnEmptyState: document.getElementById("learn-empty-state"),
    learnCardCounter: document.getElementById("learn-card-counter"),
    learnReviewedLabel: document.getElementById("learn-reviewed-label"),
    learnProgressFill: document.getElementById("learn-progress-fill"),
    sessionCompleteBanner: document.getElementById("session-complete-banner"),
    completionMessageText: document.getElementById("completion-message-text"),
    flashcardCard: document.getElementById("flashcard-card"),
    cardQuestionText: document.getElementById("card-question-text"),
    cardAnswerText: document.getElementById("card-answer-text"),
    cardStatusFront: document.getElementById("card-status-front"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnToggleAnswer: document.getElementById("btn-toggle-answer"),
    btnToggleAnswerLabel: document.getElementById("btn-toggle-answer-label"),
    btnShuffle: document.getElementById("btn-shuffle"),
    btnRestart: document.getElementById("btn-restart"),
    btnCompleteRestart: document.getElementById("btn-complete-restart"),
    btnCompleteDashboard: document.getElementById("btn-complete-dashboard"),
    btnLearnGoManage: document.getElementById("btn-learn-go-manage"),
    btnLearnLoadSamples: document.getElementById("btn-learn-load-samples"),

    // Manage
    manageTotalBadge: document.getElementById("manage-total-badge"),
    addForm: document.getElementById("add-flashcard-form"),
    addQuestionInput: document.getElementById("add-question-input"),
    addAnswerInput: document.getElementById("add-answer-input"),
    addQuestionError: document.getElementById("add-question-error"),
    addAnswerError: document.getElementById("add-answer-error"),
    btnClearAddForm: document.getElementById("btn-clear-add-form"),
    searchInput: document.getElementById("search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    manageCountLabel: document.getElementById("manage-count-label"),
    flashcardsList: document.getElementById("flashcards-list"),
    manageEmptyState: document.getElementById("manage-empty-state"),
    manageSearchEmpty: document.getElementById("manage-search-empty"),
    btnManageLoadSamples: document.getElementById("btn-manage-load-samples"),
    btnResetSearch: document.getElementById("btn-reset-search"),

    // Auth Modal
    authModal: document.getElementById("auth-modal"),
    authModalTitle: document.getElementById("auth-modal-title"),
    authModalSubtitle: document.getElementById("auth-modal-subtitle"),
    btnCloseAuthModal: document.getElementById("btn-close-auth-modal"),
    tabSignIn: document.getElementById("tab-signin"),
    tabSignUp: document.getElementById("tab-signup"),
    authForm: document.getElementById("auth-form"),
    authNameGroup: document.getElementById("auth-name-group"),
    authNameInput: document.getElementById("auth-name-input"),
    authEmailInput: document.getElementById("auth-email-input"),
    authPasswordInput: document.getElementById("auth-password-input"),
    authNameError: document.getElementById("auth-name-error"),
    authEmailError: document.getElementById("auth-email-error"),
    authPasswordError: document.getElementById("auth-password-error"),
    authFormError: document.getElementById("auth-form-error"),
    btnTogglePassword: document.getElementById("btn-toggle-password"),
    btnAuthSubmit: document.getElementById("btn-auth-submit"),
    btnDemoSignIn: document.getElementById("btn-demo-signin"),

    // Edit Modal
    editModal: document.getElementById("edit-modal"),
    editForm: document.getElementById("edit-flashcard-form"),
    editQuestionInput: document.getElementById("edit-question-input"),
    editAnswerInput: document.getElementById("edit-answer-input"),
    editQuestionError: document.getElementById("edit-question-error"),
    editAnswerError: document.getElementById("edit-answer-error"),
    btnCloseEditModal: document.getElementById("btn-close-edit-modal"),
    btnCancelEdit: document.getElementById("btn-cancel-edit"),

    // Confirm Modal
    confirmModal: document.getElementById("confirm-modal"),
    confirmModalTitle: document.getElementById("confirm-modal-title"),
    confirmModalMessage: document.getElementById("confirm-modal-message"),
    btnCloseConfirmModal: document.getElementById("btn-close-confirm-modal"),
    btnConfirmCancel: document.getElementById("btn-confirm-cancel"),
    btnConfirmAccept: document.getElementById("btn-confirm-accept"),

    // Toast
    toastContainer: document.getElementById("toast-container"),
  };

  /* ==========================================================================
     Utilities & Scoped Storage
     ========================================================================== */

  function generateId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return "fc_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function createSampleRecords() {
    const now = Date.now();
    return SAMPLE_FLASHCARDS.map((item, idx) => ({
      id: generateId(),
      question: item.question,
      answer: item.answer,
      createdAt: now + idx,
      updatedAt: now + idx,
    }));
  }

  function scopedKey(baseKey) {
    if (state.currentUser && state.currentUser.email) {
      return `${baseKey}::${state.currentUser.email.toLowerCase()}`;
    }
    return baseKey;
  }

  function saveCardsToStorage() {
    try {
      localStorage.setItem(scopedKey(STORAGE_KEYS.CARDS), JSON.stringify(state.cards));
      localStorage.setItem(scopedKey(STORAGE_KEYS.INITIALIZED), "true");
    } catch (error) {
      showToast("Unable to save flashcards to LocalStorage.", "warning");
    }
  }

  function saveReviewedToStorage() {
    try {
      localStorage.setItem(
        scopedKey(STORAGE_KEYS.REVIEWED),
        JSON.stringify(Array.from(state.reviewedIds))
      );
    } catch (error) {
      showToast("Unable to save learning progress to LocalStorage.", "warning");
    }
  }

  function loadDeckFromStorage() {
    const initKey = scopedKey(STORAGE_KEYS.INITIALIZED);
    const cardsKey = scopedKey(STORAGE_KEYS.CARDS);
    const reviewedKey = scopedKey(STORAGE_KEYS.REVIEWED);

    let initialized = false;
    try {
      initialized = localStorage.getItem(initKey) === "true";
    } catch (error) {
      initialized = false;
    }

    if (!initialized) {
      state.cards = createSampleRecords();
      state.reviewedIds = new Set();
      saveCardsToStorage();
      saveReviewedToStorage();
    } else {
      try {
        const rawCards = localStorage.getItem(cardsKey);
        const parsedCards = rawCards ? JSON.parse(rawCards) : [];
        if (Array.isArray(parsedCards)) {
          state.cards = parsedCards.filter(
            (card) =>
              card &&
              typeof card.id === "string" &&
              typeof card.question === "string" &&
              typeof card.answer === "string" &&
              card.question.trim().length > 0 &&
              card.answer.trim().length > 0
          );
        } else {
          state.cards = [];
        }
      } catch (error) {
        state.cards = [];
      }

      try {
        const rawReviewed = localStorage.getItem(reviewedKey);
        const parsedReviewed = rawReviewed ? JSON.parse(rawReviewed) : [];
        const validIds = new Set(state.cards.map((c) => c.id));
        if (Array.isArray(parsedReviewed)) {
          state.reviewedIds = new Set(
            parsedReviewed.filter((id) => typeof id === "string" && validIds.has(id))
          );
        } else {
          state.reviewedIds = new Set();
        }
      } catch (error) {
        state.reviewedIds = new Set();
      }
    }

    state.studyOrder = state.cards.map((c) => c.id);
    state.currentIndex = 0;
    state.isFlipped = false;
    state.searchQuery = "";
    if (dom.searchInput) dom.searchInput.value = "";
  }

  function getCardById(id) {
    return state.cards.find((card) => card.id === id) || null;
  }

  function syncReviewedWithCards() {
    const validIds = new Set(state.cards.map((c) => c.id));
    let changed = false;
    state.reviewedIds.forEach((id) => {
      if (!validIds.has(id)) {
        state.reviewedIds.delete(id);
        changed = true;
      }
    });
    if (changed) {
      saveReviewedToStorage();
    }
  }

  function showToast(message, variant = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast--${variant}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 180ms ease, transform 180ms ease";
      setTimeout(() => {
        toast.remove();
      }, 200);
    }, 2800);
  }

  /* ==========================================================================
     Theme Management
     ========================================================================== */

  function applyTheme(themeName, announce = false) {
    const resolved = VALID_THEMES[themeName] ? themeName : "midnight";
    state.theme = resolved;
    document.documentElement.setAttribute("data-theme", resolved);

    dom.themeButtons.forEach((btn) => {
      const isSelected = btn.dataset.themeChoice === resolved;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      localStorage.setItem(STORAGE_KEYS.THEME, resolved);
    } catch (error) {
      // Ignore storage write error for theme
    }

    if (announce) {
      showToast(`${VALID_THEMES[resolved]} theme applied.`, "info");
    }
  }

  function loadSavedTheme() {
    let saved = "midnight";
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      if (stored && VALID_THEMES[stored]) {
        saved = stored;
      }
    } catch (error) {
      saved = "midnight";
    }
    applyTheme(saved, false);
  }

  /* ==========================================================================
     Client-Side Sign In / Account Management
     ========================================================================== */

  function getStoredUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USERS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveStoredUsers(users) {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (error) {
      showToast("Unable to save account to LocalStorage.", "warning");
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed.email === "string" && typeof parsed.name === "string") {
        state.currentUser = parsed;
      } else {
        state.currentUser = null;
      }
    } catch (error) {
      state.currentUser = null;
    }
  }

  function saveSession(user) {
    state.currentUser = user;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
      }
    } catch (error) {
      // Ignore session storage errors
    }
  }

  function renderAuthUI() {
    const user = state.currentUser;
    if (user) {
      const firstName = user.name.trim().split(/\s+/)[0] || user.name;
      dom.btnOpenSignIn.hidden = true;
      dom.btnHeroSignIn.hidden = true;
      dom.userPill.hidden = false;
      dom.userDisplayName.textContent = firstName;
      dom.userAvatar.textContent = firstName.charAt(0).toUpperCase();
      dom.heroAccountBadge.textContent = `Signed in · ${user.email}`;
      dom.dashboardHeading.textContent = `Welcome back, ${firstName}!`;
    } else {
      dom.btnOpenSignIn.hidden = false;
      dom.btnHeroSignIn.hidden = false;
      dom.userPill.hidden = true;
      dom.heroAccountBadge.textContent = "Flashcard Quiz App";
      dom.dashboardHeading.textContent = "Welcome to Flashcard";
    }
  }

  function clearAuthErrors() {
    [
      [dom.authNameInput, dom.authNameError],
      [dom.authEmailInput, dom.authEmailError],
      [dom.authPasswordInput, dom.authPasswordError],
    ].forEach(([input, err]) => {
      input.classList.remove("is-invalid");
      err.textContent = "";
      err.hidden = true;
    });
    dom.authFormError.textContent = "";
    dom.authFormError.hidden = true;
  }

  function setAuthMode(mode) {
    state.authMode = mode === "signup" ? "signup" : "signin";
    const isSignUp = state.authMode === "signup";

    dom.tabSignIn.classList.toggle("is-active", !isSignUp);
    dom.tabSignIn.setAttribute("aria-selected", String(!isSignUp));
    dom.tabSignUp.classList.toggle("is-active", isSignUp);
    dom.tabSignUp.setAttribute("aria-selected", String(isSignUp));

    dom.authNameGroup.hidden = !isSignUp;
    dom.authModalTitle.textContent = isSignUp ? "Create Your Account" : "Sign In to Flashcard";
    dom.authModalSubtitle.textContent = isSignUp
      ? "Save a personal study deck and track progress across sessions."
      : "Access your personal deck and track your progress.";
    dom.btnAuthSubmit.textContent = isSignUp ? "Create Account" : "Sign In";
    dom.authPasswordInput.setAttribute(
      "autocomplete",
      isSignUp ? "new-password" : "current-password"
    );
    clearAuthErrors();
  }

  function openAuthModal(mode = "signin") {
    dom.authForm.reset();
    dom.authPasswordInput.type = "password";
    dom.btnTogglePassword.setAttribute("aria-label", "Show password");
    setAuthMode(mode);
    dom.authModal.hidden = false;
    if (mode === "signup") {
      dom.authNameInput.focus();
    } else {
      dom.authEmailInput.focus();
    }
  }

  function closeAuthModal() {
    dom.authModal.hidden = true;
    clearAuthErrors();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function completeSignIn(user, message) {
    saveSession({ name: user.name, email: user.email });
    closeAuthModal();
    loadDeckFromStorage();
    renderAuthUI();
    renderDashboard();
    renderManageView();
    renderLearnView();
    showToast(message, "success");
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    clearAuthErrors();

    const isSignUp = state.authMode === "signup";
    const name = dom.authNameInput.value.trim();
    const email = dom.authEmailInput.value.trim().toLowerCase();
    const password = dom.authPasswordInput.value;

    let valid = true;

    if (isSignUp && name.length < 2) {
      dom.authNameInput.classList.add("is-invalid");
      dom.authNameError.textContent = "Please enter your name (at least 2 characters).";
      dom.authNameError.hidden = false;
      valid = false;
    }

    if (!isValidEmail(email)) {
      dom.authEmailInput.classList.add("is-invalid");
      dom.authEmailError.textContent = "Please enter a valid email address.";
      dom.authEmailError.hidden = false;
      valid = false;
    }

    if (!password || (isSignUp && password.length < 6)) {
      dom.authPasswordInput.classList.add("is-invalid");
      dom.authPasswordError.textContent = isSignUp
        ? "Password must be at least 6 characters."
        : "Please enter your password.";
      dom.authPasswordError.hidden = false;
      valid = false;
    }

    if (!valid) return;

    const users = getStoredUsers();

    if (isSignUp) {
      const existing = users.find((u) => u.email.toLowerCase() === email);
      if (existing) {
        dom.authFormError.textContent =
          "An account with this email already exists. Switch to Sign In.";
        dom.authFormError.hidden = false;
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      saveStoredUsers(users);
      completeSignIn(newUser, `Account created! Welcome, ${name}.`);
      return;
    }

    const matched = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );
    if (!matched) {
      dom.authFormError.textContent = "Invalid email or password. Try creating an account or Demo Sign In.";
      dom.authFormError.hidden = false;
      return;
    }

    completeSignIn(matched, `Signed in as ${matched.name}.`);
  }

  function handleDemoSignIn() {
    const demoUser = {
      name: "Alex Student",
      email: "alex.student@flashcard.app",
    };
    completeSignIn(demoUser, "Signed in as Alex Student.");
  }

  function handleSignOut() {
    saveSession(null);
    loadDeckFromStorage();
    renderAuthUI();
    renderDashboard();
    renderManageView();
    renderLearnView();
    showToast("Signed out. Switched to Guest deck.", "info");
  }

  /* ==========================================================================
     Navigation
     ========================================================================== */

  function switchView(viewName) {
    if (!dom.views[viewName]) return;
    state.activeView = viewName;

    Object.entries(dom.views).forEach(([name, section]) => {
      const isTarget = name === viewName;
      section.hidden = !isTarget;
      section.classList.toggle("is-active", isTarget);
    });

    dom.navButtons.forEach((btn) => {
      const isTarget = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", isTarget);
      if (isTarget) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (viewName === "learn") {
      renderLearnView();
    } else if (viewName === "manage") {
      renderManageView();
    } else {
      renderDashboard();
    }
  }

  /* ==========================================================================
     Dashboard Rendering
     ========================================================================== */

  function renderDashboard() {
    syncReviewedWithCards();
    const total = state.cards.length;
    const reviewed = state.reviewedIds.size;
    const remaining = Math.max(0, total - reviewed);
    const percent = total > 0 ? Math.round((reviewed / total) * 100) : 0;

    dom.statTotal.textContent = String(total);
    dom.statReviewed.textContent = String(reviewed);
    dom.statRemaining.textContent = String(remaining);
    dom.statProgressPercent.textContent = `${percent}%`;
    dom.progressSummaryText.textContent =
      total === 0
        ? "No flashcards in your deck yet"
        : `${reviewed} of ${total} ${total === 1 ? "card" : "cards"} reviewed`;

    dom.dashboardProgressFill.style.width = `${percent}%`;
    dom.dashboardProgressBar.setAttribute("aria-valuenow", String(percent));
    dom.btnResetProgress.disabled = reviewed === 0;
  }

  /* ==========================================================================
     Learn View Rendering & Controls
     ========================================================================== */

  function renderLearnView() {
    syncReviewedWithCards();
    const total = state.studyOrder.length;

    if (total === 0) {
      dom.learnWorkspace.hidden = true;
      dom.learnToolbar.hidden = true;
      dom.learnEmptyState.hidden = false;
      return;
    }

    dom.learnWorkspace.hidden = false;
    dom.learnToolbar.hidden = false;
    dom.learnEmptyState.hidden = true;

    if (state.currentIndex >= total) {
      state.currentIndex = total - 1;
    }
    if (state.currentIndex < 0) {
      state.currentIndex = 0;
    }

    const currentCardId = state.studyOrder[state.currentIndex];
    const currentCard = getCardById(currentCardId);
    if (!currentCard) {
      state.studyOrder = state.cards.map((c) => c.id);
      state.currentIndex = 0;
      return renderLearnView();
    }

    const reviewedCount = state.reviewedIds.size;
    const progressPercent = Math.round((reviewedCount / total) * 100);
    const isCardReviewed = state.reviewedIds.has(currentCard.id);

    dom.learnCardCounter.textContent = `Card ${state.currentIndex + 1} of ${total}`;
    dom.learnReviewedLabel.textContent = `${reviewedCount} / ${total} reviewed`;
    dom.learnProgressFill.style.width = `${progressPercent}%`;

    dom.cardQuestionText.textContent = currentCard.question;
    dom.cardAnswerText.textContent = currentCard.answer;

    dom.cardStatusFront.textContent = isCardReviewed ? "Reviewed" : "Unreviewed";
    dom.cardStatusFront.classList.toggle("is-reviewed", isCardReviewed);

    dom.flashcardCard.classList.toggle("is-flipped", state.isFlipped);
    dom.btnToggleAnswerLabel.textContent = state.isFlipped ? "Hide Answer" : "Show Answer";

    dom.btnPrev.disabled = state.currentIndex === 0;
    dom.btnNext.disabled = state.currentIndex === total - 1;
    dom.btnShuffle.disabled = total < 2;

    const allReviewed = total > 0 && reviewedCount === total;
    dom.sessionCompleteBanner.hidden = !allReviewed;
    if (allReviewed) {
      dom.completionMessageText.textContent = `Great job! You have reviewed all ${total} ${
        total === 1 ? "flashcard" : "flashcards"
      } in this deck.`;
    }
  }

  function toggleCardFlip() {
    if (state.studyOrder.length === 0) return;

    state.isFlipped = !state.isFlipped;

    if (state.isFlipped) {
      const currentCardId = state.studyOrder[state.currentIndex];
      if (currentCardId && !state.reviewedIds.has(currentCardId)) {
        state.reviewedIds.add(currentCardId);
        saveReviewedToStorage();
        renderDashboard();
      }
    }

    renderLearnView();
  }

  function goToPreviousCard() {
    if (state.currentIndex <= 0) return;
    state.currentIndex -= 1;
    state.isFlipped = false;
    renderLearnView();
  }

  function goToNextCard() {
    if (state.currentIndex >= state.studyOrder.length - 1) return;
    state.currentIndex += 1;
    state.isFlipped = false;
    renderLearnView();
  }

  function shuffleDeck() {
    if (state.studyOrder.length < 2) return;
    const shuffled = [...state.studyOrder];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    state.studyOrder = shuffled;
    state.currentIndex = 0;
    state.isFlipped = false;
    renderLearnView();
    showToast("Flashcards shuffled.", "info");
  }

  function restartSession() {
    if (state.studyOrder.length === 0) return;
    state.currentIndex = 0;
    state.isFlipped = false;
    state.reviewedIds.clear();
    saveReviewedToStorage();
    renderDashboard();
    renderLearnView();
    showToast("Learning session restarted.", "info");
  }

  /* ==========================================================================
     Manage View Rendering & CRUD
     ========================================================================== */

  function createSvgIcon(paths) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    paths.forEach((def) => {
      const el = document.createElementNS(svgNS, def.tag);
      Object.entries(def.attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  }

  function renderManageView() {
    const total = state.cards.length;
    const query = state.searchQuery.trim().toLowerCase();

    dom.manageTotalBadge.textContent = `${total} ${total === 1 ? "card" : "cards"}`;
    dom.btnClearSearch.hidden = state.searchQuery.length === 0;

    const filteredCards = query
      ? state.cards.filter(
          (card) =>
            card.question.toLowerCase().includes(query) ||
            card.answer.toLowerCase().includes(query)
        )
      : state.cards;

    dom.flashcardsList.innerHTML = "";

    if (total === 0) {
      dom.manageCountLabel.textContent = "Showing 0 flashcards";
      dom.manageEmptyState.hidden = false;
      dom.manageSearchEmpty.hidden = true;
      return;
    }

    dom.manageEmptyState.hidden = true;

    if (filteredCards.length === 0) {
      dom.manageCountLabel.textContent = `Showing 0 of ${total} flashcards`;
      dom.manageSearchEmpty.hidden = false;
      return;
    }

    dom.manageSearchEmpty.hidden = true;
    dom.manageCountLabel.textContent = query
      ? `Showing ${filteredCards.length} of ${total} ${total === 1 ? "flashcard" : "flashcards"}`
      : `Showing ${total} ${total === 1 ? "flashcard" : "flashcards"}`;

    const fragment = document.createDocumentFragment();

    filteredCards.forEach((card, index) => {
      const item = document.createElement("article");
      item.className = "manage-card";

      const top = document.createElement("div");
      top.className = "manage-card__top";

      const meta = document.createElement("div");
      meta.className = "manage-card__meta";

      const indexLabel = document.createElement("span");
      indexLabel.className = "manage-card__index";
      indexLabel.textContent = `#${index + 1}`;
      meta.appendChild(indexLabel);

      if (state.reviewedIds.has(card.id)) {
        const reviewedPill = document.createElement("span");
        reviewedPill.className = "card-status-badge is-reviewed";
        reviewedPill.textContent = "Reviewed";
        meta.appendChild(reviewedPill);
      }

      const actions = document.createElement("div");
      actions.className = "manage-card__actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "icon-btn";
      editBtn.setAttribute("aria-label", `Edit flashcard ${index + 1}`);
      editBtn.title = "Edit flashcard";
      editBtn.appendChild(
        createSvgIcon([
          { tag: "path", attrs: { d: "M12 20h9" } },
          { tag: "path", attrs: { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" } },
        ])
      );
      editBtn.addEventListener("click", () => openEditModal(card.id));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "icon-btn icon-btn--danger";
      deleteBtn.setAttribute("aria-label", `Delete flashcard ${index + 1}`);
      deleteBtn.title = "Delete flashcard";
      deleteBtn.appendChild(
        createSvgIcon([
          { tag: "polyline", attrs: { points: "3 6 5 6 21 6" } },
          { tag: "path", attrs: { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" } },
        ])
      );
      deleteBtn.addEventListener("click", () => requestDeleteCard(card.id));

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      top.appendChild(meta);
      top.appendChild(actions);

      const qEl = document.createElement("p");
      qEl.className = "manage-card__question";
      qEl.textContent = card.question;

      const aEl = document.createElement("p");
      aEl.className = "manage-card__answer";
      aEl.textContent = card.answer;

      item.appendChild(top);
      item.appendChild(qEl);
      item.appendChild(aEl);
      fragment.appendChild(item);
    });

    dom.flashcardsList.appendChild(fragment);
  }

  function clearValidationErrors(qInput, aInput, qErr, aErr) {
    qInput.classList.remove("is-invalid");
    aInput.classList.remove("is-invalid");
    qErr.textContent = "";
    qErr.hidden = true;
    aErr.textContent = "";
    aErr.hidden = true;
  }

  function validateFields(qInput, aInput, qErr, aErr) {
    clearValidationErrors(qInput, aInput, qErr, aErr);
    const question = qInput.value.trim();
    const answer = aInput.value.trim();
    let valid = true;

    if (!question) {
      qInput.classList.add("is-invalid");
      qErr.textContent = "Please enter a question.";
      qErr.hidden = false;
      valid = false;
    }

    if (!answer) {
      aInput.classList.add("is-invalid");
      aErr.textContent = "Please enter an answer.";
      aErr.hidden = false;
      valid = false;
    }

    if (!valid) {
      if (!question) {
        qInput.focus();
      } else {
        aInput.focus();
      }
      return null;
    }

    return { question, answer };
  }

  function handleAddFlashcard(event) {
    event.preventDefault();
    const validated = validateFields(
      dom.addQuestionInput,
      dom.addAnswerInput,
      dom.addQuestionError,
      dom.addAnswerError
    );
    if (!validated) return;

    const now = Date.now();
    const newCard = {
      id: generateId(),
      question: validated.question,
      answer: validated.answer,
      createdAt: now,
      updatedAt: now,
    };

    state.cards.unshift(newCard);
    state.studyOrder.push(newCard.id);
    saveCardsToStorage();

    dom.addForm.reset();
    clearValidationErrors(
      dom.addQuestionInput,
      dom.addAnswerInput,
      dom.addQuestionError,
      dom.addAnswerError
    );

    renderDashboard();
    renderManageView();
    showToast("Flashcard added successfully.", "success");
  }

  function openEditModal(cardId) {
    const card = getCardById(cardId);
    if (!card) return;

    state.editingId = cardId;
    dom.editQuestionInput.value = card.question;
    dom.editAnswerInput.value = card.answer;
    clearValidationErrors(
      dom.editQuestionInput,
      dom.editAnswerInput,
      dom.editQuestionError,
      dom.editAnswerError
    );

    dom.editModal.hidden = false;
    dom.editQuestionInput.focus();
  }

  function closeEditModal() {
    state.editingId = null;
    dom.editModal.hidden = true;
  }

  function handleEditFlashcard(event) {
    event.preventDefault();
    if (!state.editingId) return;

    const validated = validateFields(
      dom.editQuestionInput,
      dom.editAnswerInput,
      dom.editQuestionError,
      dom.editAnswerError
    );
    if (!validated) return;

    const target = getCardById(state.editingId);
    if (!target) {
      closeEditModal();
      return;
    }

    target.question = validated.question;
    target.answer = validated.answer;
    target.updatedAt = Date.now();

    saveCardsToStorage();
    closeEditModal();
    renderDashboard();
    renderManageView();
    if (state.activeView === "learn") {
      renderLearnView();
    }
    showToast("Flashcard updated.", "success");
  }

  function openConfirmModal({ title, message, confirmLabel, onConfirm }) {
    dom.confirmModalTitle.textContent = title;
    dom.confirmModalMessage.textContent = message;
    dom.btnConfirmAccept.textContent = confirmLabel;
    state.confirmAction = onConfirm;
    dom.confirmModal.hidden = false;
    dom.btnConfirmCancel.focus();
  }

  function closeConfirmModal() {
    state.confirmAction = null;
    dom.confirmModal.hidden = true;
  }

  function requestDeleteCard(cardId) {
    const card = getCardById(cardId);
    if (!card) return;

    const snippet =
      card.question.length > 80 ? card.question.slice(0, 77) + "..." : card.question;

    openConfirmModal({
      title: "Delete Flashcard?",
      message: `Are you sure you want to delete "${snippet}"? This action cannot be undone.`,
      confirmLabel: "Delete",
      onConfirm: () => {
        state.cards = state.cards.filter((c) => c.id !== cardId);
        state.studyOrder = state.studyOrder.filter((id) => id !== cardId);
        state.reviewedIds.delete(cardId);

        if (state.currentIndex >= state.studyOrder.length) {
          state.currentIndex = Math.max(0, state.studyOrder.length - 1);
        }
        state.isFlipped = false;

        saveCardsToStorage();
        saveReviewedToStorage();
        renderDashboard();
        renderManageView();
        if (state.activeView === "learn") {
          renderLearnView();
        }
        showToast("Flashcard deleted.", "info");
      },
    });
  }

  function requestResetProgress() {
    if (state.reviewedIds.size === 0) return;

    openConfirmModal({
      title: "Reset Learning Progress?",
      message:
        "This will mark all flashcards as unreviewed and reset your progress counter to 0%. Your flashcards will remain saved.",
      confirmLabel: "Reset Progress",
      onConfirm: () => {
        state.reviewedIds.clear();
        state.currentIndex = 0;
        state.isFlipped = false;
        saveReviewedToStorage();
        renderDashboard();
        if (state.activeView === "learn") {
          renderLearnView();
        }
        if (state.activeView === "manage") {
          renderManageView();
        }
        showToast("Learning progress has been reset.", "info");
      },
    });
  }

  function loadSampleCards() {
    const samples = createSampleRecords();
    state.cards = [...samples, ...state.cards];
    samples.forEach((card) => state.studyOrder.push(card.id));
    state.currentIndex = 0;
    state.isFlipped = false;
    saveCardsToStorage();
    renderDashboard();
    renderManageView();
    renderLearnView();
    showToast("Sample flashcards loaded.", "success");
  }

  /* ==========================================================================
     Event Listeners
     ========================================================================== */

  function bindEvents() {
    // Navigation
    dom.navButtons.forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    dom.brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("dashboard");
    });

    // Theme Switcher
    dom.themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice, true));
    });

    // Auth Modal & Actions
    dom.btnOpenSignIn.addEventListener("click", () => openAuthModal("signin"));
    dom.btnHeroSignIn.addEventListener("click", () => openAuthModal("signin"));
    dom.btnCloseAuthModal.addEventListener("click", closeAuthModal);
    dom.authModal.addEventListener("click", (e) => {
      if (e.target === dom.authModal) closeAuthModal();
    });
    dom.tabSignIn.addEventListener("click", () => setAuthMode("signin"));
    dom.tabSignUp.addEventListener("click", () => setAuthMode("signup"));
    dom.authForm.addEventListener("submit", handleAuthSubmit);
    dom.btnDemoSignIn.addEventListener("click", handleDemoSignIn);
    dom.btnSignOut.addEventListener("click", handleSignOut);
    dom.btnTogglePassword.addEventListener("click", () => {
      const show = dom.authPasswordInput.type === "password";
      dom.authPasswordInput.type = show ? "text" : "password";
      dom.btnTogglePassword.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });

    // Dashboard CTAs
    dom.btnStartLearning.addEventListener("click", () => switchView("learn"));
    dom.btnManageCards.addEventListener("click", () => switchView("manage"));
    dom.btnResetProgress.addEventListener("click", requestResetProgress);

    // Learn Controls
    dom.btnToggleAnswer.addEventListener("click", toggleCardFlip);
    dom.flashcardCard.addEventListener("click", toggleCardFlip);
    dom.flashcardCard.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleCardFlip();
      }
    });

    dom.btnPrev.addEventListener("click", goToPreviousCard);
    dom.btnNext.addEventListener("click", goToNextCard);
    dom.btnShuffle.addEventListener("click", shuffleDeck);
    dom.btnRestart.addEventListener("click", restartSession);

    dom.btnCompleteRestart.addEventListener("click", restartSession);
    dom.btnCompleteDashboard.addEventListener("click", () => switchView("dashboard"));
    dom.btnLearnGoManage.addEventListener("click", () => switchView("manage"));
    dom.btnLearnLoadSamples.addEventListener("click", loadSampleCards);

    // Global keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (!dom.authModal.hidden) {
        if (e.key === "Escape") closeAuthModal();
        return;
      }
      if (!dom.editModal.hidden) {
        if (e.key === "Escape") closeEditModal();
        return;
      }
      if (!dom.confirmModal.hidden) {
        if (e.key === "Escape") closeConfirmModal();
        return;
      }

      if (state.activeView !== "learn" || state.studyOrder.length === 0) return;
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPreviousCard();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNextCard();
      } else if (
        e.key === " " &&
        document.activeElement !== dom.flashcardCard &&
        document.activeElement !== dom.btnToggleAnswer
      ) {
        e.preventDefault();
        toggleCardFlip();
      }
    });

    // Manage Form & Search
    dom.addForm.addEventListener("submit", handleAddFlashcard);
    dom.btnClearAddForm.addEventListener("click", () => {
      dom.addForm.reset();
      clearValidationErrors(
        dom.addQuestionInput,
        dom.addAnswerInput,
        dom.addQuestionError,
        dom.addAnswerError
      );
      dom.addQuestionInput.focus();
    });

    dom.addQuestionInput.addEventListener("input", () => {
      if (dom.addQuestionInput.value.trim()) {
        dom.addQuestionInput.classList.remove("is-invalid");
        dom.addQuestionError.hidden = true;
      }
    });

    dom.addAnswerInput.addEventListener("input", () => {
      if (dom.addAnswerInput.value.trim()) {
        dom.addAnswerInput.classList.remove("is-invalid");
        dom.addAnswerError.hidden = true;
      }
    });

    dom.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderManageView();
    });

    const resetSearch = () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      renderManageView();
      dom.searchInput.focus();
    };

    dom.btnClearSearch.addEventListener("click", resetSearch);
    dom.btnResetSearch.addEventListener("click", resetSearch);
    dom.btnManageLoadSamples.addEventListener("click", loadSampleCards);

    // Edit Modal
    dom.editForm.addEventListener("submit", handleEditFlashcard);
    dom.btnCloseEditModal.addEventListener("click", closeEditModal);
    dom.btnCancelEdit.addEventListener("click", closeEditModal);
    dom.editModal.addEventListener("click", (e) => {
      if (e.target === dom.editModal) closeEditModal();
    });

    // Confirm Modal
    dom.btnCloseConfirmModal.addEventListener("click", closeConfirmModal);
    dom.btnConfirmCancel.addEventListener("click", closeConfirmModal);
    dom.btnConfirmAccept.addEventListener("click", () => {
      const action = state.confirmAction;
      closeConfirmModal();
      if (typeof action === "function") action();
    });
    dom.confirmModal.addEventListener("click", (e) => {
      if (e.target === dom.confirmModal) closeConfirmModal();
    });
  }

  /* ==========================================================================
     Bootstrap
     ========================================================================== */

  function init() {
    loadSavedTheme();
    loadSession();
    loadDeckFromStorage();
    bindEvents();
    renderAuthUI();
    renderDashboard();
    renderManageView();
    renderLearnView();
    switchView("dashboard");
  }

  init();
})();
