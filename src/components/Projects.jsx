import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Plus,
  RefreshCw,
  Search,
  Star,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import initialCatalog from '../data/projectsCatalog.json';
import { useTheme } from '../context/ThemeContext';

const GITHUB_REPOS_API = 'https://api.github.com/users/Mangesh19-parate/repos?sort=updated&per_page=100';
const EXCLUDED_REPOS = new Set([
  'mangesh19-parate',
  'mangesh_portfolio',
  'ai_engineering',
  'portfolio-website-demo',
]);

function mapGithubRepos(repos, seedList) {
  const seedById = new Map(seedList.map((item) => [item.id, item]));
  const merged = new Map(seedById);

  repos.forEach((r) => {
    if (!r || r.fork) return;
    const id = r.name.toLowerCase();
    if (EXCLUDED_REPOS.has(id)) return;
    const existing = seedById.get(id);
    const title = r.name.replace(/[_-]+/g, ' ');
    merged.set(id, {
      id,
      title: existing?.title || title,
      repoName: r.name,
      description:
        (r.description || '').trim() || existing?.description || `${title} repository on GitHub.`,
      language: r.language || existing?.language || 'Other',
      topics: Array.isArray(r.topics) && r.topics.length ? r.topics : existing?.topics || [],
      stars: typeof r.stargazers_count === 'number' ? r.stargazers_count : existing?.stars || 0,
      updatedAt: (r.updated_at || '').slice(0, 10) || existing?.updatedAt || '',
      githubUrl: r.html_url || existing?.githubUrl,
      liveUrl: (r.homepage || '').trim() || existing?.liveUrl || null,
    });
  });

  return Array.from(merged.values()).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}

export default function Projects() {
  const { theme } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedId, setExpandedId] = useState(null);
  const trackRef = useRef(null);

  // Scalable structured project catalog + live GitHub API sync
  const [catalog, setCatalog] = useState(initialCatalog);
  const [syncState, setSyncState] = useState('idle'); // idle | loading | live | cached
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const syncGithub = useCallback(async () => {
    setSyncState('loading');
    try {
      const res = await fetch(GITHUB_REPOS_API, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setCatalog(mapGithubRepos(data, initialCatalog));
        setSyncState('live');
        return;
      }
      setSyncState('cached');
    } catch {
      setSyncState('cached');
    }
  }, []);

  useEffect(() => {
    syncGithub();
  }, [syncGithub]);

  const filterTabs = useMemo(() => {
    const langs = Array.from(new Set(catalog.map((p) => p.language).filter(Boolean)));
    return ['All', 'Live Apps', ...langs];
  }, [catalog]);

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchesTab =
        filter === 'All' ||
        (filter === 'Live Apps' ? Boolean(item.liveUrl) : item.language === filter);
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.language.toLowerCase().includes(q) ||
        item.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [catalog, filter, query]);

  const visibleCatalog = showAll ? filteredCatalog : filteredCatalog.slice(0, 6);

  const scrollToCard = useCallback((idx) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll('.proj-card')[idx];
    if (!card) return;
    const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left, behavior: 'smooth' });
    setActiveIdx(idx);
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll('.proj-card')[0];
    if (card) {
      track.scrollLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        const cards = Array.from(track.querySelectorAll('.proj-card'));
        let bestIdx = 0;
        let bestDist = Infinity;
        cards.forEach((c, i) => {
          const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        setActiveIdx(bestIdx);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={`projectMain ${theme}`} id="projectMain">
      <div className="pro-header">
        <span className="section-pill">Things I&apos;ve Built</span>
        <p className="header-subtitle">ML systems, NL-to-SQL security, and production full-stack work</p>
      </div>

      <div className="proj-outer">
        <button
          className={`proj-arrow proj-arrow-left${activeIdx === 0 ? ' disabled' : ''}`}
          onClick={() => scrollToCard(Math.max(0, activeIdx - 1))}
          disabled={activeIdx === 0}
          aria-label="Previous project"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          className={`proj-arrow proj-arrow-right${activeIdx === PROJECTS.length - 1 ? ' disabled' : ''}`}
          onClick={() => scrollToCard(Math.min(PROJECTS.length - 1, activeIdx + 1))}
          disabled={activeIdx === PROJECTS.length - 1}
          aria-label="Next project"
        >
          <ChevronRight size={18} />
        </button>

        <div className="proj-track" ref={trackRef}>
          {PROJECTS.map((proj, idx) => {
            const isOpen = expandedId === proj.id;
            return (
              <article
                key={proj.id}
                className={`proj-card${activeIdx === idx ? ' proj-card-active' : ''}`}
                style={{ '--proj-accent': proj.accent }}
              >
                <div className="proj-bg-art" />
                <div className="proj-bg-overlay" />

                <div className={`proj-content-split${isOpen ? ' hidden' : ''}`}>
                  <div className="proj-text-col">
                    <div className="proj-top">
                      <div className="proj-arch-tag">{proj.shortTag}</div>
                      <div className="proj-metrics-row">
                        {proj.metrics.map((m) => (
                          <span key={m} className="proj-metric-pill">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="proj-info">
                      <span className="proj-eyebrow">{proj.eyebrow}</span>
                      <h2 className="proj-name">{proj.name}</h2>
                      <p className="proj-short-desc">{proj.description}</p>
                    </div>
                  </div>

                  {proj.image && (
                    <div className="proj-visual-box">
                      <img
                        src={proj.image}
                        alt={`${proj.name} visual artwork`}
                        className="proj-visual-img"
                        width={1200}
                        height={1600}
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                <div className={`proj-actions${isOpen ? ' expanded' : ''}`}>
                  <button
                    className={`proj-action-btn proj-plus-btn${isOpen ? ' active' : ''}`}
                    onClick={() => setExpandedId(isOpen ? null : proj.id)}
                    aria-label={isOpen ? `Close ${proj.name} details` : `Open ${proj.name} details`}
                  >
                    {isOpen ? <X size={22} /> : <Plus size={22} />}
                  </button>
                  {proj.visit && (
                    <a
                      href={proj.visit}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-action-btn"
                      aria-label={`Open live ${proj.name}`}
                      title="Open live app"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-action-btn"
                      aria-label={`GitHub for ${proj.name}`}
                      title="View GitHub"
                    >
                      <Github size={16} />
                    </a>
                  )}
                </div>

                <div className={`proj-expand${isOpen ? ' open' : ''}`}>
                  <span className="proj-eyebrow">{proj.eyebrow}</span>
                  <h3 className="proj-expand-name">{proj.name}</h3>
                  <p className="proj-expand-desc">{proj.description}</p>
                  <div className="proj-tech">
                    {proj.tech.map((t) => (
                      <span key={t} className="proj-tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="proj-expand-links">
                    {proj.visit && (
                      <a
                        href={proj.visit}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-expand-btn"
                      >
                        <span>Visit Live App</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-expand-btn"
                      >
                        <Github size={14} />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="carousel-dots">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              className={`carousel-dot${activeIdx === idx ? ' active' : ''}`}
              onClick={() => scrollToCard(idx)}
              aria-label={`Focus ${proj.name}`}
            />
          ))}
        </div>
      </div>

      {/* Scalable Structured Catalog + Live GitHub API Explorer */}
      <div className="project-catalog">
        <div className="catalog-head">
          <div>
            <span className="catalog-eyebrow">Structured Catalog · Live GitHub Sync</span>
            <h3 className="catalog-title">
              All Repositories &amp; Builds ({filteredCatalog.length})
            </h3>
          </div>

          <button
            type="button"
            className="catalog-sync-btn"
            onClick={syncGithub}
            disabled={syncState === 'loading'}
          >
            <RefreshCw size={13} className={syncState === 'loading' ? 'spin-icon' : undefined} />
            <span>
              {syncState === 'loading'
                ? 'Syncing...'
                : syncState === 'live'
                  ? 'Live GitHub Synced'
                  : 'Sync GitHub'}
            </span>
          </button>
        </div>

        <div className="catalog-controls">
          <div className="catalog-search-wrap">
            <Search size={15} className="catalog-search-icon" />
            <input
              id="catalog-search"
              name="catalogSearch"
              type="search"
              className="catalog-search-input"
              placeholder="Search projects, stack, or keyword..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowAll(false);
              }}
            />
          </div>

          <div className="catalog-filters" role="tablist" aria-label="Filter projects by category">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`catalog-filter-pill${filter === tab ? ' active' : ''}`}
                onClick={() => {
                  setFilter(tab);
                  setShowAll(false);
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {visibleCatalog.length === 0 ? (
          <p className="catalog-empty">No repositories match &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="catalog-grid">
            {visibleCatalog.map((item) => (
              <article key={item.id} className="catalog-card">
                <div className="catalog-card-top">
                  <span className="catalog-lang-pill">{item.language}</span>
                  <div className="catalog-card-meta">
                    {item.stars > 0 && (
                      <span className="catalog-star">
                        <Star size={12} /> {item.stars}
                      </span>
                    )}
                    {item.updatedAt && <span>{item.updatedAt}</span>}
                  </div>
                </div>

                <h4 className="catalog-card-title">{item.title}</h4>
                <p className="catalog-card-desc">{item.description}</p>

                <div className="catalog-card-links">
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="catalog-link-btn"
                  >
                    <Github size={13} />
                    <span>Source</span>
                  </a>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="catalog-link-btn catalog-link-live"
                    >
                      <span>Live</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredCatalog.length > 6 && (
          <div className="catalog-more-wrap">
            <button
              type="button"
              className="catalog-more-btn"
              onClick={() => setShowAll((s) => !s)}
            >
              {showAll ? 'Show Fewer' : `Show All (${filteredCatalog.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
