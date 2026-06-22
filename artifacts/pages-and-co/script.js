/* ============================================================
   Pages & Co Library — script.js
   Vanilla JS: no frameworks, no dependencies
   ============================================================ */

/* ── DATA ──────────────────────────────────────────────────── */
const BOOKS = [
  { id: 1,  title: "The Midnight Library",     author: "Matt Haig",           category: "fiction",          price: 14.99, emoji: "📗", badge: "Bestseller",  desc: "Between life and death there is a library — and its books give Nora Seed a chance to undo her regrets." },
  { id: 2,  title: "A Brief History of Time",  author: "Stephen Hawking",      category: "science",          price: 12.99, emoji: "🌌", badge: "Classic",     desc: "Hawking's landmark guide to the cosmos, from the Big Bang to black holes." },
  { id: 3,  title: "Atomic Habits",            author: "James Clear",          category: "self-development", price: 16.99, emoji: "⚡", badge: "Top Pick",    desc: "Tiny changes, remarkable results — the definitive guide to building good habits." },
  { id: 4,  title: "Sapiens",                  author: "Yuval Noah Harari",    category: "history",          price: 15.99, emoji: "🦴", badge: "",            desc: "A brief history of humankind — from the Stone Age to Silicon Valley." },
  { id: 5,  title: "The Great Gatsby",         author: "F. Scott Fitzgerald",  category: "fiction",          price: 9.99,  emoji: "🥂", badge: "Classic",     desc: "A dazzling portrait of the Jazz Age and one man's impossible dream." },
  { id: 6,  title: "Zero to One",              author: "Peter Thiel",          category: "business",         price: 13.99, emoji: "🚀", badge: "Must-Read",   desc: "What valuable company is nobody building? The contrarian guide to startups." },
  { id: 7,  title: "The Very Hungry Caterpillar", author: "Eric Carle",       category: "children",         price: 8.99,  emoji: "🐛", badge: "Timeless",    desc: "The beloved counting book that has delighted children for over 50 years." },
  { id: 8,  title: "Educated",                 author: "Tara Westover",        category: "self-development", price: 14.99, emoji: "🎓", badge: "",            desc: "A memoir about the transformative power of education and the courage to find your own truth." },
  { id: 9,  title: "Cosmos",                   author: "Carl Sagan",           category: "science",          price: 17.99, emoji: "🔭", badge: "Staff Pick",  desc: "Sagan's classic celebration of science and the universe we inhabit." },
  { id: 10, title: "Thinking, Fast and Slow",  author: "Daniel Kahneman",      category: "self-development", price: 15.49, emoji: "🧠", badge: "",            desc: "Nobel laureate Kahneman reveals the two systems that drive the way we think." },
  { id: 11, title: "The Lean Startup",         author: "Eric Ries",            category: "business",         price: 13.49, emoji: "💡", badge: "",            desc: "How today's entrepreneurs use continuous innovation to create radically successful businesses." },
  { id: 12, title: "Where the Wild Things Are", author: "Maurice Sendak",      category: "children",         price: 9.49,  emoji: "👾", badge: "Classic",     desc: "Max sails to where the wild things are — a timeless story of imagination." },
  { id: 13, title: "Guns, Germs & Steel",      author: "Jared Diamond",        category: "history",          price: 14.49, emoji: "⚔️",  badge: "Pulitzer",    desc: "Why civilizations developed the way they did — a masterwork of popular history." },
  { id: 14, title: "Dune",                     author: "Frank Herbert",         category: "fiction",          price: 12.49, emoji: "🏜️", badge: "Epic",        desc: "An epic tale of politics, religion, ecology and power set on a desert planet." },
  { id: 15, title: "The Body",                 author: "Bill Bryson",           category: "science",          price: 14.99, emoji: "🫀", badge: "",            desc: "A guide to the human body — its organs, systems, and miraculous inner life." },
  { id: 16, title: "Good to Great",            author: "Jim Collins",           category: "business",         price: 16.49, emoji: "📈", badge: "Classic",     desc: "Why some companies make the leap from good to great — and others don't." },
];

const FEATURED = [
  { ...BOOKS[0],  desc: BOOKS[0].desc  },
  { ...BOOKS[2],  desc: BOOKS[2].desc  },
  { ...BOOKS[8],  desc: BOOKS[8].desc  },
  { ...BOOKS[13], desc: BOOKS[13].desc },
  { ...BOOKS[3],  desc: BOOKS[3].desc  },
];

/* ── STATE ──────────────────────────────────────────────────── */
const state = {
  wishlist: new Set(),
  activeFilter: "all",
  searchQuery: "",
  carouselIndex: 0,
  carouselTotal: FEATURED.length,
  carouselTimer: null,
  darkMode: false,
};

/* ── DOM HELPERS ─────────────────────────────────────────────── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── NAVBAR ──────────────────────────────────────────────────── */
function initNavbar() {
  const navbar    = $("#navbar");
  const hamburger = $("#hamburger");
  const navLinks  = $("#navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  navLinks.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });

  // Close on outside click
  document.addEventListener("click", e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
}

/* ── DARK MODE ───────────────────────────────────────────────── */
function initTheme() {
  const btn = $("#themeToggle");
  const stored = localStorage.getItem("pagesco-theme");
  if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    enableDark(false);
  }

  btn.addEventListener("click", () => {
    state.darkMode ? enableLight() : enableDark(true);
  });
}

function enableDark(save = true) {
  document.body.classList.add("dark");
  state.darkMode = true;
  $("#themeToggle").textContent = "☀️";
  if (save) localStorage.setItem("pagesco-theme", "dark");
}

function enableLight() {
  document.body.classList.remove("dark");
  state.darkMode = false;
  $("#themeToggle").textContent = "🌙";
  localStorage.setItem("pagesco-theme", "light");
}

/* ── SEARCH ──────────────────────────────────────────────────── */
function initSearch() {
  const input = $("#searchInput");
  const wrap  = input.closest(".search-wrap");

  input.addEventListener("input", () => {
    state.searchQuery = input.value.trim().toLowerCase();
    renderBooks();
  });

  // Toggle open state on icon click / focus
  input.addEventListener("focus", () => wrap.classList.add("open"));
  input.addEventListener("blur",  () => { if (!input.value) wrap.classList.remove("open"); });

  $(".search-icon").addEventListener("click", () => {
    wrap.classList.add("open");
    input.focus();
  });
}

/* ── FILTER ──────────────────────────────────────────────────── */
function initFilters() {
  $(".filter-bar").addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    $$(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.activeFilter = btn.dataset.filter;
    renderBooks();
  });

  // Category cards also filter
  $$(".category-card").forEach(card => {
    card.addEventListener("click", e => {
      e.preventDefault();
      const cat = card.dataset.cat;
      state.activeFilter = cat;
      $$(".filter-btn").forEach(b => b.classList.remove("active"));
      const matching = $(`.filter-btn[data-filter="${cat}"]`);
      if (matching) matching.classList.add("active");
      renderBooks();
      document.getElementById("books").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ── RENDER BOOKS ────────────────────────────────────────────── */
function getFilteredBooks() {
  return BOOKS.filter(book => {
    const matchFilter = state.activeFilter === "all" || book.category === state.activeFilter;
    const matchSearch = !state.searchQuery ||
      book.title.toLowerCase().includes(state.searchQuery) ||
      book.author.toLowerCase().includes(state.searchQuery) ||
      book.category.toLowerCase().includes(state.searchQuery);
    return matchFilter && matchSearch;
  });
}

function renderBooks() {
  const grid      = $("#booksGrid");
  const noResults = $("#noResults");
  const books     = getFilteredBooks();

  noResults.hidden = books.length > 0;
  grid.innerHTML   = "";

  books.forEach((book, i) => {
    const wishlisted = state.wishlist.has(book.id);
    const card = document.createElement("article");
    card.className = "book-card";
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="book-cover" style="background:${coverGradient(book.category)}">
        <span aria-hidden="true">${book.emoji}</span>
        ${book.badge ? `<span class="book-badge">${book.badge}</span>` : ""}
      </div>
      <div class="book-body">
        <p class="book-category">${formatCategory(book.category)}</p>
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">${book.author}</p>
        <div class="book-footer">
          <span class="book-price">$${book.price.toFixed(2)}</span>
          <button class="wishlist-btn ${wishlisted ? "wishlisted" : ""}"
                  data-id="${book.id}"
                  aria-label="${wishlisted ? "Remove from wishlist" : "Add to wishlist"}">
            <span class="heart" aria-hidden="true">${wishlisted ? "❤️" : "🤍"}</span>
            ${wishlisted ? "Saved" : "Wishlist"}
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Delegate wishlist clicks
  grid.addEventListener("click", handleWishlistClick, { once: true });
}

function handleWishlistClick(e) {
  const btn = e.target.closest(".wishlist-btn");
  if (!btn) {
    // Re-attach listener
    $("#booksGrid").addEventListener("click", handleWishlistClick, { once: true });
    return;
  }
  const id = Number(btn.dataset.id);
  const book = BOOKS.find(b => b.id === id);
  if (!book) return;

  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    showToast(`Removed "${book.title}" from wishlist`);
  } else {
    state.wishlist.add(id);
    showToast(`❤️ "${book.title}" added to wishlist!`);
  }

  // Update just this card button
  const heart = btn.querySelector(".heart");
  const wishlisted = state.wishlist.has(id);
  btn.classList.toggle("wishlisted", wishlisted);
  btn.setAttribute("aria-label", wishlisted ? "Remove from wishlist" : "Add to wishlist");
  heart.textContent = wishlisted ? "❤️" : "🤍";
  if (wishlisted) heart.classList.add("_anim");
  setTimeout(() => heart.classList.remove("_anim"), 300);
  btn.textContent = "";
  btn.appendChild(heart);
  btn.append(wishlisted ? " Saved" : " Wishlist");

  // Re-attach after handling
  setTimeout(() => {
    $("#booksGrid").addEventListener("click", handleWishlistClick, { once: true });
  }, 0);
}

/* ── CAROUSEL ────────────────────────────────────────────────── */
function initCarousel() {
  const track = $("#carouselTrack");
  const dots  = $("#carouselDots");

  // Build slides
  FEATURED.forEach((book, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.setAttribute("role", "tabpanel");
    slide.setAttribute("aria-label", `Featured book ${i + 1}: ${book.title}`);
    slide.innerHTML = `
      <div class="carousel-cover" aria-hidden="true">${book.emoji}</div>
      <div class="carousel-info">
        <p class="carousel-category">${formatCategory(book.category)}</p>
        <h3 class="carousel-title">${book.title}</h3>
        <p class="carousel-author">by ${book.author}</p>
        <p class="carousel-desc">${book.desc}</p>
        <span class="carousel-price">$${book.price.toFixed(2)}</span>
      </div>
    `;
    track.appendChild(slide);

    // dot
    const dot = document.createElement("button");
    dot.className = `carousel-dot${i === 0 ? " active" : ""}`;
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
    dot.addEventListener("click", () => goToSlide(i));
    dots.appendChild(dot);
  });

  $("#prevBtn").addEventListener("click", () => {
    goToSlide((state.carouselIndex - 1 + state.carouselTotal) % state.carouselTotal);
  });
  $("#nextBtn").addEventListener("click", () => {
    goToSlide((state.carouselIndex + 1) % state.carouselTotal);
  });

  // Auto-advance
  startCarouselTimer();

  // Pause on hover
  const wrapper = $(".carousel-wrapper");
  wrapper.addEventListener("mouseenter", stopCarouselTimer);
  wrapper.addEventListener("mouseleave", startCarouselTimer);

  // Touch/swipe
  let touchStartX = 0;
  track.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      goToSlide((state.carouselIndex + (dx < 0 ? 1 : -1) + state.carouselTotal) % state.carouselTotal);
    }
  });

  // Keyboard
  wrapper.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft")  goToSlide((state.carouselIndex - 1 + state.carouselTotal) % state.carouselTotal);
    if (e.key === "ArrowRight") goToSlide((state.carouselIndex + 1) % state.carouselTotal);
  });
}

function goToSlide(index) {
  state.carouselIndex = index;
  $("#carouselTrack").style.transform = `translateX(-${index * 100}%)`;
  $$(".carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
    dot.setAttribute("aria-selected", String(i === index));
  });
  stopCarouselTimer();
  startCarouselTimer();
}

function startCarouselTimer() {
  stopCarouselTimer();
  state.carouselTimer = setTimeout(() => {
    goToSlide((state.carouselIndex + 1) % state.carouselTotal);
    startCarouselTimer();
  }, 5000);
}

function stopCarouselTimer() {
  clearTimeout(state.carouselTimer);
}

/* ── CONTACT FORM ────────────────────────────────────────────── */
function initContactForm() {
  const form    = $("#contactForm");
  const success = $("#formSuccess");

  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;

    ["name", "email", "message"].forEach(field => {
      const el = form.elements[field];
      if (!el.value.trim() || (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))) {
        el.classList.add("invalid");
        valid = false;
        el.addEventListener("input", () => el.classList.remove("invalid"), { once: true });
      }
    });

    if (!valid) return;

    const btn = form.querySelector("button[type=submit]");
    btn.textContent = "Sending…";
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = "Send Message";
      btn.disabled = false;
      success.classList.remove("hidden");
      setTimeout(() => success.classList.add("hidden"), 4000);
    }, 800);
  });
}

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );
  $$(".reveal").forEach(el => observer.observe(el));
}

/* ── TOAST ───────────────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  const toast = $("#toast");
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* ── HELPERS ─────────────────────────────────────────────────── */
function formatCategory(cat) {
  const map = {
    fiction:          "Fiction",
    science:          "Science",
    history:          "History",
    "self-development": "Self-Development",
    business:         "Business",
    children:         "Children's",
  };
  return map[cat] || cat;
}

function coverGradient(cat) {
  const map = {
    fiction:          "linear-gradient(135deg,#d4a574,#c07850)",
    science:          "linear-gradient(135deg,#6b9bc4,#4a7a9b)",
    history:          "linear-gradient(135deg,#b8956a,#8a6040)",
    "self-development": "linear-gradient(135deg,#7ab88a,#4a8a5e)",
    business:         "linear-gradient(135deg,#c4a06a,#9a7040)",
    children:         "linear-gradient(135deg,#e8b4c8,#c88aa0)",
  };
  return map[cat] || "linear-gradient(135deg,#c9956e,#8b5e3c)";
}

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ─────────────────────────── */
function initSmoothScroll() {
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = document.querySelector(".navbar").offsetHeight + 16;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
  });
}

/* ── INIT ────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavbar();
  initSearch();
  initFilters();
  renderBooks();
  initCarousel();
  initContactForm();
  initReveal();
  initSmoothScroll();
});
