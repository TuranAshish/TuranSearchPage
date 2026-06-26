"use client";

import { useState, type FormEvent } from "react";

const quickSearches = [
  "Latest technology news",
  "Learn programming",
  "Weather today",
  "Artificial intelligence",
];

const surpriseSearches = [
  "How does the internet work?",
  "Interesting facts about space",
  "Best programming projects for beginners",
  "Why is the ocean blue?",
  "History of artificial intelligence",
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="search-icon">
      <path
        d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  function performSearch(searchQuery: string) {
    const cleanedQuery = searchQuery.trim();

    if (!cleanedQuery) {
      return;
    }

    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
      cleanedQuery,
    )}`;

    window.location.assign(googleSearchUrl);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    performSearch(query);
  }

  function handleSurpriseSearch() {
    const randomIndex = Math.floor(Math.random() * surpriseSearches.length);
    const randomSearch = surpriseSearches[randomIndex];

    setQuery(randomSearch);
    performSearch(randomSearch);
  }

  function toggleTheme() {
    setDarkMode((currentMode) => {
      const newMode = !currentMode;

      document.documentElement.dataset.theme = newMode ? "dark" : "light";

      return newMode;
    });
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="small-brand" href="/" aria-label="TuranSearch home">
          <span className="small-brand-mark">T</span>
          <span>TuranSearch</span>
        </a>

        <nav className="navigation" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#about">About</a>

          <button
            type="button"
            className="theme-button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Use light mode" : "Use dark mode"}
            title={darkMode ? "Use light mode" : "Use dark mode"}
          >
            {darkMode ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <div className="brand-lockup">
            <div className="brand-symbol" aria-hidden="true">
              <span>T</span>
              <SearchIcon />
            </div>

            <h1>
              <span>Turan</span>
              <strong>Search</strong>
            </h1>
          </div>

          <p className="hero-description">
            A cleaner, faster and beautifully simple way to explore the web.
          </p>

          <form className="search-form" onSubmit={handleSubmit}>
            <div className="search-field">
              <SearchIcon />

              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the web..."
                aria-label="Search the web"
                autoComplete="off"
                autoFocus
              />

              {query && (
                <button
                  type="button"
                  className="clear-button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="search-actions">
              <button type="submit" className="primary-button">
                <SearchIcon />
                Search the web
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={handleSurpriseSearch}
              >
                Surprise me
              </button>
            </div>
          </form>

          <div className="quick-searches">
            <span>Popular:</span>

            <div className="quick-search-list">
              {quickSearches.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setQuery(item);
                    performSearch(item);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="feature-section" id="features">
          <article className="feature-card">
            <div className="feature-icon">01</div>
            <h2>Simple by design</h2>
            <p>
              A distraction-free search experience focused on what you are
              looking for.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">02</div>
            <h2>Fast and responsive</h2>
            <p>
              Built with modern technology for a smooth experience across
              computers, tablets and phones.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">03</div>
            <h2>Made for everyone</h2>
            <p>
              Clear typography, keyboard-friendly controls and an accessible
              interface.
            </p>
          </article>
        </section>

        <section className="about-section" id="about">
          <div>
            <span className="eyebrow">About TuranSearch</span>
            <h2>Search without the clutter.</h2>
          </div>

          <p>
            TuranSearch is being developed as a modern web-search experience.
            This first version uses Google to provide live search results while
            we build the dedicated TuranSearch results system.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} TuranSearch</p>

        <div>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="mailto:contact.ashish.turan@gmail.com">Contact</a>
        </div>
      </footer>
    </div>
  );
}
