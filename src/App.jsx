import { useState } from "react";
import "./App.css";

const englishDrive =
  "https://drive.google.com/drive/folders/1gDSIJM1EKQVr5Mb5kpfABSHhJ1G9qSCb";

const hinglishDrive =
  "https://drive.google.com/drive/folders/1wQXT0B2CdQrmqthKq-ZbWz6gK86uzWEA";

function App() {

  // Mobile menu ki state
  // false = menu closed
  // true = menu open
  const [menuOpen, setMenuOpen] = useState(false);

  // Menu link par click hone ke baad menu close karega
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        {/* Logo and Website Name */}

        <div className="brand">

          <div className="brand-logo">
            📚
          </div>

          <div>
            <h1>Class Notes</h1>
            <p>Your Learning Partner</p>
          </div>

        </div>


        {/* ================= DESKTOP NAVBAR ================= */}

        <div className="nav-links">

          <a
            href="#home"
            className="active"
          >
            🏠 Home
          </a>

          <a href="#about">
            ℹ️ About
          </a>

          <a href="#contact">
            ✉️ Contact
          </a>

        </div>


        {/* ================= MOBILE MENU BUTTON ================= */}

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>


        {/* ================= MOBILE MENU ================= */}

        {menuOpen && (

          <div className="mobile-menu">

            <a
              href="#home"
              onClick={closeMenu}
            >
              🏠 Home
            </a>

            <a
              href="#about"
              onClick={closeMenu}
            >
              ℹ️ About
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
            >
              ✉️ Contact
            </a>

          </div>

        )}

      </nav>


      {/* ================= HERO ================= */}

      <section
        className="hero"
        id="home"
      >

        <div className="hero-content">

          <div className="hero-text">

            <div className="badge">
              🎓 Student Learning Portal
            </div>

            <h2>
              Welcome to
              <br />
              Class <span>Notes</span>
            </h2>

            <div className="blue-line"></div>

            <p>
              Access your daily class notes anytime, anywhere.
              Choose your preferred language to continue.
            </p>

            <div className="learn-badge">
              ✨ Learn · Practice · Grow
            </div>

          </div>


          {/* ================= BOOK ILLUSTRATION ================= */}

          <div className="book-area">

            <div className="book-stack">

              <div className="book book-blue">
                📘
              </div>

              <div className="book book-purple">
                📕
              </div>

              <div className="book book-orange">
                📙
              </div>

            </div>

            <div className="open-book">
              📖
            </div>

            <div className="plant">
              🪴
            </div>

          </div>

        </div>

      </section>


      {/* ================= MAIN CONTENT ================= */}

      <main className="main">

        {/* ================= NOTES SECTION ================= */}

        <section className="notes-section">

          <div className="section-title">

            <h2>
              Select Your Notes
            </h2>

            <p>
              Choose the language you prefer for studying.
            </p>

            <div className="small-line"></div>

          </div>


          <div className="notes-grid">

            {/* ================= ENGLISH NOTES ================= */}

            <div className="note-card">

              <div className="note-icon english-icon">
                🇬🇧
              </div>

              <div className="note-content">

                <h3>
                  English Notes
                </h3>

                <p>
                  Access daily class notes in English.
                  View and download notes from Google Drive.
                </p>

                <a
                  href={englishDrive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drive-btn"
                >
                  <span>▶</span>

                  Open English Notes

                  <b>↗</b>
                </a>

              </div>

            </div>


            {/* ================= HINGLISH NOTES ================= */}

            <div className="note-card hinglish-card">

              <div className="note-icon hinglish-icon">
                📝
              </div>

              <div className="note-content">

                <h3>
                  Hinglish Notes
                </h3>

                <p>
                  Access daily class notes in Hinglish.
                  Easy to understand and revise.
                </p>

                <a
                  href={hinglishDrive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drive-btn hinglish-btn"
                >
                  <span>▶</span>

                  Open Hinglish Notes

                  <b>↗</b>
                </a>

              </div>

            </div>

          </div>

        </section>


        {/* ================= HOW TO USE ================= */}

        <section
          className="how-to"
          id="about"
        >

          <div className="bulb">
            💡
          </div>

          <div>

            <h3>
              How to use?
            </h3>

            <p>
              Click on your preferred notes language.
              You will be redirected to Google Drive where
              you can view or download the daily notes easily.
            </p>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer
        className="footer"
        id="contact"
      >

        <div className="footer-left">

          <div className="graduation">
            🎓
          </div>

          <div>

            <strong>
              © 2026 Class Notes
            </strong>

            <p>
              All rights reserved.
            </p>

          </div>

        </div>


        <div className="footer-right">
          Thank you for being a part of our learning journey. 🚀
        </div>

      </footer>

    </div>
  );
}

export default App;