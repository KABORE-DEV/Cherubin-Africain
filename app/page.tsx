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

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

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
          className={menuOpen ? "menu-button open" : "menu-button"}
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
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
              Inviter l’artiste <span><ArrowUpRight /></span>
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
                En savoir plus <b><ArrowUpRight /></b>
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
              aria-label={`Vidéo : ${videos[activeVideoIndex].title}`}
              className="main-video-player"
            />
          </div>
          <div className="video-playlist">
            {videos.map((vid, idx) => (
              <button
                key={vid.src}
                type="button"
                className={`video-item ${activeVideoIndex === idx ? "active" : ""}`}
                aria-pressed={activeVideoIndex === idx}
                onClick={() => setActiveVideoIndex(idx)}
              >
                <span className="video-num">0{idx + 1}</span>
                <div className="video-info">
                  <p>{vid.title}</p>
                  <small>{vid.subtitle}</small>
                </div>
                <span className="video-play-icon">
                  <PlayIcon />
                  {activeVideoIndex === idx ? " En lecture" : " Lire"}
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
            Réserver sur WhatsApp <span><ArrowUpRight /></span>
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
        <span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="#25d366" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </span>
        <b>WhatsApp</b>
      </a>
    </main>
  );
}