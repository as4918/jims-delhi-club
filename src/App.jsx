
import {
  ArrowDown,
  ArrowUpRight,
  Camera as CameraIcon,
  MapPin,
  Menu,
  X,
  Clock,
  Heart
} from "lucide-react";

import { useState } from "react";
import "./App.css";

const instagram =
  "https://www.instagram.com/jims_delhi_club/";

const directions =
  "https://www.google.com/maps/search/?api=1&query=72+Albert+Street+Dundee+DD4+6QH+Scotland";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          JIM'S <span>DELHI CLUB</span>
          <small>DU N D E E · SCOTLAND</small>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#about" onClick={closeMenu}>OUR STORY</a>
          <a href="#menu" onClick={closeMenu}>THE MENU</a>
          <a href="#visit" onClick={closeMenu}>FIND US</a>

          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
            onClick={closeMenu}
          >
            FOLLOW ALONG <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="eyebrow light">
            A LITTLE BIT OF DELHI IN DUNDEE
          </span>

          <h1>
            BIG FLAVOUR.
            <br />
            <em>DELHI SOUL.</em>
          </h1>

          <p>
            A taste of India's vibrant food culture,
            right here on Albert Street.
          </p>

          <a href="#about" className="primary-button">
            DISCOVER OUR WORLD <ArrowDown size={16} />
          </a>
        </div>

        <div className="hero-bottom">
          <span>72 ALBERT STREET · DUNDEE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

        <span className="hero-number">01 / 04</span>
      </section>

      {/* OUR STORY */}
      <section className="intro section-pad" id="about">
        <div className="intro-side">
          <span className="eyebrow">
            NOT YOUR ORDINARY FOOD STOP
          </span>

          <span className="vertical-note">
            MADE WITH CHARACTER · SERVED WITH SOUL
          </span>
        </div>

        <div className="intro-main">
          <h2>
            A LITTLE DELHI.
            <br />
            <em>A LOT OF HEART.</em>
          </h2>

          <p className="intro-copy">
            Inspired by the energy and character of Delhi's food culture,
            Jim's Delhi Club brings an Indian food concept to Dundee.
            Expect personality, curiosity and a menu worth keeping an eye on.
          </p>

          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            GET TO KNOW US <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="photo-strip">
        <div className="photo-caption">
          <span>GOOD FOOD.</span>
          <span>GOOD COMPANY.</span>
          <span>GOOD TIMES.</span>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section section-pad" id="menu">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT'S COOKING?</span>
            <h2>THE <em>MENU.</em></h2>
          </div>

          <span className="menu-stamp">
            ALWAYS<br />
            SOMETHING<br />
            TO DISCOVER
          </span>
        </div>

        <div className="menu-feature">
          <div className="menu-image" />

          <div className="menu-info">
            <span className="eyebrow light">
              FRESH FROM THE CLUB
            </span>

            <h3>
              NO TWO VISITS
              <br />
              NEED TO BE
              <br />
              <em>THE SAME.</em>
            </h3>

            <p>
              Our menu is ever-evolving. For the latest dishes,
              availability and prices, check directly with the restaurant
              on Instagram.
            </p>

            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              className="primary-button light-button"
            >
              EXPLORE THE LATEST MENU <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <p className="menu-note">
          MENU DETAILS AND PRICES ARE SUBJECT TO CHANGE.
          PLEASE CHECK THE RESTAURANT'S LATEST UPDATES.
        </p>
      </section>

      {/* QUOTE */}
      <section className="quote-section">
        <span className="eyebrow light">
          THE DELHI STATE OF MIND
        </span>

        <h2>
          COME HUNGRY.
          <br />
          LEAVE <em>HAPPY.</em>
        </h2>

        <a
          href={instagram}
          target="_blank"
          rel="noreferrer"
          className="quote-link"
        >
          FOLLOW OUR JOURNEY <ArrowUpRight size={17} />
        </a>
      </section>

      {/* VISIT */}
      <section className="visit-section section-pad" id="visit">
        <div className="visit-heading">
          <span className="eyebrow">YOUR NEXT STOP</span>

          <h2>
            FIND <em>US.</em>
          </h2>

          <p>
            A little corner of Delhi, waiting to be discovered
            in the heart of Dundee.
          </p>
        </div>

        <div className="visit-grid">
          <div className="visit-card">
            <MapPin size={24} />

            <span className="eyebrow">COME FIND US</span>

            <h3>72 Albert Street</h3>

            <p>
              Dundee, DD4 6QH
              <br />
              Scotland
            </p>

            <a
              href={directions}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              GET DIRECTIONS <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="visit-card">
            <Clock size={24} />

            <span className="eyebrow">BEFORE YOU VISIT</span>

            <h3>Check the latest updates.</h3>

            <p>
              Opening information and availability can change.
              Check Instagram for the latest details before
              making your trip.
            </p>

            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              VIEW UPDATES <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="visit-card">
            <CameraIcon size={24} />

            <span className="eyebrow">LET'S CONNECT</span>

            <h3>Stay in the loop.</h3>

            <p>
              Follow Jim's Delhi Club for restaurant news,
              food updates and the latest happenings.
            </p>

            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              @JIMS_DELHI_CLUB <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            JIM'S <span>DELHI CLUB</span>

            <small>
              A LITTLE BIT OF DELHI IN DUNDEE.
            </small>
          </div>

          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            className="footer-social"
          >
            <CameraIcon size={19} /> FOLLOW ALONG
          </a>
        </div>

        <div className="footer-bottom">
          <span>72 ALBERT STREET, DUNDEE, SCOTLAND</span>

          <span>INDEPENDENT CONCEPT WEBSITE · 2026</span>

          <span>
            MADE WITH <Heart size={12} /> AND CURIOSITY.
          </span>
        </div>
      </footer>
    </main>
  );
}

export default App;
