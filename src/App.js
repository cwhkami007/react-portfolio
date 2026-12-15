import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CLOUD,
  MEDIA,
  COLLECTIONS,
  JOURNALISM,
  PODCASTS,
} from './media';
import CommandWheel from './components/CommandWheel/CommandWheel';
import CourtIntro from './components/CourtIntro/CourtIntro';
import CourtGeometry from './components/CourtGeometry/CourtGeometry';
import TargetCursor from './components/TargetCursor/TargetCursor';
import MetallicPaint from './components/MetallicPaint/MetallicPaint';
import Threads from './components/Threads/Threads';
import P5Decor from './components/P5Decor/P5Decor';
import HeroLockup from './components/HeroLockup/HeroLockup';
import SoftwareMarks from './components/SoftwareMarks/SoftwareMarks';
import LegalPage, { legalIdFromHash } from './components/Legal/Legal';
import './style.css';

const MY_NAME = 'Christian Hui';
const MY_EMAIL = 'christianwhui@gmail.com';
const MY_IG = 'https://instagram.com/doublebangdesigns';
const MY_LINKEDIN = 'https://linkedin.com/in/christian-w-hui';
const LOGO_ID = 'dblogowhite_aozkmg';
const PLAYER_CONSENT = 'db-player-consent';

function playerConsent() {
  try {
    return window.localStorage.getItem(PLAYER_CONSENT) === 'yes';
  } catch (err) {
    return false;
  }
}

function allowPlayers() {
  try {
    window.localStorage.setItem(PLAYER_CONSENT, 'yes');
  } catch (err) {
    /* Storage can be blocked. The player still loads for this visit. */
  }
}

const ALBUMS = [
  { id: 'graphics', label: 'Graphics' },
  { id: 'photo', label: 'Photo' },
  { id: 'mograph', label: 'Mograph' },
  { id: 'video', label: 'Video' },
  { id: 'journalism', label: 'Press' },
  { id: 'podcasts', label: 'Audio' },
];

function img(id, w = 800) {
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto:good,c_limit,w_${w}/${id}`;
}

function vid(id) {
  const fileName = id.includes('.') ? id : `${id}.mp4`;
  return `https://res.cloudinary.com/${CLOUD}/video/upload/q_auto,vc_h264/${fileName}`;
}

function vidThumb(id) {
  const fileName = id.includes('.') ? id : `${id}.mp4`;
  return `https://res.cloudinary.com/${CLOUD}/video/upload/q_auto,vc_h264,c_limit,w_720/${fileName}`;
}

function vidPoster(id) {
  const bare = id.includes('.') ? id.replace(/\.(mp4|webm|mov)$/i, '') : id;
  return `https://res.cloudinary.com/${CLOUD}/video/upload/so_0,f_auto,q_auto,c_limit,w_720/${bare}.jpg`;
}

function imgPng(id, w = 800) {
  return `https://res.cloudinary.com/${CLOUD}/image/upload/w_${w},q_80/${id}`;
}

function buildItems(albumId) {
  return (MEDIA[albumId] || []).map((entry, i) => {
    const isVideo =
      entry.type === 'video' ||
      entry.id.includes('logotransition') ||
      /\.(mp4|webm|mov)$/i.test(entry.id);
    return {
      _id: `${albumId}-${i}-${entry.id}`,
      title: entry.title || entry.id,
      type: isVideo ? 'video' : entry.type || 'image',
      collection: entry.collection || '',
      year: entry.year || '',
      tags: entry.tags || [],
      cloudId: entry.id,
    };
  });
}

function getPodcastShows() {
  return [...new Set((PODCASTS || []).map((p) => p.show).filter(Boolean))];
}

function getJournalismPubs() {
  return ['All', ...new Set((JOURNALISM || []).map((a) => a.publication).filter(Boolean))];
}

function AutoVideo({ src, poster, title }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: '140px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near) return undefined;
    el.muted = true;
    el.volume = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const play = () => {
      el.muted = true;
      el.play().catch(() => {});
    };
    el.addEventListener('loadeddata', play);
    play();
    return () => {
      el.removeEventListener('loadeddata', play);
      el.pause();
      el.removeAttribute('src');
      el.load();
    };
  }, [near, src]);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={near ? 'auto' : 'none'}
      title={title}
    />
  );
}

function MediaThumb({ item }) {
  if (item.type === 'video') {
    return <AutoVideo src={vidThumb(item.cloudId)} poster={vidPoster(item.cloudId)} title={item.title} />;
  }
  if (item.type === 'vimeo') {
    return <img src={img(item.cloudId)} alt={item.title} loading="lazy" decoding="async" />;
  }
  return <img src={img(item.cloudId)} alt={item.title} loading="lazy" decoding="async" />;
}

function Card({ item, onClick }) {
  return (
    <article
      className="card cursor-target"
      role="button"
      tabIndex={0}
      onClick={() => onClick && onClick(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick && onClick(item);
        }
      }}
    >
      <div className="card-media">
        <MediaThumb item={item} />
      </div>
      <div className="card-over">
        <div className="card-col">{item.collection || item.year}</div>
        <div className="card-title">{item.title}</div>
        <div className="card-tags">
          {item.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function JournalismSection() {
  const pubs = getJournalismPubs();
  const [activePub, setActivePub] = useState('All');
  const filtered =
    activePub === 'All'
      ? JOURNALISM || []
      : (JOURNALISM || []).filter((a) => a.publication === activePub);

  return (
    <>
      <div className="col-tabs">
        {pubs.map((p) => (
          <button
            key={p}
            type="button"
            className={`col-tab cursor-target${activePub === p ? ' on' : ''}`}
            aria-pressed={activePub === p}
            onClick={() => setActivePub(p)}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="journalism-section">
        {filtered.length === 0 ? (
          <div className="empty">No articles yet</div>
        ) : (
          <div className="journalism-grid">
            {filtered.map((article, i) => {
              return (
                <a
                  key={`${article.url}-${i}`}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="j-card cursor-target"
                >
                  <div className="j-pub-name">
                    {article.publication}
                  </div>
                  <div className="j-card-title">{article.title}</div>
                  {article.description && (
                    <div className="j-card-desc">{article.description}</div>
                  )}
                  <div className="j-card-date">{article.date}</div>
                  <span className="j-card-arrow" aria-hidden="true">↗</span>
                  <span className="sr-only">Opens in a new tab</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

function displayEpisodeTitle(title, show) {
  if (!title) return '';
  if (show && title.toLowerCase().startsWith(show.toLowerCase())) {
    return title.slice(show.length).replace(/^[:\s-]+/, '');
  }
  return title;
}

function PodcastsSection() {
  const shows = getPodcastShows();
  const [activeShow, setActiveShow] = useState('All');
  const [playersOn, setPlayersOn] = useState(playerConsent);
  const filtered =
    activeShow === 'All'
      ? PODCASTS || []
      : (PODCASTS || []).filter((p) => p.show === activeShow);

  const loadPlayers = () => {
    allowPlayers();
    setPlayersOn(true);
  };

  return (
    <>
      {shows.length > 0 && (
        <div className="col-tabs">
          {['All', ...shows].map((s) => (
            <button
              key={s}
              type="button"
              className={`col-tab cursor-target${activeShow === s ? ' on' : ''}`}
              aria-pressed={activeShow === s}
              onClick={() => setActiveShow(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <div className="podcasts-section">
        {filtered.length === 0 ? (
          <div className="empty">No episodes yet</div>
        ) : (
          <div className="podcast-grid">
            {filtered.map((ep, i) => (
              <div key={`${ep.embedUrl}-${i}`} className="podcast-card">
                <span className="podcast-show">{ep.show}</span>
                <div className="podcast-title">{displayEpisodeTitle(ep.title, ep.show)}</div>
                {ep.description && !/^ep\.?\s*[\d.]+$/i.test(ep.description.trim()) && (
                  <div className="podcast-desc">{ep.description}</div>
                )}
                <div className="podcast-date">{ep.date}</div>
                {playersOn ? (
                  <iframe
                    className="podcast-embed"
                    src={ep.embedUrl}
                    height="122"
                    loading="lazy"
                    title={ep.title}
                  />
                ) : (
                  <button
                    type="button"
                    className="player-load cursor-target"
                    onClick={loadPlayers}
                    aria-label={`Load podcast player for ${displayEpisodeTitle(ep.title, ep.show)}`}
                  >
                    Load podcast player
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {!playersOn && filtered.length > 0 && (
          <p className="player-note">
            Players stay off until you load them. Podbean may set cookies after that.
            See the <a href="#cookies">cookie policy</a>.
          </p>
        )}
      </div>
    </>
  );
}

export default function Portfolio() {
  const [activeAlbum, setActiveAlbum] = useState('graphics');
  const [activeCol, setActiveCol] = useState(COLLECTIONS.graphics[0]);
  const [lightbox, setLightbox] = useState(null);
  const [introDone, setIntroDone] = useState(false);
  const [fxReady, setFxReady] = useState(false);
  const [hash, setHash] = useState(() => window.location.hash);
  const [contactNear, setContactNear] = useState(false);
  const legalId = legalIdFromHash(hash);
  const closeRef = useRef(null);
  const contactRef = useRef(null);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const titles = {
      privacy: 'Privacy Policy',
      terms: 'Terms',
      cookies: 'Cookie Policy',
    };
    document.title = legalId ? `${titles[legalId]} · ${MY_NAME}` : MY_NAME;
    if (legalId) {
      window.scrollTo(0, 0);
      return;
    }
    const id = (window.location.hash || '').replace('#', '');
    if (!id || id === 'top') return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView();
  }, [legalId]);

  useEffect(() => {
    if (!introDone) return undefined;
    const id = window.setTimeout(() => setFxReady(true), 80);
    return () => window.clearTimeout(id);
  }, [introDone]);

  useEffect(() => {
    const el = contactRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setContactNear(true);
      },
      { rootMargin: '70% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [legalId]);

  const isSpecial = activeAlbum === 'journalism' || activeAlbum === 'podcasts';
  const allItems = React.useMemo(
    () => (isSpecial ? [] : buildItems(activeAlbum)),
    [isSpecial, activeAlbum]
  );
  const items = React.useMemo(
    () => (isSpecial ? [] : allItems.filter((i) => i.collection === activeCol)),
    [isSpecial, allItems, activeCol]
  );
  const albumLabel = ALBUMS.find((a) => a.id === activeAlbum)?.label || '';

  const switchAlbum = useCallback((id) => {
    setActiveAlbum(id);
    if (COLLECTIONS[id] && COLLECTIONS[id].length > 0) {
      setActiveCol(COLLECTIONS[id][0]);
    }
    setLightbox(null);
    const work = document.getElementById('work');
    if (!work) return;
    const rect = work.getBoundingClientRect();
    if (rect.top > 90 || rect.bottom < 220) {
      work.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navLb = (dir) => {
    const idx = items.findIndex((i) => i._id === lightbox._id);
    if (idx === -1) return;
    setLightbox(items[(idx + dir + items.length) % items.length]);
  };

  useEffect(() => {
    if (!lightbox) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') navLb(-1);
      if (e.key === 'ArrowRight') navLb(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, items]);

  return (
    <div className="app">
      {!introDone && (
        <CourtIntro logoSrc={imgPng(LOGO_ID, 360)} onDone={finishIntro} />
      )}

      {fxReady && (
        <TargetCursor
          targetSelector=".cursor-target"
          spinDuration={2}
          hideDefaultCursor={false}
          hoverDuration={0.2}
          parallaxOn={true}
        />
      )}

      <a className="skip-link" href="#top">
        Skip to content
      </a>

      <P5Decor />

      <nav className="nav" aria-label="Primary">
        <a href="#top" className="nav-mark cursor-target">
          <img src={imgPng(LOGO_ID, 80)} alt="" />
          <span>{MY_NAME}</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#work">Work</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <div className="nav-meta">Portfolio / 2026</div>
      </nav>

      <main id="top">
      {legalId ? (
        <LegalPage id={legalId} name={MY_NAME} email={MY_EMAIL} />
      ) : (
        <>
      <section className="hero">
        <div className="hero-court-wrap">
          <CourtGeometry />
        </div>
        <div className="hero-inner">
          <HeroLockup />
          <div className="hero-cta">
            <a href="#work" className="hero-btn accent cursor-target">
              View Work
            </a>
            <a href="#contact" className="hero-btn cursor-target">
              Contact
            </a>
          </div>
        </div>
      </section>

      <section className="feature-doc" aria-labelledby="summerball-title">
        <h2 id="summerball-title" className="feature-doc-title">
          Summerball: A Documentary Directed by Christian Hui
        </h2>
        <div className="feature-doc-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/nPbmkl93Bus?start=1371"
            title="Summerball: A Documentary Directed by Christian Hui"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>

      <div id="work" className="section">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Selected Work</div>
            <div className="section-title">{albumLabel}</div>
          </div>
        </div>

        {activeAlbum === 'journalism' && <JournalismSection />}
        {activeAlbum === 'podcasts' && <PodcastsSection />}

        {!isSpecial && (
          <>
            <div className="col-tabs">
              {(COLLECTIONS[activeAlbum] || []).map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`col-tab cursor-target${activeCol === c ? ' on' : ''}`}
                  aria-pressed={activeCol === c}
                  onClick={() => setActiveCol(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            {items.length === 0 ? (
              <div className="empty">Empty collection</div>
            ) : (
              <div className="grid">
                {items.map((item) => (
                  <Card key={item._id} item={item} onClick={setLightbox} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {lightbox && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <button type="button" className="lb-x" aria-label="Close" ref={closeRef}>
            ✕
          </button>
          <button
            type="button"
            className="lb-nav lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              navLb(-1);
            }}
            aria-label="Previous work"
          >
            ←
          </button>
          <button
            type="button"
            className="lb-nav lb-next"
            onClick={(e) => {
              e.stopPropagation();
              navLb(1);
            }}
            aria-label="Next work"
          >
            →
          </button>
          <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
            {lightbox.type === 'video' ? (
              <video
                src={vid(lightbox.cloudId)}
                controls
                autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
                muted
                playsInline
                aria-label={lightbox.title}
              />
            ) : (
              <img src={img(lightbox.cloudId, 2400)} alt={lightbox.title} />
            )}
            <div>
              <div className="lb-title">{lightbox.title}</div>
              <div className="lb-sub">
                {lightbox.year} · {lightbox.collection}
              </div>
            </div>
          </div>
        </div>
      )}

      <section id="about" className="about">
        <div className="about-geometry" aria-hidden="true">
          <span className="geo-arc" />
          <span className="geo-slash" />
          <span className="geo-orb" />
        </div>
        <div className="about-content">
          <div className="section-eyebrow">About</div>
          <h2 className="about-head">
            For Love
            <br />
            of the
            <br />
            Game
          </h2>
          <p className="about-body">
            I am a multi-discipline creative that loves the culture and game of
            basketball.
          </p>
          <p className="about-body">
            My work takes influence from the things I love, from popular media,
            nerd culture, personal heritage, and more. In my time in media, I
            have seen what it takes to curate and deliver a great story, from
            hitting the shutter on the sidelines to every step of the creative
            process. This has generated great exposure for the numerous sports
            organizations I have served, including Rucker Park Streetball
            (@ruckerparkstreetball), Summerball NYC (@summerballnyc), 
            Shirts & Skins (@shirtsandskins), AMSG FC (@amsgfc), the New Jersey Jackals
            (@jackalsbaseball), and Seton Hall Sports Media (@thesetonian,
            @wsousports, @hallsportsmedia).
          </p>
          <p className="about-body">
            Outside of sports media, I enjoy playing the drums for my band,
            developing video games, producing music, watching live shows, and
            nerding out on my favorite franchises.
          </p>
        </div>
        <div className="about-side">
          <div className="stats">
            <div className="stat">
              <div className="stat-n">4+</div>
              <div className="stat-l">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-n">120+</div>
              <div className="stat-l">Assets Delivered</div>
            </div>
            <div className="stat">
              <div className="stat-n">6</div>
              <div className="stat-l">Disciplines</div>
            </div>
          </div>
          <SoftwareMarks />
        </div>
      </section>

      <section id="contact" className="contact" ref={contactRef}>
        <div className="contact-threads">
          {fxReady && contactNear && (
            <Threads
              color={[0.93, 0.91, 0.86]}
              amplitude={1.35}
              distance={0.18}
              enableMouseInteraction
            />
          )}
        </div>
        <div className="contact-content">
          <h2 className="contact-head">
            Let's <em>Work</em> Together
          </h2>
          <div className="contact-logo-wrap">
            {fxReady && contactNear ? (
              <MetallicPaint
                imageSrc={imgPng(LOGO_ID, 800)}
                seed={42}
                scale={4}
                patternSharpness={1}
                noiseScale={0.5}
                speed={0.3}
                liquid={0.75}
                mouseAnimation={false}
                brightness={2}
                contrast={0.5}
                refraction={0.01}
                blur={0.015}
                chromaticSpread={2}
                fresnel={1}
                angle={0}
                waveAmplitude={1}
                distortion={1}
                contour={0.2}
                lightColor="#f4f1ea"
                darkColor="#050505"
                tintColor="#ece6d8"
              />
            ) : (
              <img className="contact-logo" src={imgPng(LOGO_ID, 400)} alt="Double Bang Designs" loading="lazy" decoding="async" />
            )}
          </div>
          <div className="contact-links">
            <a href={`mailto:${MY_EMAIL}`} className="contact-link cursor-target">
              Email
            </a>
            <a href={MY_IG} target="_blank" rel="noreferrer" className="contact-link cursor-target">
              Instagram
              <span className="sr-only">Opens in a new tab</span>
            </a>
            <a href={MY_LINKEDIN} target="_blank" rel="noreferrer" className="contact-link cursor-target">
              LinkedIn
              <span className="sr-only">Opens in a new tab</span>
            </a>
          </div>
        </div>
      </section>
        </>
      )}
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {MY_NAME} · Double Bang Designs
        </span>
        <nav className="footer-legal" aria-label="Policies">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#cookies">Cookies</a>
        </nav>
        <a href={`mailto:${MY_EMAIL}`} className="footer-mail">
          {MY_EMAIL}
        </a>
      </footer>

      {!legalId && (
        <CommandWheel
          items={ALBUMS}
          activeId={activeAlbum}
          onChange={switchAlbum}
          locked={Boolean(lightbox)}
        />
      )}
    </div>
  );
}
