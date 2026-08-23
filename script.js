/**
 * LIMBO'S APP - TN 12th Standard Textbooks App (English Medium)
 * Logic for Digital E-Book Reader, Full Flipbook Viewer,
 * Syllabus Progress Tracker, Quick Formulas, and Pomodoro Focus Mode.
 */

// Application State
const AppState = {
  books: typeof TN_BOOKS_DATA !== 'undefined' ? TN_BOOKS_DATA : [],
  currentStream: 'all',
  searchQuery: '',
  currentSort: 'default',
  viewMode: 'grid',
  bookmarks: new Set(JSON.parse(localStorage.getItem('tn12_bookmarks') || '[]')),
  completedChapters: new Set(JSON.parse(localStorage.getItem('tn12_completed_chapters') || '[]')),
  activeBook: null,
  activeChapterIndex: 0,
  readerMode: 'digital', // 'digital' or 'pdf'
  readerFontSize: 16,
  theme: localStorage.getItem('tn12_theme') || 'dark',
  pomodoro: {
    timerId: null,
    totalSeconds: 1500,
    secondsLeft: 1500,
    isRunning: false,
    mode: 'study',
    streak: parseInt(localStorage.getItem('tn12_pomo_streak') || '0', 10)
  }
};

// DOM Elements Cache
const DOM = {
  booksGrid: document.getElementById('books-grid'),
  emptyState: document.getElementById('empty-state'),
  globalSearch: document.getElementById('global-search'),
  clearSearch: document.getElementById('clear-search'),
  streamPills: document.getElementById('stream-pills'),
  sortSelect: document.getElementById('sort-select'),
  viewGridBtn: document.getElementById('view-grid-btn'),
  viewListBtn: document.getElementById('view-list-btn'),
  resultsHeading: document.getElementById('current-view-heading'),
  resultsCount: document.getElementById('results-count-text'),
  activeStreamName: document.getElementById('active-stream-name'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  btnClearFilters: document.getElementById('btn-clear-filters'),
  bookmarkCount: document.getElementById('bookmark-count'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  
  // Hero Stats
  statTotalBooks: document.getElementById('stat-total-books'),
  statTotalChapters: document.getElementById('stat-total-chapters'),
  statOverallProgress: document.getElementById('stat-overall-progress'),
  
  // Exam Countdown
  cdDays: document.getElementById('cd-days'),
  cdHours: document.getElementById('cd-hours'),
  cdMins: document.getElementById('cd-mins'),
  cdSecs: document.getElementById('cd-secs'),

  // Reader Modal
  readerModal: document.getElementById('reader-modal'),
  readerBadge: document.getElementById('reader-badge'),
  readerBookTitle: document.getElementById('reader-book-title'),
  readerIconElem: document.getElementById('reader-icon-elem'),
  tabDigitalReader: document.getElementById('tab-digital-reader'),
  tabPdfViewer: document.getElementById('tab-pdf-viewer'),
  digitalReaderView: document.getElementById('digital-reader-view'),
  pdfViewerView: document.getElementById('pdf-viewer-view'),
  digitalChapterNav: document.getElementById('digital-chapter-nav'),
  digitalContentViewport: document.getElementById('digital-content-viewport'),
  readerDownloadBtn: document.getElementById('reader-download-btn'),
  readerOpenTabBtn: document.getElementById('reader-open-tab-btn'),
  readerFullscreenBtn: document.getElementById('reader-fullscreen-btn'),
  readerCloseBtn: document.getElementById('reader-close-btn'),
  readerIframe: document.getElementById('reader-iframe'),
  readerLoader: document.getElementById('reader-loader'),
  pdfLaunchTabBtn: document.getElementById('pdf-launch-tab-btn'),
  pdfDirectDownloadBtn: document.getElementById('pdf-direct-download-btn'),
  btnBackToDigital: document.getElementById('btn-back-to-digital'),
  btnFontInc: document.getElementById('btn-font-inc'),
  btnFontDec: document.getElementById('btn-font-dec'),
  btnPrintChapter: document.getElementById('btnPrintChapter'),

  // Chapters Modal
  chaptersModal: document.getElementById('chapters-modal'),
  modalBookTitle: document.getElementById('modal-book-title'),
  modalBookMeta: document.getElementById('modal-book-meta'),
  modalBookIcon: document.getElementById('modal-book-icon'),
  modalProgressText: document.getElementById('modal-progress-text'),
  modalProgressPercent: document.getElementById('modal-progress-percent'),
  modalProgressBar: document.getElementById('modal-progress-bar'),
  modalChaptersList: document.getElementById('modal-chapters-list'),
  chaptersModalClose: document.getElementById('chapters-modal-close'),
  modalOpenReaderBtn: document.getElementById('modal-open-reader-btn'),
  modalMarkAllBtn: document.getElementById('modal-mark-all-btn'),

  // Formulas Modal
  formulaModal: document.getElementById('formula-modal'),
  formulaTabs: document.getElementById('formula-tabs'),
  formulaContentArea: document.getElementById('formula-content-area'),
  formulaModalClose: document.getElementById('formula-modal-close'),
  btnOpenFormulas: document.getElementById('btn-open-formulas'),
  footerFormulaLink: document.getElementById('footer-formula-link'),

  // Pomodoro Modal
  timerModal: document.getElementById('timer-modal'),
  timerModalClose: document.getElementById('timer-modal-close'),
  btnOpenTimer: document.getElementById('btn-open-timer'),
  footerTimerLink: document.getElementById('footer-timer-link'),
  pomoDisplay: document.getElementById('pomo-display'),
  pomoStatus: document.getElementById('pomo-status'),
  pomoStartBtn: document.getElementById('pomo-start-btn'),
  pomoResetBtn: document.getElementById('pomo-reset-btn'),
  pomoStreak: document.getElementById('pomo-streak'),

  // Papers Modal
  papersModal: document.getElementById('papers-modal'),
  papersModalClose: document.getElementById('papers-modal-close'),
  btnOpenPapers: document.getElementById('btn-open-papers'),
  footerPapersLink: document.getElementById('footer-papers-link'),
  papersTableBody: document.getElementById('papers-table-body'),

  // Toast
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toast-message')
};

// =========================================================
// INITIALIZATION
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initStats();
  initExamCountdown();
  renderBooks();
  setupEventListeners();
  initPomodoro();
  renderFormulaContent('mathematics');
  renderModelPapers();
});

// =========================================================
// THEME SETUP
// =========================================================
function initTheme() {
  if (AppState.theme === 'light') {
    document.body.classList.remove('theme-dark');
    document.body.classList.add('theme-light');
    DOM.themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  } else {
    document.body.classList.remove('theme-light');
    document.body.classList.add('theme-dark');
    DOM.themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
}

function toggleTheme() {
  if (document.body.classList.contains('theme-dark')) {
    document.body.classList.remove('theme-dark');
    document.body.classList.add('theme-light');
    AppState.theme = 'light';
    DOM.themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    showToast('Switched to Light Theme');
  } else {
    document.body.classList.remove('theme-light');
    document.body.classList.add('theme-dark');
    AppState.theme = 'dark';
    DOM.themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    showToast('Switched to Dark Theme');
  }
  localStorage.setItem('tn12_theme', AppState.theme);
}

// =========================================================
// STATS & COUNTDOWN
// =========================================================
function initStats() {
  const totalBooks = AppState.books.length;
  let totalChapters = 0;
  AppState.books.forEach(b => {
    totalChapters += (b.chapters ? b.chapters.length : 0);
  });

  if (DOM.statTotalBooks) DOM.statTotalBooks.textContent = totalBooks;
  if (DOM.statTotalChapters) DOM.statTotalChapters.textContent = `${totalChapters}+`;
  updateOverallProgress();
  updateBookmarkBadge();
}

function updateOverallProgress() {
  let totalChapters = 0;
  AppState.books.forEach(b => {
    totalChapters += (b.chapters ? b.chapters.length : 0);
  });

  const completedCount = AppState.completedChapters.size;
  const percent = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;
  
  if (DOM.statOverallProgress) {
    DOM.statOverallProgress.textContent = `${percent}%`;
  }
}

function updateBookmarkBadge() {
  if (DOM.bookmarkCount) {
    DOM.bookmarkCount.textContent = AppState.bookmarks.size;
  }
}

function initExamCountdown() {
  const targetDate = new Date('March 1, 2027 09:30:00').getTime();

  function update() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      if (DOM.cdDays) DOM.cdDays.textContent = '00';
      if (DOM.cdHours) DOM.cdHours.textContent = '00';
      if (DOM.cdMins) DOM.cdMins.textContent = '00';
      if (DOM.cdSecs) DOM.cdSecs.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    if (DOM.cdDays) DOM.cdDays.textContent = String(days).padStart(2, '0');
    if (DOM.cdHours) DOM.cdHours.textContent = String(hours).padStart(2, '0');
    if (DOM.cdMins) DOM.cdMins.textContent = String(mins).padStart(2, '0');
    if (DOM.cdSecs) DOM.cdSecs.textContent = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// =========================================================
// FILTERING & RENDERING BOOKS WITH VIBRANT COVERS
// =========================================================
function getFilteredBooks() {
  let list = [...AppState.books];

  // 1. Stream Filter
  if (AppState.currentStream === 'bookmarks') {
    list = list.filter(b => AppState.bookmarks.has(b.id));
  } else if (AppState.currentStream !== 'all') {
    list = list.filter(b => b.stream === AppState.currentStream);
  }

  // 2. Search Query Filter
  if (AppState.searchQuery.trim() !== '') {
    const q = AppState.searchQuery.toLowerCase().trim();
    list = list.filter(b => {
      const matchTitle = b.title.toLowerCase().includes(q);
      const matchSubject = b.subject.toLowerCase().includes(q);
      const matchDesc = (b.description || '').toLowerCase().includes(q);
      const matchChapters = (b.chapters || []).some(ch => 
        ch.title.toLowerCase().includes(q) || 
        (ch.topics || []).some(t => t.toLowerCase().includes(q))
      );

      return matchTitle || matchSubject || matchDesc || matchChapters;
    });
  }

  // 3. Sorting
  if (AppState.currentSort === 'name-asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else if (AppState.currentSort === 'chapters-desc') {
    list.sort((a, b) => (b.chapters?.length || 0) - (a.chapters?.length || 0));
  } else if (AppState.currentSort === 'progress-desc') {
    list.sort((a, b) => getBookProgress(b.id).percent - getBookProgress(a.id).percent);
  }

  return list;
}

function getBookProgress(bookId) {
  const book = AppState.books.find(b => b.id === bookId);
  if (!book || !book.chapters || book.chapters.length === 0) return { completed: 0, total: 0, percent: 0 };

  const total = book.chapters.length;
  let completed = 0;
  book.chapters.forEach(ch => {
    if (AppState.completedChapters.has(ch.id)) {
      completed++;
    }
  });

  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}

function renderBooks() {
  const filtered = getFilteredBooks();

  // Update Result Count & Heading
  if (DOM.resultsCount) {
    DOM.resultsCount.textContent = `Showing ${filtered.length} textbook${filtered.length === 1 ? '' : 's'}`;
  }

  if (DOM.activeStreamName) {
    let streamLabel = 'All 12th Standard Subjects';
    if (AppState.currentStream === 'science') streamLabel = 'Science & Mathematics';
    else if (AppState.currentStream === 'commerce') streamLabel = 'Commerce & Accountancy';
    else if (AppState.currentStream === 'arts') streamLabel = 'Arts & Humanities';
    else if (AppState.currentStream === 'languages') streamLabel = 'General English';
    else if (AppState.currentStream === 'bookmarks') streamLabel = 'Bookmarked Subjects';
    DOM.activeStreamName.textContent = streamLabel;
  }

  if (DOM.resultsHeading) {
    let heading = '12th Grade English Medium Textbooks';
    if (AppState.currentStream === 'science') heading = 'Science & Mathematics Textbooks';
    else if (AppState.currentStream === 'commerce') heading = 'Commerce & Accountancy Textbooks';
    else if (AppState.currentStream === 'arts') heading = 'Arts & Humanities Textbooks';
    else if (AppState.currentStream === 'languages') heading = 'General English Textbook';
    else if (AppState.currentStream === 'bookmarks') heading = 'Your Bookmarked Textbooks';

    if (AppState.searchQuery.trim() !== '') {
      heading += ` (Search: "${AppState.searchQuery}")`;
    }
    DOM.resultsHeading.textContent = heading;
  }

  // Reset button visibility
  const isFiltered = AppState.currentStream !== 'all' || AppState.searchQuery !== '';
  if (DOM.resetFiltersBtn) {
    DOM.resetFiltersBtn.style.display = isFiltered ? 'flex' : 'none';
  }

  // Handle Empty State
  if (filtered.length === 0) {
    DOM.booksGrid.style.display = 'none';
    DOM.emptyState.style.display = 'block';
    return;
  }

  DOM.booksGrid.style.display = 'grid';
  DOM.emptyState.style.display = 'none';

  // Apply View Mode
  if (AppState.viewMode === 'list') {
    DOM.booksGrid.classList.add('list-view');
  } else {
    DOM.booksGrid.classList.remove('list-view');
  }

  // Render Cards with PROMINENT EMBLEMS & COLOR ACCENTS
  DOM.booksGrid.innerHTML = filtered.map(book => {
    const isBookmarked = AppState.bookmarks.has(book.id);
    const progress = getBookProgress(book.id);
    const volumeBadge = book.volume ? `Volume ${book.volume}` : 'Complete Edition';

    return `
      <article class="book-card" data-id="${book.id}">
        <div class="book-card-header bg-gradient-to-r ${book.coverColor}">
          <div class="card-header-top">
            <span class="subject-badge">${escapeHtml(book.subject)}</span>
            <button class="bookmark-toggle-btn ${isBookmarked ? 'bookmarked' : ''}" data-id="${book.id}" title="${isBookmarked ? 'Remove Bookmark' : 'Add to Bookmarks'}">
              <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-star"></i>
            </button>
          </div>

          <!-- PROMINENT LOGO EMBLEM FOR BOOK -->
          <div class="book-cover-center">
            <div class="book-cover-logo" title="${escapeHtml(book.subject)}">
              <i class="fa-solid ${book.icon || 'fa-book'}"></i>
            </div>
          </div>

          <div class="card-header-bottom">
            <span class="volume-pill">${volumeBadge}</span>
            <span class="medium-indicator">English Medium</span>
          </div>
        </div>

        <div class="book-card-body">
          <h4 class="book-title">${escapeHtml(book.title)}</h4>
          <p class="book-desc">${escapeHtml(book.description || '')}</p>

          <div class="book-progress-box">
            <div class="progress-labels">
              <span><i class="fa-solid fa-list-check"></i> ${progress.completed}/${progress.total} Chapters Done</span>
              <span>${progress.percent}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${progress.percent}%;"></div>
            </div>
          </div>

          <div class="book-card-actions">
            <button class="btn btn-primary btn-open-reader" data-id="${book.id}">
              <i class="fa-solid fa-book-open-reader"></i> Read
            </button>
            <button class="btn btn-outline btn-view-chapters" data-id="${book.id}">
              <i class="fa-solid fa-layer-group"></i> Chapters (${book.chapters ? book.chapters.length : 0})
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// =========================================================
// IN-APP DIGITAL E-BOOK READER & FLIPBOOK VIEWER
// =========================================================
function openReaderModal(bookId, targetChapterIndex = 0) {
  const book = AppState.books.find(b => b.id === bookId);
  if (!book) return;

  AppState.activeBook = book;
  AppState.activeChapterIndex = targetChapterIndex;

  DOM.readerBadge.textContent = book.volume ? `Volume ${book.volume}` : 'Complete Edition';
  DOM.readerBookTitle.textContent = book.title;
  
  if (DOM.readerIconElem) {
    DOM.readerIconElem.className = `fa-solid ${book.icon || 'fa-book'}`;
  }

  // Set Verified Working Links
  DOM.readerDownloadBtn.href = book.downloadUrl;
  DOM.readerOpenTabBtn.href = book.portalUrl || 'https://www.tntextbooks.in/p/12th-standard-text-books.html';
  DOM.pdfLaunchTabBtn.href = `https://archive.org/details/${book.archiveId || 'std12maths1em2006tnbooks'}`;
  DOM.pdfDirectDownloadBtn.href = book.downloadUrl;

  // Default to In-App Digital E-Book Reader (100% Reliable, Colorful & Rich)
  switchReaderMode('digital');
  renderDigitalChapterNav();
  renderDigitalChapterContent();

  DOM.readerModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function switchReaderMode(mode) {
  AppState.readerMode = mode;

  if (mode === 'digital') {
    DOM.tabDigitalReader.classList.add('active');
    DOM.tabPdfViewer.classList.remove('active');
    DOM.digitalReaderView.style.display = 'grid';
    DOM.pdfViewerView.style.display = 'none';
  } else {
    DOM.tabPdfViewer.classList.add('active');
    DOM.tabDigitalReader.classList.remove('active');
    DOM.digitalReaderView.style.display = 'none';
    DOM.pdfViewerView.style.display = 'flex';
    loadPdfViewer();
  }
}

function renderDigitalChapterNav() {
  if (!AppState.activeBook || !AppState.activeBook.chapters) return;

  const chapters = AppState.activeBook.chapters;
  DOM.digitalChapterNav.innerHTML = chapters.map((ch, idx) => {
    const isCompleted = AppState.completedChapters.has(ch.id);
    const isActive = idx === AppState.activeChapterIndex;

    return `
      <button class="nav-chapter-item ${isActive ? 'active' : ''}" data-index="${idx}">
        <div class="nav-ch-top">
          <span style="font-weight:800;">CHAPTER ${ch.no}</span>
          ${isCompleted ? '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i>' : ''}
        </div>
        <div class="nav-ch-title">${escapeHtml(ch.title)}</div>
      </button>
    `;
  }).join('');

  // Attach nav item click listeners
  DOM.digitalChapterNav.querySelectorAll('.nav-chapter-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      AppState.activeChapterIndex = idx;
      renderDigitalChapterNav();
      renderDigitalChapterContent();
      DOM.digitalContentViewport.scrollTop = 0;
    });
  });
}

function renderDigitalChapterContent() {
  if (!AppState.activeBook || !AppState.activeBook.chapters) return;

  const ch = AppState.activeBook.chapters[AppState.activeChapterIndex];
  if (!ch) return;

  const isCompleted = AppState.completedChapters.has(ch.id);

  DOM.digitalContentViewport.innerHTML = `
    <div class="digital-chapter-content">
      <!-- Chapter Header Banner -->
      <div class="digital-chapter-banner" style="border-left: 5px solid ${AppState.activeBook.accentColor || '#3b82f6'};">
        <div class="digital-chapter-header-top">
          <span class="chapter-number-pill" style="background: ${AppState.activeBook.accentColor || '#3b82f6'};">Chapter ${ch.no} of ${AppState.activeBook.chapters.length}</span>
          <button class="btn btn-sm ${isCompleted ? 'btn-outline' : 'btn-primary'} btn-toggle-ch-done" data-id="${ch.id}">
            <i class="fa-solid fa-${isCompleted ? 'circle-check' : 'check'}"></i>
            <span>${isCompleted ? 'Completed ✓' : 'Mark Completed'}</span>
          </button>
        </div>
        <h2 class="digital-main-title">${escapeHtml(ch.title)}</h2>
        
        <div class="chapter-topics-row">
          ${(ch.topics || []).map(t => `<span class="topic-chip"><i class="fa-solid fa-bookmark" style="font-size:0.65rem; color:${AppState.activeBook.accentColor || '#3b82f6'}; margin-right:4px;"></i>${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>

      <!-- Chapter Overview & Summary -->
      ${ch.summary ? `
        <div class="digital-section-box" style="border-top: 3px solid #8b5cf6;">
          <h4 class="digital-section-heading" style="color: #8b5cf6;"><i class="fa-solid fa-graduation-cap"></i> Chapter Core Overview</h4>
          <p style="font-size: 0.98rem; line-height: 1.7; color: var(--text-primary);">${escapeHtml(ch.summary)}</p>
        </div>
      ` : ''}

      <!-- Detailed Lessons & Theory & Solved Examples -->
      ${ch.lessons && ch.lessons.length > 0 ? `
        <div class="digital-section-box" style="border-top: 3px solid #3b82f6;">
          <h4 class="digital-section-heading" style="color: #3b82f6;"><i class="fa-solid fa-book-open-reader"></i> Comprehensive Lesson Theory & Solved Problems</h4>
          ${ch.lessons.map(ls => `
            <div class="lesson-card">
              <h5 class="lesson-section-title"><i class="fa-solid fa-circle-dot" style="font-size:0.75rem; color:#3b82f6; margin-right:6px;"></i>${escapeHtml(ls.section)}</h5>
              <p class="lesson-theory-text">${escapeHtml(ls.theory)}</p>
              ${ls.formula ? `
                <div class="lesson-formula-box">${escapeHtml(ls.formula)}</div>
              ` : ''}
              ${ls.example ? `
                <div class="lesson-example-box"><strong style="color:#10b981;">💡 Step-by-Step Example:</strong>\n${escapeHtml(ls.example)}</div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Key Concepts & Formulas -->
      ${ch.keyPoints && ch.keyPoints.length > 0 ? `
        <div class="digital-section-box" style="border-top: 3px solid #f59e0b;">
          <h4 class="digital-section-heading" style="color: #f59e0b;"><i class="fa-solid fa-bolt-lightning"></i> High-Yield Key Points & Core Laws</h4>
          <ul class="key-points-list">
            ${ch.keyPoints.map(kp => `<li>${escapeHtml(kp)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <!-- Important Questions & Board Exam Trends -->
      ${ch.importantQuestions && ch.importantQuestions.length > 0 ? `
        <div class="digital-section-box" style="border-top: 3px solid #ef4444;">
          <h4 class="digital-section-heading" style="color: #ef4444;"><i class="fa-solid fa-circle-question"></i> Board Exam Important Questions</h4>
          ${ch.importantQuestions.map((q, i) => `
            <div class="qa-card">
              <div class="qa-question">
                <span style="color: #ef4444; font-weight:800;">Q${i+1}:</span>
                <span>${escapeHtml(q)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Navigation Between Chapters -->
      <div style="display: flex; justify-content: space-between; gap: 1rem; margin-top: 2rem;">
        <button class="btn btn-outline" id="btn-prev-ch" ${AppState.activeChapterIndex === 0 ? 'disabled style="opacity:0.5;"' : ''}>
          <i class="fa-solid fa-chevron-left"></i> Previous Chapter
        </button>
        <button class="btn btn-primary" id="btn-next-ch" ${AppState.activeChapterIndex === AppState.activeBook.chapters.length - 1 ? 'disabled style="opacity:0.5;"' : ''}>
          Next Chapter <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  `;

  // Apply current reader font size
  DOM.digitalContentViewport.style.fontSize = `${AppState.readerFontSize}px`;

  // Toggle completion inside reader
  const toggleBtn = DOM.digitalContentViewport.querySelector('.btn-toggle-ch-done');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      toggleChapterCompletion(ch.id);
      renderDigitalChapterNav();
      renderDigitalChapterContent();
    });
  }

  // Previous & Next navigation
  const prevBtn = DOM.digitalContentViewport.querySelector('#btn-prev-ch');
  if (prevBtn && AppState.activeChapterIndex > 0) {
    prevBtn.addEventListener('click', () => {
      AppState.activeChapterIndex--;
      renderDigitalChapterNav();
      renderDigitalChapterContent();
      DOM.digitalContentViewport.scrollTop = 0;
    });
  }

  const nextBtn = DOM.digitalContentViewport.querySelector('#btn-next-ch');
  if (nextBtn && AppState.activeChapterIndex < AppState.activeBook.chapters.length - 1) {
    nextBtn.addEventListener('click', () => {
      AppState.activeChapterIndex++;
      renderDigitalChapterNav();
      renderDigitalChapterContent();
      DOM.digitalContentViewport.scrollTop = 0;
    });
  }
}

function loadPdfViewer() {
  if (!AppState.activeBook) return;

  DOM.readerLoader.style.display = 'flex';
  const archiveId = AppState.activeBook.archiveId || 'std12maths1em2006tnbooks';
  
  // Embed Internet Archive Book Reader (Verified, reliable, flipbook)
  DOM.readerIframe.src = `https://archive.org/embed/${archiveId}`;

  DOM.readerIframe.onload = () => {
    DOM.readerLoader.style.display = 'none';
  };
}

function closeReaderModal() {
  DOM.readerModal.style.display = 'none';
  DOM.readerIframe.src = '';
  document.body.style.overflow = 'auto';
  AppState.activeBook = null;
}

// =========================================================
// MODAL 2: CHAPTER SYLLABUS & PROGRESS
// =========================================================
function openChaptersModal(bookId) {
  const book = AppState.books.find(b => b.id === bookId);
  if (!book) return;

  AppState.activeBook = book;

  DOM.modalBookTitle.textContent = book.title;
  DOM.modalBookMeta.textContent = `English Medium • ${book.chapters ? book.chapters.length : 0} Chapters`;
  if (DOM.modalBookIcon) {
    DOM.modalBookIcon.innerHTML = `<i class="fa-solid ${book.icon || 'fa-book'}"></i>`;
    DOM.modalBookIcon.style.color = book.accentColor || '#3b82f6';
  }
  
  renderChaptersList();

  DOM.chaptersModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function renderChaptersList() {
  if (!AppState.activeBook) return;

  const book = AppState.activeBook;
  const progress = getBookProgress(book.id);

  DOM.modalProgressText.textContent = `${progress.completed}/${progress.total} Chapters Completed`;
  DOM.modalProgressPercent.textContent = `${progress.percent}%`;
  DOM.modalProgressBar.style.width = `${progress.percent}%`;

  DOM.modalChaptersList.innerHTML = (book.chapters || []).map((ch, idx) => {
    const isCompleted = AppState.completedChapters.has(ch.id);

    return `
      <div class="chapter-item-card ${isCompleted ? 'completed' : ''}" id="card-${ch.id}">
        <div class="chapter-checkbox-wrapper">
          <input type="checkbox" class="chapter-checkbox" data-id="${ch.id}" ${isCompleted ? 'checked' : ''} title="Mark as finished">
        </div>
        <div class="chapter-details">
          <div class="chapter-header-row">
            <span class="chapter-num-badge" style="background: ${book.accentColor ? book.accentColor + '22' : 'var(--primary-light)'}; color: ${book.accentColor || 'var(--primary)'};">Chapter ${ch.no}</span>
            <h5 class="chapter-title-text">${escapeHtml(ch.title)}</h5>
          </div>
          <div class="chapter-topics-row">
            ${(ch.topics || []).map(t => `<span class="topic-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
        <button class="btn btn-outline btn-sm btn-read-ch-direct" data-index="${idx}" title="Open this chapter notes">
          <i class="fa-solid fa-book-open"></i> Read
        </button>
      </div>
    `;
  }).join('');

  // Attach direct chapter readers
  DOM.modalChaptersList.querySelectorAll('.btn-read-ch-direct').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      closeChaptersModal();
      openReaderModal(AppState.activeBook.id, idx);
    });
  });
}

function toggleChapterCompletion(chapterId) {
  if (AppState.completedChapters.has(chapterId)) {
    AppState.completedChapters.delete(chapterId);
    showToast('Chapter marked as uncompleted');
  } else {
    AppState.completedChapters.add(chapterId);
    showToast('Great job! Chapter marked as completed 🎉');
  }

  localStorage.setItem('tn12_completed_chapters', JSON.stringify([...AppState.completedChapters]));

  renderChaptersList();
  renderBooks();
  updateOverallProgress();
}

function markAllChapters(markDone) {
  if (!AppState.activeBook || !AppState.activeBook.chapters) return;

  AppState.activeBook.chapters.forEach(ch => {
    if (markDone) {
      AppState.completedChapters.add(ch.id);
    } else {
      AppState.completedChapters.delete(ch.id);
    }
  });

  localStorage.setItem('tn12_completed_chapters', JSON.stringify([...AppState.completedChapters]));
  renderChaptersList();
  renderBooks();
  updateOverallProgress();
  showToast(markDone ? 'All chapters marked as finished!' : 'All chapters reset.');
}

function closeChaptersModal() {
  DOM.chaptersModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// =========================================================
// BOOKMARKS
// =========================================================
function toggleBookmark(bookId) {
  if (AppState.bookmarks.has(bookId)) {
    AppState.bookmarks.delete(bookId);
    showToast('Removed from Bookmarks');
  } else {
    AppState.bookmarks.add(bookId);
    showToast('Saved to Bookmarks ⭐');
  }

  localStorage.setItem('tn12_bookmarks', JSON.stringify([...AppState.bookmarks]));
  updateBookmarkBadge();
  renderBooks();
}

// =========================================================
// MODAL 3: FORMULAS & NOTES
// =========================================================
function renderFormulaContent(subject) {
  const notes = typeof TN_REVISION_NOTES !== 'undefined' ? TN_REVISION_NOTES[subject] : null;
  if (!notes) return;

  DOM.formulaContentArea.innerHTML = `
    <h4 style="margin-bottom: 1rem; color: var(--text-primary); font-family: 'Outfit', sans-serif;">${notes.title}</h4>
    ${notes.sections.map(sec => `
      <div class="formula-section-card">
        <h5 class="formula-section-title"><i class="fa-solid fa-square-root-variable"></i> ${sec.heading}</h5>
        ${sec.items.map(item => `
          <div class="formula-item">
            <span>${escapeHtml(item)}</span>
            <button class="copy-formula-btn" data-text="${escapeHtml(item)}" title="Copy Formula">
              <i class="fa-regular fa-copy"></i>
            </button>
          </div>
        `).join('')}
      </div>
    `).join('')}
  `;

  // Attach copy listeners
  DOM.formulaContentArea.querySelectorAll('.copy-formula-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-text');
      navigator.clipboard.writeText(text).then(() => {
        showToast('Formula copied to clipboard!');
      });
    });
  });
}

function openFormulaModal() {
  DOM.formulaModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeFormulaModal() {
  DOM.formulaModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// =========================================================
// MODAL 4: POMODORO TIMER
// =========================================================
function initPomodoro() {
  if (DOM.pomoStreak) DOM.pomoStreak.textContent = AppState.pomodoro.streak;
  updatePomoDisplay();
}

function updatePomoDisplay() {
  const mins = Math.floor(AppState.pomodoro.secondsLeft / 60);
  const secs = AppState.pomodoro.secondsLeft % 60;
  if (DOM.pomoDisplay) {
    DOM.pomoDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
}

function startPomodoro() {
  if (AppState.pomodoro.isRunning) {
    clearInterval(AppState.pomodoro.timerId);
    AppState.pomodoro.isRunning = false;
    DOM.pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
    DOM.pomoStatus.textContent = 'Paused';
  } else {
    AppState.pomodoro.isRunning = true;
    DOM.pomoStartBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
    DOM.pomoStatus.textContent = AppState.pomodoro.mode === 'study' ? 'Studying in Progress 📖' : 'Break Time ☕';

    AppState.pomodoro.timerId = setInterval(() => {
      AppState.pomodoro.secondsLeft--;
      updatePomoDisplay();

      if (AppState.pomodoro.secondsLeft <= 0) {
        clearInterval(AppState.pomodoro.timerId);
        AppState.pomodoro.isRunning = false;
        DOM.pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Session';
        playTimerChime();

        if (AppState.pomodoro.mode === 'study') {
          AppState.pomodoro.streak++;
          localStorage.setItem('tn12_pomo_streak', AppState.pomodoro.streak);
          if (DOM.pomoStreak) DOM.pomoStreak.textContent = AppState.pomodoro.streak;
          showToast('Focus session completed! Great work 🌟 Take a break.');
          DOM.pomoStatus.textContent = 'Session Finished!';
        } else {
          showToast('Break ended! Ready to focus again? 💪');
          DOM.pomoStatus.textContent = 'Break Complete!';
        }
      }
    }, 1000);
  }
}

function resetPomodoro() {
  clearInterval(AppState.pomodoro.timerId);
  AppState.pomodoro.isRunning = false;
  AppState.pomodoro.secondsLeft = AppState.pomodoro.totalSeconds;
  updatePomoDisplay();
  DOM.pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Session';
  DOM.pomoStatus.textContent = 'Ready to Focus';
}

function playTimerChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    }
  } catch (e) {
    console.log('Audio chime not supported');
  }
}

function openTimerModal() {
  DOM.timerModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeTimerModal() {
  DOM.timerModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// =========================================================
// MODAL 5: MODEL PAPERS
// =========================================================
function renderModelPapers() {
  if (!DOM.papersTableBody || typeof TN_MODEL_PAPERS === 'undefined') return;

  DOM.papersTableBody.innerHTML = TN_MODEL_PAPERS.map(p => `
    <tr>
      <td><strong>${escapeHtml(p.subject)}</strong></td>
      <td>${escapeHtml(p.year)}</td>
      <td><span class="topic-chip">${escapeHtml(p.type)}</span></td>
      <td>
        <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Portal
        </a>
      </td>
    </tr>
  `).join('');
}

function openPapersModal() {
  DOM.papersModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closePapersModal() {
  DOM.papersModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// =========================================================
// TOAST HELPER
// =========================================================
let toastTimeout = null;
function showToast(message) {
  if (!DOM.toast) return;

  DOM.toastMessage.textContent = message;
  DOM.toast.style.display = 'flex';

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    DOM.toast.style.display = 'none';
  }, 2800);
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// =========================================================
// EVENT LISTENERS SETUP
// =========================================================
function setupEventListeners() {
  // Theme Toggle
  DOM.themeToggleBtn.addEventListener('click', toggleTheme);

  // Search Input
  DOM.globalSearch.addEventListener('input', (e) => {
    AppState.searchQuery = e.target.value;
    DOM.clearSearch.style.display = AppState.searchQuery ? 'flex' : 'none';
    renderBooks();
  });

  DOM.clearSearch.addEventListener('click', () => {
    DOM.globalSearch.value = '';
    AppState.searchQuery = '';
    DOM.clearSearch.style.display = 'none';
    renderBooks();
  });

  // Stream Pills
  DOM.streamPills.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      DOM.streamPills.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.currentStream = btn.getAttribute('data-stream');
      renderBooks();
    });
  });

  // Sort Selection
  DOM.sortSelect.addEventListener('change', (e) => {
    AppState.currentSort = e.target.value;
    renderBooks();
  });

  // View Mode
  DOM.viewGridBtn.addEventListener('click', () => {
    AppState.viewMode = 'grid';
    DOM.viewGridBtn.classList.add('active');
    DOM.viewListBtn.classList.remove('active');
    renderBooks();
  });

  DOM.viewListBtn.addEventListener('click', () => {
    AppState.viewMode = 'list';
    DOM.viewListBtn.classList.add('active');
    DOM.viewGridBtn.classList.remove('active');
    renderBooks();
  });

  // Reset Filters Buttons
  if (DOM.resetFiltersBtn) {
    DOM.resetFiltersBtn.addEventListener('click', resetAllFilters);
  }
  if (DOM.btnClearFilters) {
    DOM.btnClearFilters.addEventListener('click', resetAllFilters);
  }

  function resetAllFilters() {
    AppState.currentStream = 'all';
    AppState.searchQuery = '';
    AppState.currentSort = 'default';

    DOM.globalSearch.value = '';
    DOM.clearSearch.style.display = 'none';
    DOM.sortSelect.value = 'default';

    DOM.streamPills.querySelectorAll('.pill-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-stream') === 'all');
    });

    renderBooks();
    showToast('Search & filters reset');
  }

  // Delegated Actions on Book Cards
  DOM.booksGrid.addEventListener('click', (e) => {
    const target = e.target;

    // Read button
    const readBtn = target.closest('.btn-open-reader');
    if (readBtn) {
      const bookId = readBtn.getAttribute('data-id');
      openReaderModal(bookId);
      return;
    }

    // Chapters button
    const chaptersBtn = target.closest('.btn-view-chapters');
    if (chaptersBtn) {
      const bookId = chaptersBtn.getAttribute('data-id');
      openChaptersModal(bookId);
      return;
    }

    // Bookmark button
    const bookmarkBtn = target.closest('.bookmark-toggle-btn');
    if (bookmarkBtn) {
      const bookId = bookmarkBtn.getAttribute('data-id');
      toggleBookmark(bookId);
      return;
    }
  });

  // Modal Closers
  DOM.readerCloseBtn.addEventListener('click', closeReaderModal);
  DOM.chaptersModalClose.addEventListener('click', closeChaptersModal);
  DOM.formulaModalClose.addEventListener('click', closeFormulaModal);
  DOM.timerModalClose.addEventListener('click', closeTimerModal);
  DOM.papersModalClose.addEventListener('click', closePapersModal);

  // Close modals on clicking overlay backdrop
  [DOM.readerModal, DOM.chaptersModal, DOM.formulaModal, DOM.timerModal, DOM.papersModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        if (modal === DOM.readerModal) closeReaderModal();
        if (modal === DOM.chaptersModal) closeChaptersModal();
        if (modal === DOM.formulaModal) closeFormulaModal();
        if (modal === DOM.timerModal) closeTimerModal();
        if (modal === DOM.papersModal) closePapersModal();
      }
    });
  });

  // Reader Mode Tabs
  DOM.tabDigitalReader.addEventListener('click', () => switchReaderMode('digital'));
  DOM.tabPdfViewer.addEventListener('click', () => switchReaderMode('pdf'));
  DOM.btnBackToDigital.addEventListener('click', () => switchReaderMode('digital'));

  // Reader Font Size Controls
  if (DOM.btnFontInc) {
    DOM.btnFontInc.addEventListener('click', () => {
      if (AppState.readerFontSize < 24) {
        AppState.readerFontSize += 2;
        DOM.digitalContentViewport.style.fontSize = `${AppState.readerFontSize}px`;
      }
    });
  }
  if (DOM.btnFontDec) {
    DOM.btnFontDec.addEventListener('click', () => {
      if (AppState.readerFontSize > 12) {
        AppState.readerFontSize -= 2;
        DOM.digitalContentViewport.style.fontSize = `${AppState.readerFontSize}px`;
      }
    });
  }

  // Print Chapter Button
  if (DOM.btnPrintChapter) {
    DOM.btnPrintChapter.addEventListener('click', () => {
      window.print();
    });
  }

  // Reader Fullscreen
  DOM.readerFullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      DOM.readerModal.requestFullscreen?.().catch(err => {
        console.warn(`Fullscreen error: ${err.message}`);
      });
    } else {
      document.exitFullscreen?.();
    }
  });

  // Chapters Modal Actions
  DOM.modalChaptersList.addEventListener('change', (e) => {
    if (e.target.classList.contains('chapter-checkbox')) {
      const chapterId = e.target.getAttribute('data-id');
      toggleChapterCompletion(chapterId);
    }
  });

  DOM.modalOpenReaderBtn.addEventListener('click', () => {
    if (AppState.activeBook) {
      closeChaptersModal();
      openReaderModal(AppState.activeBook.id);
    }
  });

  DOM.modalMarkAllBtn.addEventListener('click', () => {
    if (!AppState.activeBook) return;
    const progress = getBookProgress(AppState.activeBook.id);
    const allDone = progress.completed === progress.total;
    markAllChapters(!allDone);
  });

  // Formula Modal Triggers & Tabs
  DOM.btnOpenFormulas.addEventListener('click', openFormulaModal);
  if (DOM.footerFormulaLink) DOM.footerFormulaLink.addEventListener('click', (e) => { e.preventDefault(); openFormulaModal(); });

  DOM.formulaTabs.querySelectorAll('.formula-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      DOM.formulaTabs.querySelectorAll('.formula-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const subject = btn.getAttribute('data-subject');
      renderFormulaContent(subject);
    });
  });

  // Timer Modal Triggers & Controls
  DOM.btnOpenTimer.addEventListener('click', openTimerModal);
  if (DOM.footerTimerLink) DOM.footerTimerLink.addEventListener('click', (e) => { e.preventDefault(); openTimerModal(); });

  DOM.pomoStartBtn.addEventListener('click', startPomodoro);
  DOM.pomoResetBtn.addEventListener('click', resetPomodoro);

  document.querySelectorAll('.pomo-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pomo-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const seconds = parseInt(btn.getAttribute('data-time'), 10);
      const mode = btn.getAttribute('data-mode');
      AppState.pomodoro.totalSeconds = seconds;
      AppState.pomodoro.mode = mode;
      resetPomodoro();
    });
  });

  // Papers Modal Triggers
  DOM.btnOpenPapers.addEventListener('click', openPapersModal);
  if (DOM.footerPapersLink) DOM.footerPapersLink.addEventListener('click', (e) => { e.preventDefault(); openPapersModal(); });

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeReaderModal();
      closeChaptersModal();
      closeFormulaModal();
      closeTimerModal();
      closePapersModal();
    }
  });
}
