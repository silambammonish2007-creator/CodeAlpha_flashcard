/**
 * LearnLoop — Study & Quiz Application
 * Pure HTML5, CSS3, Vanilla JS + LocalStorage (Client-Side Sign In)
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    CARDS: "learnloop_cards_v1",
    REVIEWED: "learnloop_reviewed_v1",
    INITIALIZED: "learnloop_init_v1",
    C_CPP_PACK: "learnloop_c_cpp_pack_v1",
    USERS: "learnloop_users_v1",
    PROFILES: "learnloop_profiles_v1",
    ANALYTICS: "learnloop_analytics_v1",
    SESSION: "learnloop_session_v1",
  };

  const SAMPLE_LEARNLOOPS = [
    {
      category: "HTML & CSS",
      question: "What does semantic HTML mean, and why is it important?",
      answer:
        "Semantic HTML uses elements like <header>, <main>, <article>, and <footer> that clearly describe their meaning to browsers, search engines, and assistive technologies.",
    },
    {
      category: "JavaScript",
      question: "What is the difference between let, const, and var in JavaScript?",
      answer:
        "let and const are block-scoped (const cannot be reassigned), whereas var is function-scoped and hoisted with an initial value of undefined.",
    },
    {
      category: "HTML & CSS",
      question: "How does CSS Flexbox justify-content differ from align-items?",
      answer:
        "justify-content aligns flex items along the main axis (horizontal by default), while align-items aligns them along the cross axis (vertical by default).",
    },
    {
      category: "JavaScript",
      question: "What is browser LocalStorage and how much data can it typically hold?",
      answer:
        "LocalStorage is a Web Storage API that persists key-value string pairs across browser sessions with no expiration, typically offering around 5 MB per origin.",
    },
    {
      category: "CS & Networking",
      question: "What is the time complexity of binary search on a sorted array?",
      answer:
        "O(log n), because the search interval is cut in half on every comparison.",
    },
    {
      category: "CS & Networking",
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
    canShowAnswer: false,
    activeView: "dashboard",
    searchQuery: "",
    editingId: null,
    confirmAction: null,
    currentUser: null,
    authMode: "signin",
    analytics: {
      totalStudied: 0,
      quizzesCompleted: 0,
      correctChecks: 0,
      incorrectChecks: 0,
      dailyCounts: {},
      lastStudiedByCategory: {},
      completedSessionMarked: false,
    },
  };

  // DOM References
  const dom = {
    navButtons: document.querySelectorAll(".nav__btn"),
    brandHomeLink: document.getElementById("brand-home-link"),
    views: {
      dashboard: document.getElementById("dashboard-section"),
      learn: document.getElementById("learn-section"),
      manage: document.getElementById("manage-section"),
      profile: document.getElementById("profile-section"),
    },

    // Auth Start Page & App Shell
    authPage: document.getElementById("auth-page"),
    authPageTitle: document.getElementById("auth-page-title"),
    authPageSubtitle: document.getElementById("auth-page-subtitle"),
    appShell: document.getElementById("app-shell"),
    btnNavProfile: document.getElementById("btn-nav-profile"),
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
    learnloopCard: document.getElementById("learnloop-card"),
    cardQuestionText: document.getElementById("card-question-text"),
    cardAnswerText: document.getElementById("card-answer-text"),
    cardStatusFront: document.getElementById("card-status-front"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnToggleAnswer: document.getElementById("btn-toggle-answer"),
    btnToggleAnswerLabel: document.getElementById("btn-toggle-answer-label"),
    userAnswerForm: document.getElementById("user-answer-form"),
    userAnswerInput: document.getElementById("user-answer-input"),
    answerFeedback: document.getElementById("answer-feedback"),
    btnShuffle: document.getElementById("btn-shuffle"),
    btnRestart: document.getElementById("btn-restart"),
    btnCompleteRestart: document.getElementById("btn-complete-restart"),
    btnCompleteDashboard: document.getElementById("btn-complete-dashboard"),
    btnLearnGoManage: document.getElementById("btn-learn-go-manage"),
    btnLearnLoadSamples: document.getElementById("btn-learn-load-samples"),

    // Manage
    manageTotalBadge: document.getElementById("manage-total-badge"),
    addForm: document.getElementById("add-learnloop-form"),
    addQuestionInput: document.getElementById("add-question-input"),
    addAnswerInput: document.getElementById("add-answer-input"),
    addQuestionError: document.getElementById("add-question-error"),
    addAnswerError: document.getElementById("add-answer-error"),
    btnClearAddForm: document.getElementById("btn-clear-add-form"),
    searchInput: document.getElementById("search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    manageCountLabel: document.getElementById("manage-count-label"),
    learnloopsList: document.getElementById("learnloops-list"),
    manageEmptyState: document.getElementById("manage-empty-state"),
    manageSearchEmpty: document.getElementById("manage-search-empty"),
    btnManageLoadSamples: document.getElementById("btn-manage-load-samples"),
    btnResetSearch: document.getElementById("btn-reset-search"),

    // Auth Form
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

    // Profile View
    btnProfileEditJump: document.getElementById("btn-profile-edit-jump"),
    profileAccountBadge: document.getElementById("profile-account-badge"),
    profileAvatarLg: document.getElementById("profile-avatar-lg"),
    profileAvatarImg: document.getElementById("profile-avatar-img"),
    btnAvatarQuickUpload: document.getElementById("btn-avatar-quick-upload"),
    profileAvatarInput: document.getElementById("profile-avatar-input"),
    profileDisplayName: document.getElementById("profile-display-name"),
    profileDisplayEmail: document.getElementById("profile-display-email"),
    profileJoinedMeta: document.getElementById("profile-joined-meta"),
    profileCompletionPercent: document.getElementById("profile-completion-percent"),
    profileCompletionBar: document.getElementById("profile-completion-bar"),
    profileCompletionFill: document.getElementById("profile-completion-fill"),
    profileCompletionHint: document.getElementById("profile-completion-hint"),
    profileStatStudied: document.getElementById("profile-stat-studied"),
    profileStatQuizzes: document.getElementById("profile-stat-quizzes"),
    profileStatAccuracy: document.getElementById("profile-stat-accuracy"),
    profileStatStreak: document.getElementById("profile-stat-streak"),
    weeklyTotalPill: document.getElementById("weekly-total-pill"),
    weeklyActivityChart: document.getElementById("weekly-activity-chart"),
    profileDonutFill: document.getElementById("profile-donut-fill"),
    profileDonutPct: document.getElementById("profile-donut-pct"),
    profileDailyBar: document.getElementById("profile-daily-bar"),
    profileOverallProgressText: document.getElementById("profile-overall-progress-text"),
    profileOverallBar: document.getElementById("profile-overall-bar"),
    profileCorrectCount: document.getElementById("profile-correct-count"),
    profileIncorrectCount: document.getElementById("profile-incorrect-count"),
    achievementsCountPill: document.getElementById("achievements-count-pill"),
    profileBadgesGrid: document.getElementById("profile-badges-grid"),
    btnCollectionsManage: document.getElementById("btn-collections-manage"),
    profileCollectionsGrid: document.getElementById("profile-collections-grid"),
    profileSettingsPanel: document.getElementById("profile-settings-panel"),
    settingsAvatarInitials: document.getElementById("settings-avatar-initials"),
    settingsAvatarImg: document.getElementById("settings-avatar-img"),
    btnUploadAvatar: document.getElementById("btn-upload-avatar"),
    btnRemoveAvatar: document.getElementById("btn-remove-avatar"),
    profileForm: document.getElementById("profile-form"),
    profileNameInput: document.getElementById("profile-name-input"),
    profileRoleInput: document.getElementById("profile-role-input"),
    profileEmailInput: document.getElementById("profile-email-input"),
    profileGoalInput: document.getElementById("profile-goal-input"),
    profileTargetInput: document.getElementById("profile-target-input"),
    profileNameError: document.getElementById("profile-name-error"),
    profileEmailError: document.getElementById("profile-email-error"),
    profileTargetError: document.getElementById("profile-target-error"),
    btnResetProfileForm: document.getElementById("btn-reset-profile-form"),
    profileTargetBadge: document.getElementById("profile-target-badge"),
    profileGoalDisplay: document.getElementById("profile-goal-display"),
    profileDailyProgressText: document.getElementById("profile-daily-progress-text"),
    prefReminders: document.getElementById("pref-reminders"),
    prefAchievements: document.getElementById("pref-achievements"),
    prefHints: document.getElementById("pref-hints"),
    keyboardHint: document.querySelector(".keyboard-hint"),
    btnProfileResetProgress: document.getElementById("btn-profile-reset-progress"),
    btnProfileSignOut: document.getElementById("btn-profile-signout"),

    // Edit Modal
    editModal: document.getElementById("edit-modal"),
    editForm: document.getElementById("edit-learnloop-form"),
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

  function getStarterTemplates() {
    const cppList = Array.isArray(window.LEARNLOOP_C_CPP_QUESTIONS)
      ? window.LEARNLOOP_C_CPP_QUESTIONS
      : [];
    return [...SAMPLE_LEARNLOOPS, ...cppList];
  }

  function createSampleRecords() {
    const now = Date.now();
    return getStarterTemplates().map((item, idx) => ({
      id: generateId(),
      category: item.category || "General Study",
      question: item.question,
      answer: item.answer,
      createdAt: now + idx,
      updatedAt: now + idx,
    }));
  }

  function ensureCppPackSeeded() {
    const packKey = scopedKey(STORAGE_KEYS.C_CPP_PACK);
    try {
      if (localStorage.getItem(packKey) === "true") return;
    } catch (error) {
      return;
    }

    const cppList = Array.isArray(window.LEARNLOOP_C_CPP_QUESTIONS)
      ? window.LEARNLOOP_C_CPP_QUESTIONS
      : [];
    if (cppList.length === 0) return;

    const existingQuestions = new Set(
      state.cards.map((c) => c.question.trim().toLowerCase())
    );
    const now = Date.now();
    let added = 0;

    cppList.forEach((item, idx) => {
      const normalized = item.question.trim().toLowerCase();
      if (!existingQuestions.has(normalized)) {
        state.cards.push({
          id: generateId(),
          category: item.category || "C & C++",
          question: item.question,
          answer: item.answer,
          createdAt: now + idx,
          updatedAt: now + idx,
        });
        existingQuestions.add(normalized);
        added += 1;
      }
    });

    if (added > 0) {
      saveCardsToStorage();
    }
    try {
      localStorage.setItem(packKey, "true");
    } catch (error) {
      // Ignore storage write error
    }
  }

  function formatDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function loadAnalyticsFromStorage() {
    try {
      const raw = localStorage.getItem(scopedKey(STORAGE_KEYS.ANALYTICS));
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        state.analytics = {
          totalStudied: Number(parsed.totalStudied) || 0,
          quizzesCompleted: Number(parsed.quizzesCompleted) || 0,
          correctChecks: Number(parsed.correctChecks) || 0,
          incorrectChecks: Number(parsed.incorrectChecks) || 0,
          dailyCounts:
            parsed.dailyCounts && typeof parsed.dailyCounts === "object"
              ? parsed.dailyCounts
              : {},
          lastStudiedByCategory:
            parsed.lastStudiedByCategory &&
            typeof parsed.lastStudiedByCategory === "object"
              ? parsed.lastStudiedByCategory
              : {},
          completedSessionMarked: Boolean(parsed.completedSessionMarked),
        };
        return;
      }
    } catch (error) {
      // Fallback to defaults
    }
    state.analytics = {
      totalStudied: 0,
      quizzesCompleted: 0,
      dailyCounts: {},
      lastStudiedByCategory: {},
      completedSessionMarked: false,
    };
  }

  function saveAnalyticsToStorage() {
    try {
      localStorage.setItem(
        scopedKey(STORAGE_KEYS.ANALYTICS),
        JSON.stringify(state.analytics)
      );
    } catch (error) {
      // Ignore storage write errors
    }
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
      showToast("Unable to save LearnLoops to LocalStorage.", "warning");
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
      try {
        localStorage.setItem(scopedKey(STORAGE_KEYS.C_CPP_PACK), "true");
      } catch (error) {
        // Ignore storage write error
      }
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
      ensureCppPackSeeded();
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

  function getStoredProfiles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PROFILES);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function saveStoredProfiles(profiles) {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    } catch (error) {
      showToast("Unable to save profile to LocalStorage.", "warning");
    }
  }

  function buildUserRecord(user) {
    const email = user.email.toLowerCase();
    const profiles = getStoredProfiles();
    const saved = profiles[email] || {};
    const defaultPrefs = { reminders: true, achievements: true, hints: true };
    const savedPrefs =
      saved.preferences && typeof saved.preferences === "object"
        ? saved.preferences
        : user.preferences || {};

    return {
      name: saved.name || user.name,
      email,
      role: saved.role || user.role || (user.isDemo || saved.isDemo ? "Demo Student" : "Student Learner"),
      studyGoal: saved.studyGoal || user.studyGoal || "General Study & Active Recall",
      dailyTarget: Number(saved.dailyTarget) >= 1 ? Number(saved.dailyTarget) : 10,
      avatarDataUrl: typeof saved.avatarDataUrl === "string" ? saved.avatarDataUrl : user.avatarDataUrl || "",
      preferences: { ...defaultPrefs, ...savedPrefs },
      joinedAt: saved.joinedAt || user.joinedAt || Date.now(),
      isDemo: Boolean(user.isDemo || saved.isDemo),
    };
  }

  function persistUserProfile(user) {
    const email = user.email.toLowerCase();
    const profiles = getStoredProfiles();
    profiles[email] = {
      name: user.name,
      email,
      role: user.role,
      studyGoal: user.studyGoal,
      dailyTarget: user.dailyTarget,
      avatarDataUrl: user.avatarDataUrl || "",
      preferences: user.preferences || { reminders: true, achievements: true, hints: true },
      joinedAt: user.joinedAt,
      isDemo: user.isDemo,
    };
    saveStoredProfiles(profiles);

    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === email);
    if (idx !== -1) {
      users[idx].name = user.name;
      saveStoredUsers(users);
    }
  }

  function migrateUserEmail(oldEmail, newEmail) {
    const from = oldEmail.toLowerCase();
    const to = newEmail.toLowerCase();
    if (from === to) return;

    [
      STORAGE_KEYS.CARDS,
      STORAGE_KEYS.REVIEWED,
      STORAGE_KEYS.INITIALIZED,
      STORAGE_KEYS.ANALYTICS,
    ].forEach((base) => {
      try {
        const val = localStorage.getItem(`${base}::${from}`);
        if (val !== null) {
          localStorage.setItem(`${base}::${to}`, val);
          localStorage.removeItem(`${base}::${from}`);
        }
      } catch (error) {
        // Ignore storage migration errors
      }
    });

    const profiles = getStoredProfiles();
    if (profiles[from]) {
      profiles[to] = { ...profiles[from], email: to };
      delete profiles[from];
      saveStoredProfiles(profiles);
    }

    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === from);
    if (idx !== -1) {
      users[idx].email = to;
      saveStoredUsers(users);
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed.email === "string" && typeof parsed.name === "string") {
        state.currentUser = buildUserRecord(parsed);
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

  function getUserInitials(name) {
    const parts = (name || "S").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return (parts[0] || "S").charAt(0).toUpperCase();
  }

  function showAuthGate(mode = "signin") {
    dom.appShell.hidden = true;
    dom.authPage.hidden = false;
    dom.authForm.reset();
    dom.authPasswordInput.type = "password";
    dom.btnTogglePassword.setAttribute("aria-label", "Show password");
    setAuthMode(mode);
    if (mode === "signup") {
      dom.authNameInput.focus();
    } else {
      dom.authEmailInput.focus();
    }
  }

  function showAppShell() {
    dom.authPage.hidden = true;
    dom.appShell.hidden = false;
  }

  function renderAuthUI() {
    const user = state.currentUser;
    if (user) {
      const firstName = user.name.trim().split(/\s+/)[0] || user.name;
      dom.userDisplayName.textContent = firstName;
      dom.userAvatar.textContent = getUserInitials(user.name);
      dom.heroAccountBadge.textContent = `Signed in · ${user.email}`;
      dom.dashboardHeading.textContent = `Welcome back, ${firstName}!`;
    } else {
      dom.heroAccountBadge.textContent = "LearnLoop Quiz App";
      dom.dashboardHeading.textContent = "Welcome to LearnLoop";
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
    dom.authPageTitle.textContent = isSignUp ? "Create Your Account" : "Sign In to LearnLoop";
    dom.authPageSubtitle.textContent = isSignUp
      ? "Create a personal profile, study deck, and track progress across sessions."
      : "Sign in to access your personal study deck, profile, and progress.";
    dom.btnAuthSubmit.textContent = isSignUp ? "Create Account" : "Sign In";
    dom.authPasswordInput.setAttribute(
      "autocomplete",
      isSignUp ? "new-password" : "current-password"
    );
    clearAuthErrors();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function completeSignIn(rawUser, message) {
    const fullUser = buildUserRecord(rawUser);
    persistUserProfile(fullUser);
    saveSession(fullUser);
    showAppShell();
    loadDeckFromStorage();
    loadAnalyticsFromStorage();
    renderAuthUI();
    applyPreferencesUI();
    renderDashboard();
    renderManageView();
    renderLearnView();
    renderProfileView();
    switchView("dashboard");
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

      const newUser = {
        name,
        email,
        password,
        joinedAt: Date.now(),
        isDemo: false,
      };
      users.push(newUser);
      saveStoredUsers(users);
      completeSignIn(newUser, `Account created! Welcome, ${name}.`);
      return;
    }

    const matched = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );
    if (!matched) {
      dom.authFormError.textContent =
        "Invalid email or password. Try creating an account or Demo Sign In.";
      dom.authFormError.hidden = false;
      return;
    }

    completeSignIn(matched, `Signed in as ${buildUserRecord(matched).name}.`);
  }

  function handleDemoSignIn() {
    const demoUser = {
      name: "Alex Student",
      email: "alex.student@learnloop.app",
      isDemo: true,
    };
    const resolved = buildUserRecord(demoUser);
    completeSignIn(resolved, `Signed in as ${resolved.name}.`);
  }

  function handleSignOut() {
    saveSession(null);
    state.cards = [];
    state.studyOrder = [];
    state.reviewedIds = new Set();
    state.analytics = {
      totalStudied: 0,
      quizzesCompleted: 0,
      correctChecks: 0,
      incorrectChecks: 0,
      dailyCounts: {},
      lastStudiedByCategory: {},
      completedSessionMarked: false,
    };
    renderAuthUI();
    showAuthGate("signin");
    showToast("Signed out.", "info");
  }

  /* ==========================================================================
     User Profile, Analytics, Badges, Collections & Account Settings
     ========================================================================== */

  function clearProfileErrors() {
    dom.profileNameInput.classList.remove("is-invalid");
    dom.profileEmailInput.classList.remove("is-invalid");
    dom.profileTargetInput.classList.remove("is-invalid");
    dom.profileNameError.textContent = "";
    dom.profileNameError.hidden = true;
    dom.profileEmailError.textContent = "";
    dom.profileEmailError.hidden = true;
    dom.profileTargetError.textContent = "";
    dom.profileTargetError.hidden = true;
  }

  function computeLearningStreak() {
    const counts = state.analytics.dailyCounts || {};
    let streak = 0;
    const cursor = new Date();
    const todayKey = formatDateKey(cursor);

    if (!counts[todayKey]) {
      cursor.setDate(cursor.getDate() - 1);
    }

    while (counts[formatDateKey(cursor)] > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function computeProfileCompletion(user) {
    const checks = [
      { done: Boolean(user.name && user.name.trim().length >= 2), label: "add your full name" },
      { done: isValidEmail(user.email || ""), label: "verify your email" },
      {
        done: Boolean(
          user.studyGoal &&
            user.studyGoal.trim().length > 0 &&
            user.studyGoal !== "General Study & Active Recall"
        ),
        label: "set a custom study goal",
      },
      { done: Boolean(user.avatarDataUrl), label: "upload a profile photo" },
      { done: Number(user.dailyTarget) >= 1, label: "set a daily target" },
    ];
    const completed = checks.filter((c) => c.done).length;
    const percent = Math.round((completed / checks.length) * 100);
    const nextMissing = checks.find((c) => !c.done);
    const hint = nextMissing
      ? `Tip: ${nextMissing.label} to boost completion`
      : "Your student profile is 100% complete!";
    return { percent, hint };
  }

  function renderAvatarVisuals(user) {
    const initials = getUserInitials(user.name);
    const hasPhoto = Boolean(user.avatarDataUrl);

    dom.profileAvatarLg.textContent = initials;
    dom.profileAvatarLg.hidden = hasPhoto;
    dom.profileAvatarImg.hidden = !hasPhoto;
    if (hasPhoto) dom.profileAvatarImg.src = user.avatarDataUrl;

    dom.settingsAvatarInitials.textContent = initials;
    dom.settingsAvatarInitials.hidden = hasPhoto;
    dom.settingsAvatarImg.hidden = !hasPhoto;
    if (hasPhoto) dom.settingsAvatarImg.src = user.avatarDataUrl;

    dom.btnRemoveAvatar.hidden = !hasPhoto;
  }

  function renderWeeklyChart() {
    dom.weeklyActivityChart.innerHTML = "";
    const counts = state.analytics.dailyCounts || {};
    const days = [];
    const todayKey = formatDateKey(new Date());

    for (let offset = 6; offset >= 0; offset -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      const key = formatDateKey(d);
      const label = d.toLocaleDateString(undefined, { weekday: "short" });
      days.push({
        key,
        label,
        count: Number(counts[key]) || 0,
        isToday: key === todayKey,
      });
    }

    const maxVal = Math.max(4, ...days.map((d) => d.count));
    const weekTotal = days.reduce((sum, d) => sum + d.count, 0);
    dom.weeklyTotalPill.textContent = `${weekTotal} ${weekTotal === 1 ? "card" : "cards"} this week`;

    const fragment = document.createDocumentFragment();
    days.forEach((day) => {
      const col = document.createElement("div");
      col.className = "weekly-bar-col" + (day.isToday ? " is-today" : "");
      col.tabIndex = 0;
      col.setAttribute("aria-label", `${day.label}: ${day.count} cards studied`);

      const track = document.createElement("div");
      track.className = "weekly-bar-track";

      const fill = document.createElement("div");
      fill.className = "weekly-bar-fill";
      const heightPct = day.count > 0 ? Math.max(14, Math.round((day.count / maxVal) * 100)) : 7;
      fill.style.height = `${heightPct}%`;

      const tooltip = document.createElement("span");
      tooltip.className = "weekly-bar-tooltip";
      tooltip.textContent = `${day.count} ${day.count === 1 ? "card" : "cards"}`;

      fill.appendChild(tooltip);
      track.appendChild(fill);

      const labelEl = document.createElement("span");
      labelEl.className = "weekly-bar-label";
      labelEl.textContent = day.isToday ? "Today" : day.label;

      col.appendChild(track);
      col.appendChild(labelEl);
      fragment.appendChild(col);
    });

    dom.weeklyActivityChart.appendChild(fragment);
  }

  function renderAchievements(stats) {
    const badges = [
      {
        title: "First Quiz Completed",
        desc: "Finish reviewing an entire deck",
        unlocked: stats.quizzesCompleted >= 1,
        tone: "lavender",
        icon: [
          { tag: "path", attrs: { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" } },
          { tag: "path", attrs: { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" } },
          { tag: "path", attrs: { d: "M4 22h16" } },
          { tag: "path", attrs: { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" } },
        ],
      },
      {
        title: "Learning Starter",
        desc: "Study your very first LearnLoop",
        unlocked: stats.totalStudied >= 1,
        tone: "mint",
        icon: [
          { tag: "polygon", attrs: { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" } },
        ],
      },
      {
        title: "Quick Learner",
        desc: "Study 5 or more flashcards",
        unlocked: stats.totalStudied >= 5,
        tone: "pink",
        icon: [
          { tag: "polygon", attrs: { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" } },
        ],
      },
      {
        title: "Perfect Score",
        desc: "Reach 90%+ mastery on a completed deck",
        unlocked: stats.quizzesCompleted >= 1 && stats.accuracy >= 90,
        tone: "mint",
        icon: [
          { tag: "circle", attrs: { cx: "12", cy: "12", r: "9" } },
          { tag: "path", attrs: { d: "m9 12 2 2 4-4" } },
        ],
      },
      {
        title: "Consistency Champion",
        desc: "Study across 2+ days or reach a 3-day streak",
        unlocked: stats.streak >= 3 || stats.activeDays >= 2,
        tone: "pink",
        icon: [
          { tag: "path", attrs: { d: "M12 2c.5 4-3 6-3 10a4 4 0 0 0 8 0c0-2.5-1.5-4.5-2-6 1.5 1 3 2.5 3 5a6 6 0 1 1-12 0c0-3.5 3-6 6-9Z" } },
        ],
      },
      {
        title: "Flashcard Master",
        desc: "Master all cards in a deck of 6+ cards",
        unlocked: stats.total >= 6 && stats.reviewed === stats.total,
        tone: "lavender",
        icon: [
          { tag: "path", attrs: { d: "M12 3l1.9 4.3L18.5 9l-4.6 1.7L12 15l-1.9-4.3L5.5 9l4.6-1.7L12 3Z" } },
        ],
      },
    ];

    const unlockedCount = badges.filter((b) => b.unlocked).length;
    dom.achievementsCountPill.textContent = `${unlockedCount} / ${badges.length} Unlocked`;
    dom.profileBadgesGrid.innerHTML = "";

    const fragment = document.createDocumentFragment();
    badges.forEach((badge) => {
      const card = document.createElement("article");
      card.className = `badge-card ${badge.unlocked ? "is-unlocked" : "is-locked"} badge-card--${badge.tone}`;

      const iconWrap = document.createElement("div");
      iconWrap.className = "badge-card__icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(createSvgIcon(badge.icon));

      const body = document.createElement("div");
      body.className = "badge-card__body";

      const top = document.createElement("div");
      top.className = "badge-card__top";

      const title = document.createElement("h3");
      title.className = "badge-card__title";
      title.textContent = badge.title;

      const pill = document.createElement("span");
      pill.className = "badge-card__state";
      pill.textContent = badge.unlocked ? "Unlocked" : "Locked";

      top.appendChild(title);
      top.appendChild(pill);

      const desc = document.createElement("p");
      desc.className = "badge-card__desc";
      desc.textContent = badge.desc;

      body.appendChild(top);
      body.appendChild(desc);
      card.appendChild(iconWrap);
      card.appendChild(body);
      fragment.appendChild(card);
    });

    dom.profileBadgesGrid.appendChild(fragment);
  }

  function renderSavedCollections() {
    dom.profileCollectionsGrid.innerHTML = "";

    if (state.cards.length === 0) {
      const empty = document.createElement("p");
      empty.className = "panel-subtitle";
      empty.textContent = "No saved collections yet. Add cards in Manage to create a collection.";
      dom.profileCollectionsGrid.appendChild(empty);
      return;
    }

    const groups = new Map();
    state.cards.forEach((card) => {
      const cat = (card.category && card.category.trim()) || "General Study";
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(card);
    });

    const fragment = document.createDocumentFragment();
    groups.forEach((cardsInGroup, category) => {
      const cardEl = document.createElement("article");
      cardEl.className = "collection-card";

      const top = document.createElement("div");
      const catBadge = document.createElement("span");
      catBadge.className = "collection-card__cat";
      catBadge.textContent = category;

      const title = document.createElement("h3");
      title.className = "collection-card__title";
      title.textContent = `${category} Deck`;

      const lastTs = state.analytics.lastStudiedByCategory[category];
      const lastLabel = lastTs
        ? "Last studied " +
          new Date(lastTs).toLocaleDateString(undefined, { month: "short", day: "numeric" })
        : "Ready to study";

      const meta = document.createElement("p");
      meta.className = "collection-card__meta";
      meta.textContent = `${cardsInGroup.length} ${
        cardsInGroup.length === 1 ? "card" : "cards"
      } · ${lastLabel}`;

      top.appendChild(catBadge);
      top.appendChild(title);
      top.appendChild(meta);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--secondary btn--sm";
      btn.textContent = "Continue Studying";
      btn.addEventListener("click", () => {
        state.studyOrder = cardsInGroup.map((c) => c.id);
        state.currentIndex = 0;
        state.isFlipped = false;
        state.canShowAnswer = false;
        resetUserAnswerUI();
        switchView("learn");
        showToast(`Studying ${category} Deck.`, "info");
      });

      cardEl.appendChild(top);
      cardEl.appendChild(btn);
      fragment.appendChild(cardEl);
    });

    dom.profileCollectionsGrid.appendChild(fragment);
  }

  function applyPreferencesUI() {
    const prefs = (state.currentUser && state.currentUser.preferences) || {
      reminders: true,
      achievements: true,
      hints: true,
    };
    dom.prefReminders.checked = prefs.reminders !== false;
    dom.prefAchievements.checked = prefs.achievements !== false;
    dom.prefHints.checked = prefs.hints !== false;
    if (dom.keyboardHint) {
      dom.keyboardHint.hidden = !dom.prefHints.checked;
    }
  }

  function renderProfileView() {
    const user = state.currentUser;
    if (!user) return;

    syncReviewedWithCards();
    const total = state.cards.length;
    const reviewed = state.reviewedIds.size;
    const remaining = Math.max(0, total - reviewed);
    const masteryPct = total > 0 ? Math.round((reviewed / total) * 100) : 0;

    const totalStudied = Math.max(reviewed, state.analytics.totalStudied || 0);
    const quizzesCompleted = state.analytics.quizzesCompleted || 0;
    const correctChecks = state.analytics.correctChecks || 0;
    const incorrectChecks = state.analytics.incorrectChecks || 0;
    const totalChecks = correctChecks + incorrectChecks;
    const accuracyPct =
      totalChecks > 0 ? Math.round((correctChecks / totalChecks) * 100) : masteryPct;
    const streak = computeLearningStreak();
    const activeDays = Object.values(state.analytics.dailyCounts || {}).filter((n) => n > 0).length;
    const todayStudied = Number((state.analytics.dailyCounts || {})[formatDateKey()]) || reviewed;
    const dailyTarget = user.dailyTarget || 10;
    const dailyPct = Math.min(100, Math.round((todayStudied / dailyTarget) * 100));

    const joinedDate = new Date(user.joinedAt || Date.now()).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    // Header & Completion
    dom.profileAccountBadge.textContent = user.role || (user.isDemo ? "Demo Student" : "Student Learner");
    dom.profileDisplayName.textContent = user.name;
    dom.profileDisplayEmail.textContent = user.email;
    dom.profileJoinedMeta.textContent = `Member since ${joinedDate}`;
    dom.profileGoalDisplay.textContent = user.studyGoal || "General Study & Active Recall";
    renderAvatarVisuals(user);

    const completion = computeProfileCompletion(user);
    dom.profileCompletionPercent.textContent = `${completion.percent}%`;
    dom.profileCompletionFill.style.width = `${completion.percent}%`;
    dom.profileCompletionBar.setAttribute("aria-valuenow", String(completion.percent));
    dom.profileCompletionHint.textContent = completion.hint;

    // 4 Learning Stat Cards
    dom.profileStatStudied.textContent = String(totalStudied);
    dom.profileStatQuizzes.textContent = String(quizzesCompleted);
    dom.profileStatAccuracy.textContent = `${accuracyPct}%`;
    dom.profileStatStreak.textContent = `${streak}d`;

    // Donut & Performance Bars
    const circumference = 301.59;
    const offset = circumference - (masteryPct / 100) * circumference;
    dom.profileDonutFill.style.strokeDashoffset = offset.toFixed(2);
    dom.profileDonutPct.textContent = `${masteryPct}%`;

    dom.profileTargetBadge.textContent = `${dailyTarget} / day`;
    dom.profileDailyProgressText.textContent = `${todayStudied} / ${dailyTarget}`;
    dom.profileDailyBar.style.width = `${dailyPct}%`;
    dom.profileOverallProgressText.textContent = `${masteryPct}%`;
    dom.profileOverallBar.style.width = `${masteryPct}%`;
    dom.profileCorrectCount.textContent = String(totalChecks > 0 ? correctChecks : reviewed);
    dom.profileIncorrectCount.textContent = String(totalChecks > 0 ? incorrectChecks : remaining);

    // Weekly Chart, Badges, Collections
    renderWeeklyChart();
    renderAchievements({
      total,
      reviewed,
      totalStudied,
      quizzesCompleted,
      accuracy: accuracyPct,
      streak,
      activeDays,
    });
    renderSavedCollections();

    // Account Settings Form
    dom.profileNameInput.value = user.name;
    dom.profileRoleInput.value = user.role || "Student Learner";
    dom.profileEmailInput.value = user.email;
    dom.profileGoalInput.value = user.studyGoal || "";
    dom.profileTargetInput.value = String(dailyTarget);
    applyPreferencesUI();

    dom.btnProfileResetProgress.disabled = reviewed === 0;
    clearProfileErrors();
  }

  function handleAvatarFileChange(event) {
    const file = event.target.files && event.target.files[0];
    if (!file || !state.currentUser) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.", "warning");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);

        const updatedUser = { ...state.currentUser, avatarDataUrl: dataUrl };
        persistUserProfile(updatedUser);
        saveSession(updatedUser);
        renderProfileView();
        showToast("Profile photo updated.", "success");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function handleRemoveAvatar() {
    if (!state.currentUser) return;
    const updatedUser = { ...state.currentUser, avatarDataUrl: "" };
    persistUserProfile(updatedUser);
    saveSession(updatedUser);
    renderProfileView();
    showToast("Profile photo removed.", "info");
  }

  function handlePreferenceChange() {
    if (!state.currentUser) return;
    const updatedUser = {
      ...state.currentUser,
      preferences: {
        reminders: dom.prefReminders.checked,
        achievements: dom.prefAchievements.checked,
        hints: dom.prefHints.checked,
      },
    };
    persistUserProfile(updatedUser);
    saveSession(updatedUser);
    applyPreferencesUI();
    showToast("Preferences saved.", "info");
  }

  function handleSaveProfile(event) {
    event.preventDefault();
    if (!state.currentUser) return;
    clearProfileErrors();

    const name = dom.profileNameInput.value.trim();
    const role = dom.profileRoleInput.value || "Student Learner";
    const newEmail = dom.profileEmailInput.value.trim().toLowerCase();
    const studyGoal = dom.profileGoalInput.value.trim() || "General Study & Active Recall";
    const targetVal = Number.parseInt(dom.profileTargetInput.value, 10);

    let valid = true;
    if (name.length < 2) {
      dom.profileNameInput.classList.add("is-invalid");
      dom.profileNameError.textContent = "Name must be at least 2 characters.";
      dom.profileNameError.hidden = false;
      valid = false;
    }

    if (!isValidEmail(newEmail)) {
      dom.profileEmailInput.classList.add("is-invalid");
      dom.profileEmailError.textContent = "Please enter a valid email address.";
      dom.profileEmailError.hidden = false;
      valid = false;
    }

    if (!Number.isInteger(targetVal) || targetVal < 1 || targetVal > 200) {
      dom.profileTargetInput.classList.add("is-invalid");
      dom.profileTargetError.textContent = "Enter a daily target between 1 and 200.";
      dom.profileTargetError.hidden = false;
      valid = false;
    }

    if (!valid) return;

    const oldEmail = state.currentUser.email.toLowerCase();
    if (newEmail !== oldEmail) {
      const users = getStoredUsers();
      const collision = users.find((u) => u.email.toLowerCase() === newEmail);
      if (collision) {
        dom.profileEmailInput.classList.add("is-invalid");
        dom.profileEmailError.textContent = "That email is already used by another account.";
        dom.profileEmailError.hidden = false;
        return;
      }
      migrateUserEmail(oldEmail, newEmail);
    }

    const updatedUser = {
      ...state.currentUser,
      name,
      role,
      email: newEmail,
      studyGoal,
      dailyTarget: targetVal,
    };

    persistUserProfile(updatedUser);
    saveSession(updatedUser);
    renderAuthUI();
    renderProfileView();
    showToast("Profile updated.", "success");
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
    } else if (viewName === "profile") {
      renderProfileView();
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
        ? "No LearnLoops in your deck yet"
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

    dom.learnloopCard.classList.toggle("is-flipped", state.isFlipped);
    dom.btnToggleAnswer.hidden = !state.canShowAnswer;
    dom.btnToggleAnswerLabel.textContent = state.isFlipped ? "Hide Answer" : "Show Answer";

    dom.btnPrev.disabled = state.currentIndex === 0;
    dom.btnNext.disabled = state.currentIndex === total - 1;
    dom.btnShuffle.disabled = total < 2;

    const allReviewed = total > 0 && reviewedCount === total;
    dom.sessionCompleteBanner.hidden = !allReviewed;
    if (allReviewed) {
      dom.completionMessageText.textContent = `Great job! You have reviewed all ${total} ${
        total === 1 ? "LearnLoop" : "LearnLoops"
      } in this deck.`;
    }
  }

  function resetUserAnswerUI() {
    if (!dom.userAnswerInput || !dom.answerFeedback) return;
    dom.userAnswerInput.value = "";
    dom.answerFeedback.textContent = "";
    dom.answerFeedback.className = "answer-feedback";
    dom.answerFeedback.hidden = true;
  }

  function normalizeAnswerForMatch(text) {
    return (text || "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ")
      .replace(/([^.])\.$/, "$1");
  }

  function stripToAlphaNumWords(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function evaluateUserAnswer(userText, officialAnswer) {
    const uNorm = normalizeAnswerForMatch(userText);
    const oNorm = normalizeAnswerForMatch(officialAnswer);
    if (!uNorm) return false;
    if (uNorm === oNorm) return true;

    const uClean = stripToAlphaNumWords(uNorm);
    const oClean = stripToAlphaNumWords(oNorm);
    if (uClean && oClean && uClean === oClean) return true;

    const stopWords = new Set([
      "a", "an", "the", "is", "are", "it", "in", "of", "to", "for", "and",
      "or", "that", "which", "used", "with", "one", "two", "from", "by", "on",
    ]);
    const officialKeywords = oClean
      .split(" ")
      .filter((w) => w.length >= 3 && !stopWords.has(w));
    const userWords = new Set(
      uClean.split(" ").filter((w) => w.length >= 2 && !stopWords.has(w))
    );

    if (officialKeywords.length >= 3 && userWords.size >= 2) {
      const matched = officialKeywords.filter((kw) => userWords.has(kw)).length;
      if (matched / officialKeywords.length >= 0.6) {
        return true;
      }
    }

    return false;
  }

  function markCardAsReviewed(cardId) {
    if (!cardId || state.reviewedIds.has(cardId)) return;
    state.reviewedIds.add(cardId);
    saveReviewedToStorage();

    const cardObj = getCardById(cardId);
    const cat = (cardObj && cardObj.category) || "General Study";
    const todayKey = formatDateKey();
    state.analytics.totalStudied = (state.analytics.totalStudied || 0) + 1;
    state.analytics.dailyCounts[todayKey] = (state.analytics.dailyCounts[todayKey] || 0) + 1;
    state.analytics.lastStudiedByCategory[cat] = Date.now();

    if (
      state.cards.length > 0 &&
      state.reviewedIds.size === state.cards.length &&
      !state.analytics.completedSessionMarked
    ) {
      state.analytics.quizzesCompleted = (state.analytics.quizzesCompleted || 0) + 1;
      state.analytics.completedSessionMarked = true;
      if (state.currentUser?.preferences?.achievements !== false) {
        showToast("Deck complete! Quiz recorded on your profile.", "success");
      }
    }
    saveAnalyticsToStorage();
    renderDashboard();
  }

  function handleCheckUserAnswer(event) {
    event.preventDefault();
    if (state.studyOrder.length === 0) return;

    const currentCardId = state.studyOrder[state.currentIndex];
    const currentCard = getCardById(currentCardId);
    if (!currentCard) return;

    const userText = dom.userAnswerInput.value.trim();
    if (!userText) {
      dom.answerFeedback.textContent = "Please enter your answer first.";
      dom.answerFeedback.className = "answer-feedback is-warning";
      dom.answerFeedback.hidden = false;
      dom.userAnswerInput.focus();
      return;
    }

    const isCorrect = evaluateUserAnswer(userText, currentCard.answer);
    if (isCorrect) {
      state.analytics.correctChecks = (state.analytics.correctChecks || 0) + 1;
      state.isFlipped = true;
      state.canShowAnswer = false;
      dom.answerFeedback.textContent = `Correct! Answer: "${currentCard.answer}"`;
      dom.answerFeedback.className = "answer-feedback is-correct";
    } else {
      state.analytics.incorrectChecks = (state.analytics.incorrectChecks || 0) + 1;
      state.isFlipped = false;
      state.canShowAnswer = true;
      dom.answerFeedback.textContent = "Wrong! Try again or click Show Answer.";
      dom.answerFeedback.className = "answer-feedback is-incorrect";
    }
    dom.answerFeedback.hidden = false;

    markCardAsReviewed(currentCardId);
    saveAnalyticsToStorage();
    renderDashboard();
    renderLearnView();
  }

  function toggleCardFlip() {
    if (state.studyOrder.length === 0) return;
    if (!state.canShowAnswer && !state.isFlipped) return;

    state.isFlipped = !state.isFlipped;

    if (state.isFlipped) {
      const currentCardId = state.studyOrder[state.currentIndex];
      markCardAsReviewed(currentCardId);
    }

    renderLearnView();
  }

  function goToPreviousCard() {
    if (state.currentIndex <= 0) return;
    state.currentIndex -= 1;
    state.isFlipped = false;
    state.canShowAnswer = false;
    resetUserAnswerUI();
    renderLearnView();
  }

  function goToNextCard() {
    if (state.currentIndex >= state.studyOrder.length - 1) return;
    state.currentIndex += 1;
    state.isFlipped = false;
    state.canShowAnswer = false;
    resetUserAnswerUI();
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
    state.canShowAnswer = false;
    resetUserAnswerUI();
    renderLearnView();
    showToast("LearnLoops shuffled.", "info");
  }

  function restartSession() {
    if (state.studyOrder.length === 0) return;
    state.currentIndex = 0;
    state.isFlipped = false;
    state.canShowAnswer = false;
    state.reviewedIds.clear();
    state.analytics.completedSessionMarked = false;
    resetUserAnswerUI();
    saveReviewedToStorage();
    saveAnalyticsToStorage();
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
            card.answer.toLowerCase().includes(query) ||
            (card.category && card.category.toLowerCase().includes(query))
        )
      : state.cards;

    dom.learnloopsList.innerHTML = "";

    if (total === 0) {
      dom.manageCountLabel.textContent = "Showing 0 LearnLoops";
      dom.manageEmptyState.hidden = false;
      dom.manageSearchEmpty.hidden = true;
      return;
    }

    dom.manageEmptyState.hidden = true;

    if (filteredCards.length === 0) {
      dom.manageCountLabel.textContent = `Showing 0 of ${total} LearnLoops`;
      dom.manageSearchEmpty.hidden = false;
      return;
    }

    dom.manageSearchEmpty.hidden = true;
    dom.manageCountLabel.textContent = query
      ? `Showing ${filteredCards.length} of ${total} ${total === 1 ? "LearnLoop" : "LearnLoops"}`
      : `Showing ${total} ${total === 1 ? "LearnLoop" : "LearnLoops"}`;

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

      if (card.category) {
        const catPill = document.createElement("span");
        catPill.className = "card-status-badge";
        catPill.textContent = card.category;
        meta.appendChild(catPill);
      }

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
      editBtn.setAttribute("aria-label", `Edit LearnLoop ${index + 1}`);
      editBtn.title = "Edit LearnLoop";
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
      deleteBtn.setAttribute("aria-label", `Delete LearnLoop ${index + 1}`);
      deleteBtn.title = "Delete LearnLoop";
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

    dom.learnloopsList.appendChild(fragment);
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

  function handleAddLearnLoop(event) {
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
      category: "Custom Study",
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
    showToast("LearnLoop added successfully.", "success");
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

  function handleEditLearnLoop(event) {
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
    showToast("LearnLoop updated.", "success");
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
      title: "Delete LearnLoop?",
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
        showToast("LearnLoop deleted.", "info");
      },
    });
  }

  function requestResetProgress() {
    if (state.reviewedIds.size === 0) return;

    openConfirmModal({
      title: "Reset Learning Progress?",
      message:
        "This will mark all LearnLoops as unreviewed and reset your progress counter to 0%. Your LearnLoops will remain saved.",
      confirmLabel: "Reset Progress",
      onConfirm: () => {
        state.reviewedIds.clear();
        state.currentIndex = 0;
        state.isFlipped = false;
        state.canShowAnswer = false;
        state.analytics.completedSessionMarked = false;
        resetUserAnswerUI();
        saveReviewedToStorage();
        saveAnalyticsToStorage();
        renderDashboard();
        if (state.activeView === "learn") {
          renderLearnView();
        }
        if (state.activeView === "manage") {
          renderManageView();
        }
        if (state.activeView === "profile") {
          renderProfileView();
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
    showToast("Sample LearnLoops loaded.", "success");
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

    // Auth Start Page & Profile Actions
    dom.tabSignIn.addEventListener("click", () => setAuthMode("signin"));
    dom.tabSignUp.addEventListener("click", () => setAuthMode("signup"));
    dom.authForm.addEventListener("submit", handleAuthSubmit);
    dom.btnDemoSignIn.addEventListener("click", handleDemoSignIn);
    dom.btnSignOut.addEventListener("click", handleSignOut);
    dom.btnNavProfile.addEventListener("click", () => switchView("profile"));
    dom.btnTogglePassword.addEventListener("click", () => {
      const show = dom.authPasswordInput.type === "password";
      dom.authPasswordInput.type = show ? "text" : "password";
      dom.btnTogglePassword.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });

    // Profile Form & Actions
    dom.btnProfileEditJump.addEventListener("click", () => {
      dom.profileSettingsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      dom.profileNameInput.focus();
    });
    dom.btnAvatarQuickUpload.addEventListener("click", () => dom.profileAvatarInput.click());
    dom.btnUploadAvatar.addEventListener("click", () => dom.profileAvatarInput.click());
    dom.profileAvatarInput.addEventListener("change", handleAvatarFileChange);
    dom.btnRemoveAvatar.addEventListener("click", handleRemoveAvatar);
    dom.btnCollectionsManage.addEventListener("click", () => switchView("manage"));
    dom.prefReminders.addEventListener("change", handlePreferenceChange);
    dom.prefAchievements.addEventListener("change", handlePreferenceChange);
    dom.prefHints.addEventListener("change", handlePreferenceChange);
    dom.profileForm.addEventListener("submit", handleSaveProfile);
    dom.btnResetProfileForm.addEventListener("click", () => {
      renderProfileView();
      showToast("Changes discarded.", "info");
    });
    dom.btnProfileResetProgress.addEventListener("click", requestResetProgress);
    dom.btnProfileSignOut.addEventListener("click", handleSignOut);

    // Dashboard CTAs
    dom.btnStartLearning.addEventListener("click", () => {
      if (state.studyOrder.length !== state.cards.length) {
        state.studyOrder = state.cards.map((c) => c.id);
        state.currentIndex = 0;
        state.isFlipped = false;
      }
      switchView("learn");
    });
    dom.btnManageCards.addEventListener("click", () => switchView("manage"));
    dom.btnResetProgress.addEventListener("click", requestResetProgress);

    // Learn Controls
    dom.userAnswerForm.addEventListener("submit", handleCheckUserAnswer);
    dom.btnToggleAnswer.addEventListener("click", toggleCardFlip);
    dom.learnloopCard.addEventListener("click", toggleCardFlip);
    dom.learnloopCard.addEventListener("keydown", (e) => {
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
      if (!dom.authPage.hidden) return;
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
        document.activeElement !== dom.learnloopCard &&
        document.activeElement !== dom.btnToggleAnswer
      ) {
        e.preventDefault();
        toggleCardFlip();
      }
    });

    // Manage Form & Search
    dom.addForm.addEventListener("submit", handleAddLearnLoop);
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
    dom.editForm.addEventListener("submit", handleEditLearnLoop);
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
    loadSession();
    bindEvents();

    if (state.currentUser) {
      showAppShell();
      loadDeckFromStorage();
      loadAnalyticsFromStorage();
      renderAuthUI();
      applyPreferencesUI();
      renderDashboard();
      renderManageView();
      renderLearnView();
      renderProfileView();
      switchView("dashboard");
    } else {
      renderAuthUI();
      showAuthGate("signin");
    }
  }

  init();
})();
