import React, { useEffect, useRef, useState } from 'react';
import { caseStudies, princeProfile } from '../../data/princePortfolioData';
import { setupMarquees, setupRevealsAndScrubs } from '../../utils/portfolioEffects';
import { withBase } from '../../utils/routing';

interface HomeViewProps {
  onNavigate: (hash: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const mainRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const workSecRef = useRef<HTMLElement>(null);
  const runRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [greetingIdx, setGreetingIdx] = useState(0);
  const [greetingText, setGreetingText] = useState(princeProfile.greetings[0].text);

  const base = import.meta.env.BASE_URL;
  const portraitUrl = `${base}media/prince-portrait.webp`;
  const featuredWork = caseStudies.filter((c) => c.featuredOnHome);

  // Greeting typewriter cycle (matches .hello b animation)
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    let cancelled = false;
    let timer = 0;
    let idx = 0;

    const runCycle = () => {
      if (cancelled) return;
      const item = princeProfile.greetings[idx];
      const chars = Array.from(item.text);
      setGreetingIdx(idx);
      let pos = chars.length;
      timer = window.setTimeout(() => {
        const erase = () => {
          if (cancelled) return;
          if (pos > 0) {
            pos--;
            setGreetingText(chars.slice(0, pos).join(''));
            timer = window.setTimeout(erase, 55);
          } else {
            idx = (idx + 1) % princeProfile.greetings.length;
            const nextItem = princeProfile.greetings[idx];
            const nextChars = Array.from(nextItem.text);
            setGreetingIdx(idx);
            let writePos = 0;
            const type = () => {
              if (cancelled) return;
              if (writePos < nextChars.length) {
                writePos++;
                setGreetingText(nextChars.slice(0, writePos).join(''));
                timer = window.setTimeout(type, 80);
              } else {
                timer = window.setTimeout(runCycle, 2200);
              }
            };
            timer = window.setTimeout(type, 220);
          }
        };
        erase();
      }, 2400);
    };

    timer = window.setTimeout(runCycle, 1800);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Hero subtle parallax + reveals/scrubs/marquees
  useEffect(() => {
    const cleanReveals = setupRevealsAndScrubs(mainRef.current);
    const cleanMarquees = setupMarquees(mainRef.current);

    const onScroll = () => {
      const y = Math.min(window.scrollY, 700);
      if (nameRef.current) {
        nameRef.current.style.transform = `translateX(-50%) translateY(${(y * 0.18).toFixed(1)}px)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translateX(-50%) translateY(${(y * -0.05).toFixed(1)}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cleanReveals();
      cleanMarquees();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Selected work horizontal pinned scroll track (desktop >= 1001px)
  useEffect(() => {
    const sec = workSecRef.current;
    const runEl = runRef.current;
    const pinEl = pinRef.current;
    const trackEl = trackRef.current;
    if (!sec || !runEl || !pinEl || !trackEl) return;

    const mq = window.matchMedia('(min-width: 1001px)');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = false;
    let maxX = 0;
    let run = 0;
    let rise = 0;
    let centres: number[] = [];
    let cur = 0;

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const getCards = () => Array.from(trackEl.querySelectorAll<HTMLElement>('.wk7-c, .wk7-all'));

    const target = () => (run ? clamp(-runEl.getBoundingClientRect().top / run, 0, 1) : 0);

    const draw = (p: number) => {
      const w = window.innerWidth;
      const S = p * maxX;
      trackEl.style.transform = `translate3d(${(-S).toFixed(1)}px,0,0)`;
      getCards().forEach((c, i) => {
        const r = ((centres[i] || 0) - S) / w;
        const q = clamp((1.15 - r) / 0.5, 0, 1);
        c.style.transform = `translate3d(0,${(rise * Math.pow(1 - q, 3)).toFixed(1)}px,0)`;
      });
    };

    const measure = () => {
      if (!active) return;
      trackEl.style.transform = 'none';
      const cards = getCards();
      cards.forEach((c) => {
        c.style.transform = '';
      });
      const ph = pinEl.clientHeight || window.innerHeight;
      maxX = Math.max(0, trackEl.scrollWidth - window.innerWidth);
      run = Math.max(maxX * 1.15, ph * 1.6);
      rise = Math.min(420, 0.5 * ph);
      runEl.style.setProperty('--wk-run', `${run}px`);
      centres = cards.map((c) => {
        const r = c.getBoundingClientRect();
        return r.left + r.width / 2;
      });
      const lenis = (window as unknown as { __lenis?: { resize: () => void } }).__lenis;
      if (lenis) lenis.resize();
      cur = target();
      draw(cur);
    };

    const sync = () => {
      const want = mq.matches && !rm.matches;
      if (want && !active) {
        active = true;
        sec.classList.add('wkpin');
        measure();
      } else if (!want && active) {
        active = false;
        sec.classList.remove('wkpin');
        trackEl.style.transform = '';
        getCards().forEach((c) => {
          c.style.transform = '';
        });
      }
    };

    sync();
    const animId = window.setInterval(() => {
      if (!active) return;
      const b = runEl.getBoundingClientRect();
      if (b.bottom < -200 || b.top > window.innerHeight + 200) return;
      const t = target();
      cur += (t - cur) * 0.4;
      if (Math.abs(t - cur) < 0.0003) cur = t;
      draw(cur);
    }, 16);

    const onResize = () => {
      sync();
      measure();
    };
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onResize);
    }

    return () => {
      window.clearInterval(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleLink = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  const currentGreeting = princeProfile.greetings[greetingIdx];

  return (
    <main data-view="home" id="main" ref={mainRef}>
      {/* HERO */}
      <header className="hero">
        <div className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="hero-in">
          <div className="hello">
            <b aria-label="Hello in Hindi and English" lang={currentGreeting.lang}>
              {greetingText}
            </b>
            <span aria-hidden="true" className="hc" />
            , I&apos;m
          </div>

          <div className="name display" ref={nameRef}>
            {princeProfile.firstName}
          </div>

          <div className="portrait-sh">
            <img
              alt={`${princeProfile.brandName} — ${princeProfile.fullName}`}
              className="portrait"
              fetchPriority="high"
              loading="eager"
              ref={portraitRef}
              src={portraitUrl}
            />
          </div>

          <div className="hero-left">
            <span
              className="hero-kick"
              style={{
                display: 'inline-block',
                marginBottom: '8px',
                fontSize: '11.5px',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}
            >
              {princeProfile.brandName} · Full-Stack &amp; AI Engineer
            </span>
            <h1>
              {princeProfile.hero.headlineLine1}
              <br />
              {princeProfile.hero.headlineLine2}
            </h1>
            <p>{princeProfile.hero.subcopy}</p>
            <div className="row">
              <a
                className="link"
                href="#leadership"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('leadership')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="lt">{princeProfile.hero.ctaLabel}</span> ↘
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="hc-top">
              <span className="hc-kick">{princeProfile.hero.cardKicker}</span>
              <strong className="hc-role">{princeProfile.hero.cardRole}</strong>
            </div>
            <div className="hc-stats">
              {princeProfile.hero.stats.map((st) => (
                <div key={st.label}>
                  <b>{st.value}</b>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
            <a className="hc-cta" href={withBase('/contact')} onClick={(e) => handleLink(e, '/contact')}>
              <span className="dot" />
              {princeProfile.hero.availabilityText}
              <i>↗</i>
            </a>
          </div>
        </div>
      </header>

      {/* TICKER */}
      <div aria-hidden="true" className="ticker">
        <div className="track">
          {[...princeProfile.ticker, ...princeProfile.ticker].map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap about">
          <h2 className="sr">About</h2>
          <div className="eyebrow rv">{princeProfile.homeAbout.eyebrow}</div>
          <div className="rv">
            <p className="big scrub" data-scrub="">
              {princeProfile.homeAbout.statement}
            </p>
            <a
              className="link about-more"
              href={withBase('/about')}
              onClick={(e) => handleLink(e, '/about')}
            >
              <span className="lt">{princeProfile.homeAbout.ctaLabel}</span>{' '}
              <span aria-hidden="true">→</span>
            </a>

            <div className="about-clients">
              <div className="tagm wk-l">Worked with</div>
              <div className="wk-m">
                <div className="wk-track">
                  {[0, 1].map((dup) => (
                    <div className="wk" aria-hidden={dup === 1 ? 'true' : undefined} key={dup}>
                      {princeProfile.workedWith.map((brand) => (
                        <div className="wk-i" key={`${dup}-${brand}`} aria-label={brand} role="img">
                          <span className="wk-logo-pill">
                            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.4" />
                              <circle cx="8" cy="8" r="2.2" fill="currentColor" />
                            </svg>
                            {brand}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW I LEAD */}
      <section className="hl">
        <div className="wrap hl2">
          <div className="rv">
            <div className="eyebrow" style={{ marginBottom: '16px' }}>
              {princeProfile.howILead.eyebrow}
            </div>
            <h2 className="title">
              {princeProfile.howILead.title}
              <br />
              <em>{princeProfile.howILead.titleEm}</em>
            </h2>
          </div>
          <div className="hl2-g rv">
            {princeProfile.howILead.pillars.map((p) => (
              <div key={p.num}>
                <span>{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP / ENGINEERING IN PRACTICE */}
      <section className="lp" id="leadership">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="sr">{princeProfile.practiceSummary.eyebrow}</h2>
            <div className="eyebrow rv">{princeProfile.practiceSummary.eyebrow}</div>
            <p className="lead scrub" data-scrub="">
              {princeProfile.practiceSummary.lead}
            </p>
          </div>

          <div className="init-list">
            {princeProfile.practiceSummary.items.map((item) => (
              <article
                className="init-item lp-r"
                key={item.slug}
                style={{ cursor: 'pointer' }}
                onClick={() => onNavigate(`#/${item.slug}`)}
              >
                <div className="rv lp-l">
                  <span className="no">{item.num}</span>
                  <h3>{item.title}</h3>
                </div>
                <div className="rv lp-d">
                  <p className="desc">{item.desc}</p>
                  <a
                    aria-label={`Read the case study: ${item.title}`}
                    className="lp-go"
                    href={withBase(`/work/${item.slug}`)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLink(e, `/work/${item.slug}`);
                    }}
                  >
                    <i aria-hidden="true">↗</i>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK (BANNER-FREE EDITORIAL CARDS) */}
      <section className="wkpin" id="work" ref={workSecRef} style={{ paddingTop: '30px' }}>
        <div className="wrap">
          <div className="wkp-run" ref={runRef}>
            <div className="wkp-pin" ref={pinRef}>
              <div className="work-head">
                <div className="rv">
                  <div className="eyebrow" style={{ marginBottom: '16px' }}>
                    Selected work
                  </div>
                  <h2 className="title">
                    Products I built and
                    <br />
                    <em>stayed close to.</em>
                  </h2>
                </div>
                <p className="rv">
                  Platforms I have architected, led, or shipped. Each case study covers the problem, the engineering calls I made, and the outcome.
                </p>
              </div>

              <div className="wkp-track" ref={trackRef}>
                <div className="wk7">
                  {featuredWork.map((item, idx) => (
                    <a
                      className="wk7-c wk-no-banner rv"
                      href={withBase(`/work/${item.slug}`)}
                      key={item.slug}
                      onClick={(e) => handleLink(e, `/work/${item.slug}`)}
                    >
                      <div className="wk-card-top">
                        <span className="wk-kicker">
                          {String(idx + 1).padStart(2, '0')} · {item.kicker}
                        </span>
                        <i aria-hidden="true">↗</i>
                      </div>
                      <div className="wk-card-body">
                        <h3>{item.title}</h3>
                        <p>{item.cardDesc}</p>
                      </div>
                      <div className="wk-card-foot">
                        {item.meta?.[0] && (
                          <span className="wk-meta-pill">{item.meta[0].value}</span>
                        )}
                        <div className="wk-tech-row">
                          {item.techStack.slice(0, 3).map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>
                    </a>
                  ))}
                  <a
                    className="wk7-all"
                    href={withBase('/work')}
                    onClick={(e) => handleLink(e, '/work')}
                  >
                    <span aria-hidden="true" className="ic">→</span>
                    <span className="lbl">View all work</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="work-more rv">
            <a className="link" href={withBase('/work')} onClick={(e) => handleLink(e, '/work')}>
              <span className="lt">View all work</span> <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* INITIATIVES */}
      <section id="initiatives">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="sr">Initiatives</h2>
            <div className="eyebrow rv">{princeProfile.initiatives.eyebrow}</div>
            <p className="lead scrub" data-scrub="">
              {princeProfile.initiatives.lead}
            </p>
          </div>
          <div className="init-list">
            {princeProfile.initiatives.items.map((init) => (
              <article className="init-item" key={init.num}>
                <div className="rv">
                  <div className="no">{init.num}</div>
                  <h3>{init.title}</h3>
                  <p className="tl">{init.tagline}</p>
                  <div className="chips2">
                    {init.chips.map((ch) => (
                      <span key={ch}>{ch}</span>
                    ))}
                  </div>
                </div>
                <div className="rv">
                  <p className="desc">{init.desc}</p>
                  <div className="init-metrics">
                    {init.shots.map((sh) => (
                      <div className="init-metric-card" key={sh.alt}>
                        <span className="dot" aria-hidden="true" />
                        <span>{sh.alt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES MARQUEE */}
      <section className="sv2" id="services">
        <h2 className="sr">Capabilities</h2>
        <div className="svm rv">
          <div aria-label={princeProfile.capabilities.row1.join(', ')} className="svm-row">
            <div aria-hidden="true" className="svm-track">
              {[0, 1].map((g) => (
                <div className="grp" key={g}>
                  {[0, 1].map((rep) =>
                    princeProfile.capabilities.row1.map((cap) => (
                      <React.Fragment key={`${g}-${rep}-${cap}`}>
                        <span className="it">{cap}</span>
                        <span className="st">✦</span>
                      </React.Fragment>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>

          <div aria-label={princeProfile.capabilities.row2.join(', ')} className="svm-row rev">
            <div aria-hidden="true" className="svm-track">
              {[0, 1].map((g) => (
                <div className="grp" key={g}>
                  {[0, 1].map((rep) =>
                    princeProfile.capabilities.row2.map((cap) => (
                      <React.Fragment key={`${g}-${rep}-${cap}`}>
                        <span className="it">{cap}</span>
                        <span className="st">✦</span>
                      </React.Fragment>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      
      {/* ENGINEERING SERVICES — AUTOMATION, SAAS, APPS, WEBSITES & SYSTEM ARCHITECTURE */}
      <section id="engineering-services" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <div className="wrap">
          <div className="eyebrow rv" style={{ marginBottom: '16px' }}>
            Services · Software Engineer &amp; System Architect
          </div>
          <h2 className="title rv">
            What I build &amp; <em>ship end-to-end.</em>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px',
              marginTop: '28px',
            }}
          >
            {[
              { slug: 'ai-workflow-automation', tag: '01 · Automation', title: 'AI & Workflow Automation', desc: 'n8n orchestration, Gemini/OpenAI pipelines, RAG & WhatsApp automation.' },
              { slug: 'zero-to-one-saas-mvp', tag: '02 · SaaS', title: 'SaaS & MVP Engineering', desc: '30-day concept-to-v1 SaaS web apps, auth, billing & multi-tenant DBs.' },
              { slug: 'app-development', tag: '03 · Apps', title: 'Web & Android App Builder', desc: 'Single-codebase React/TypeScript web apps & Capacitor Android builds.' },
              { slug: 'website-builder', tag: '04 · Websites', title: 'Custom Website Builder', desc: 'High-speed, prerendered Next.js/Vite sites built for Google & AI Search.' },
              { slug: 'system-architecture', tag: '05 · Architecture', title: 'System Architecture & ERP', desc: 'Scalable APIs, RBAC, 40+ module ERPs, Redis failover & code audits.' },
            ].map((sv) => (
              <a
                key={sv.slug}
                href={withBase(`/services/${sv.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/services/${sv.slug}`);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  padding: '20px',
                  borderRadius: '18px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.03)',
                  color: 'inherit',
                  textDecoration: 'none',
                }}
              >
                <span className="tagm" style={{ color: 'var(--accent)' }}>{sv.tag}</span>
                <h3 style={{ margin: 0, fontSize: '18px', lineHeight: 1.25 }}>{sv.title}</h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--t2)', lineHeight: 1.5, flex: 1 }}>{sv.desc}</p>
                <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--accent)', marginTop: '6px' }}>
                  Request Custom Quote →
                </span>
              </a>
            ))}
          </div>
          <div style={{ marginTop: '22px', display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '13.5px', fontWeight: 600 }}>
            <a href={withBase('/services')} onClick={(e) => { e.preventDefault(); onNavigate('/services'); }} style={{ color: 'var(--accent)' }}>
              Explore All Services →
            </a>
            <a href={withBase('/blog')} onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} style={{ color: 'var(--t2)' }}>
              Read Engineering Guides →
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ paddingTop: '60px', paddingBottom: '70px' }}>
        <div className="wrap">
          <div className="eyebrow rv" style={{ marginBottom: '16px' }}>
            Testimonials
          </div>
          <h2 className="title rv">
            What founders, teammates and
            <br />
            <em>stakeholders say.</em>
          </h2>
          <div className="tgrid">
            {princeProfile.testimonials.map((t) => (
              <div className="t rv" key={t.name}>
                <div className="st">{t.context}</div>
                <p>{t.quote}</p>
                <div className="by">
                  <i>{t.initials}</i>
                  <div>
                    {t.name}
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
