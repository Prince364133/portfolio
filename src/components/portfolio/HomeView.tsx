import React, { useEffect, useRef, useState } from 'react';
import { caseStudies, princeProfile } from '../../data/princePortfolioData';
import { setupMarquees, setupRevealsAndScrubs } from '../../utils/portfolioEffects';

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
  const peekRef = useRef<HTMLDivElement>(null);

  const [greetingIdx, setGreetingIdx] = useState(0);
  const [greetingText, setGreetingText] = useState(princeProfile.greetings[0].text);
  const [peekSrc, setPeekSrc] = useState<string>('');
  const [peekOn, setPeekOn] = useState(false);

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

  // Practice row hover floating thumbnail (.lp-peek)
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (min-width:1001px)').matches) return;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!peekOn) {
        cx = x;
        cy = y;
      }
    };
    const id = window.setInterval(() => {
      if (!peekOn || !peekRef.current) return;
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      peekRef.current.style.transform = `translate3d(${cx + 24}px,${cy - peekRef.current.offsetHeight / 2}px,0)`;
    }, 16);

    window.addEventListener('mousemove', onMove);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('mousemove', onMove);
    };
  }, [peekOn]);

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
              alt={princeProfile.fullName}
              className="portrait"
              ref={portraitRef}
              src={portraitUrl}
            />
          </div>

          <div className="hero-left">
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
            <a className="hc-cta" href="#/contact" onClick={(e) => handleLink(e, '#/contact')}>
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
              href="#/about"
              onClick={(e) => handleLink(e, '#/about')}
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
                onMouseEnter={() => {
                  setPeekSrc(`${base}${item.hoverImage}`);
                  setPeekOn(true);
                }}
                onMouseLeave={() => setPeekOn(false)}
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
                    href={`#/${item.slug}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLink(e, `#/${item.slug}`);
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

      {/* Floating Hover Peek */}
      <div
        aria-hidden="true"
        className={`lp-peek${peekOn ? ' on' : ''}`}
        ref={peekRef}
        style={{ aspectRatio: '16/9' }}
      >
        {peekSrc && <img alt="" decoding="async" src={peekSrc} />}
      </div>

      {/* SELECTED WORK (PINNED HORIZONTAL TRACK) */}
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
                  {featuredWork.map((item) => (
                    <a
                      className="wk7-c rv"
                      href={`#/${item.slug}`}
                      key={item.slug}
                      onClick={(e) => handleLink(e, `#/${item.slug}`)}
                    >
                      <figure>
                        <img
                          alt={item.title}
                          className="lz ld"
                          loading="lazy"
                          src={`${base}${item.cardImage}`}
                        />
                      </figure>
                      <div className="m">
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.cardDesc}</p>
                        </div>
                        <i aria-hidden="true">↗</i>
                      </div>
                    </a>
                  ))}
                  <a
                    className="wk7-all"
                    href="#/work"
                    onClick={(e) => handleLink(e, '#/work')}
                  >
                    <span aria-hidden="true" className="ic">→</span>
                    <span className="lbl">View all work</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="work-more rv">
            <a className="link" href="#/work" onClick={(e) => handleLink(e, '#/work')}>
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
                  <div className="shots">
                    {init.shots.map((sh) => (
                      <div className="shot" key={sh.alt}>
                        <img
                          alt={sh.alt}
                          className="lz ld"
                          loading="lazy"
                          src={`${base}${sh.src}`}
                        />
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
