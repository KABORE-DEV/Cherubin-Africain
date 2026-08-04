"use client";

import { useState } from "react";

const whatsapp =
  "https://wa.me/22657023486?text=Bonjour%20Ch%C3%A9rubin%20d%E2%80%99Afrique%2C%20je%20souhaite%20vous%20inviter%20pour%20un%20%C3%A9v%C3%A9nement.";

const services = [
  {
    number: "01",
    title: "Live",
    text: "Une présence scénique forte, une voix généreuse et une énergie qui fait vibrer votre public.",
  },
  {
    number: "02",
    title: "Semi-live",
    text: "Une formule souple et élégante, idéale pour créer une ambiance musicale mémorable.",
  },
  {
    number: "03",
    title: "Mariages",
    text: "Des moments d’émotion, de joie et de communion pour accompagner votre plus beau jour.",
  },
  {
    number: "04",
    title: "Cérémonies",
    text: "Galas, anniversaires, événements privés ou professionnels : on gère ça bien.",
  },
];

const gallery = [
  { src: "/photos/photo1.jpeg", label: "Concert live", className: "wide" },
  { src: "/photos/photo2.jpeg", label: "Portrait d’artiste", className: "tall" },
  { src: "/photos/photo3.jpeg", label: "Prestation & Mariage", className: "wide" },
];

const videos = [
  {
    title: "Performance Live 01",
    subtitle: "Extrait vidéo 1",
    src: "/videos/video1.mp4",
  },
  {
    title: "Performance Live 02",
    subtitle: "Extrait vidéo 2",
    src: "/videos/video2.mp4",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  return (
    <main>
      <header className="nav-shell">
        <a className="brand" href="#accueil" aria-label="Accueil">
          Chérubin <span>d’Afrique</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "open" : ""} aria-label="Navigation principale">
          {[
            ["Accueil", "accueil"],
            ["À propos", "a-propos"],
            ["Prestations", "prestations"],
            ["Galerie", "galerie"],
            ["Vidéos", "videos"],
            ["Contact", "contact"],
          ].map(([item, target]) => (
              <a
                key={item}
                href={`#${target}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ),
          )}
        </nav>
      </header>

      <section className="hero" id="accueil">
        <div className="hero-image" role="img" aria-label="Artiste en performance sur scène" />
        <div className="hero-glow" />
        <div className="hero-content">
          <p className="eyebrow">Artiste • Live • Semi-live</p>
          <h1>
            Chérubin
            <br />
            d’Afrique
          </h1>
          <p className="hero-tagline">
            Du live qui rassemble.
            <br />
            Des émotions qui restent.
          </p>
          <div className="actions">
            <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">
              Inviter l’artiste <span>↗</span>
            </a>
            <a className="button ghost" href="#a-propos">
              Découvrir son univers
            </a>
          </div>
        </div>
        <div className="scroll-note">
          <span>Découvrir</span>
          <i />
        </div>
      </section>

      <section className="about section" id="a-propos">
        <div className="section-kicker">01 — L’artiste</div>
        <div className="about-grid">
          <h2>
            Une voix,
            <br />
            <em>plusieurs univers.</em>
          </h2>
          <div className="about-copy">
            <p className="lead">
              Chérubin d’Afrique est un artiste talentueux qui voyage avec aisance
              entre plusieurs styles musicaux.
            </p>
            <p>
              Sur scène, sa voix, sa proximité avec le public et son énergie font de
              chaque prestation un moment unique. En live comme en semi-live, il
              adapte son univers à votre événement et à votre audience.
            </p>
            <div className="genres" aria-label="Styles musicaux">
              <span>Afro</span>
              <span>Variété</span>
              <span>Ambiance</span>
              <span>Acoustique</span>
              <span>Live</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services section" id="prestations">
        <div className="section-heading">
          <div>
            <div className="section-kicker light">02 — Prestations</div>
            <h2>Une formule pour chaque moment.</h2>
          </div>
          <p>
            Des prestations pensées pour votre ambiance, votre public et l’émotion
            que vous souhaitez créer.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.title}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Réserver : ${service.title}`}>
                En savoir plus <b>↗</b>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery section" id="galerie">
        <div className="section-heading gallery-heading">
          <div>
            <div className="section-kicker">03 — En images</div>
            <h2>L’énergie en scène.</h2>
          </div>
          <p>Quelques instants, une même passion : faire vivre la musique.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((image) => (
            <figure className={image.className} key={image.src}>
              <img src={image.src} alt={image.label}  />
              <figcaption>
                <span>{image.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="videos section" id="videos">
        <div className="video-copy">
          <div className="section-kicker light">04 — Vidéos</div>
          <h2>
            Regardez.
            <br />
            <em>Écoutez.</em>
            <br />
            Ressentez.
          </h2>
          <p>
            Découvrez en vidéo les performances live et l’énergie de Chérubin d’Afrique.
          </p>
        </div>
        <div className="video-stage">
          <div className="video-player-wrapper">
            <video
              key={videos[activeVideoIndex].src}
              src={videos[activeVideoIndex].src}
              poster="/photos/photo2.jpeg"
              controls
              playsInline
              className="main-video-player"
            />
          </div>
          <div className="video-playlist">
            {videos.map((vid, idx) => (
              <button
                key={vid.src}
                type="button"
                className={`video-item ${activeVideoIndex === idx ? "active" : ""}`}
                onClick={() => setActiveVideoIndex(idx)}
              >
                <span className="video-num">0{idx + 1}</span>
                <div className="video-info">
                  <p>{vid.title}</p>
                  <small>{vid.subtitle}</small>
                </div>
                <span className="video-play-icon">
                  {activeVideoIndex === idx ? "▶ En lecture" : "▶ Lire"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="booking section" id="contact">
        <div className="booking-inner">
          <p className="eyebrow">Votre événement mérite une ambiance inoubliable</p>
          <h2>
            On gère ça <em>bien.</em>
          </h2>
          <p>
            Mariage, cérémonie, soirée privée ou événement professionnel : échangeons
            sur votre date et créons ensemble le bon moment.
          </p>
          <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">
            Réserver sur WhatsApp <span>↗</span>
          </a>
          <div className="contact-row">
            <a href="tel:+22657023486">+226 57 02 34 86</a>
            <a href="mailto:booking@cherubindafrique.com">
              booking@cherubindafrique.com
            </a>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#accueil">
          Chérubin <span>d’Afrique</span>
        </a>
        <p>Artiste • Live • Semi-live • Événementiel</p>
        <p>© 2026 Chérubin d’Afrique</p>
      </footer>

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contacter sur WhatsApp">
        <span>✆</span>
        <b>WhatsApp</b>
      </a>
    </main>
  );
}