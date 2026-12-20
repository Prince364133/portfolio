import React, { useEffect, useRef, useState } from 'react';
import { princeProfile } from '../../data/princePortfolioData';
import { setupRevealsAndScrubs } from '../../utils/portfolioEffects';

interface AboutViewProps {
  onNavigate: (hash: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLElement>(null);
  const absTRef = useRef<HTMLParagraphElement>(null);
  const statsUlRef = useRef<HTMLUListElement>(null);
  const believeRef = useRef<HTMLUListElement>(null);
  const [showAllExp, setShowAllExp] = useState(false);

  const base = import.meta.env.BASE_URL;
  const ap = princeProfile.aboutPage;

  useEffect(() => {
    const clean = setupRevealsAndScrubs(pageRef.current);

    // Scrubbed intro sentence (#absT) with inline photo pills
    const t = absTRef.current;
    let rafId = 0;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let words: HTMLElement[] = [];
    let pills: { el: HTMLElement; at: number }[] = [];

    if (t) {
      words = Array.from(t.querySelectorAll<HTMLElement>('.sw'));
      const children = Array.from(t.children) as HTMLElement[];
      let wCount = 0;
      pills = [];
      children.forEach((c) => {
        if (c.classList.contains('sw')) wCount++;
        else if (c.classList.contains('abs-p')) pills.push({ el: c, at: wCount });
      });

      const updateAbsT = () => {
        rafId = 0;
        if (rm) {
          words.forEach((w) => w.classList.add('on'));
          pills.forEach((p) => p.el.classList.add('on'));
          return;
        }
        const run = t.closest('.abh-run') as HTMLElement | null;
        const st = run?.querySelector('.abh') as HTMLElement | null;
        if (!run || !st) return;
        const rr = run.getBoundingClientRect();
        const top = parseFloat(getComputedStyle(st).top) || 0;
        const dist = (run.offsetHeight - st.offsetHeight) * 0.92;
        const p = dist > 0 ? Math.max(0, Math.min(1, (top - rr.top) / dist)) : 1;
        const f = Math.floor(p * words.length);
        words.forEach((w, i) => {
          w.classList.toggle('on', i < f);
          w.classList.toggle('cur', i === f && p > 0 && p < 1);
        });
        pills.forEach((x) => x.el.classList.toggle('on', f >= x.at));
      };

      const req = () => {
        if (!rafId) rafId = window.requestAnimationFrame(updateAbsT);
      };
      updateAbsT();
      window.addEventListener('scroll', req, { passive: true });
      window.addEventListener('resize', req);

      // Stats rise animation
      const ul = statsUlRef.current;
      let statsIo: IntersectionObserver | null = null;
      if (ul && !rm && 'IntersectionObserver' in window) {
        ul.classList.add('pre');
        statsIo = new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              if (!e.isIntersecting) return;
              statsIo?.disconnect();
              ul.classList.add('go');
              window.setTimeout(() => ul.classList.add('done'), 1200);
            });
          },
          { threshold: 0.3 }
        );
        statsIo.observe(ul);
      }

      // Interests stagger
      const bel = believeRef.current;
      let belIo: IntersectionObserver | null = null;
      if (bel && !rm && 'IntersectionObserver' in window) {
        Array.from(bel.children).forEach((li, i) => {
          (li as HTMLElement).style.transitionDelay = `${i * 90}ms`;
        });
        belIo = new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              if (e.isIntersecting) {
                bel.classList.add('in');
                belIo?.disconnect();
              }
            });
          },
          { threshold: 0.3 }
        );
        belIo.observe(bel);
      } else if (bel) {
        bel.classList.add('in');
      }

      return () => {
        clean();
        window.removeEventListener('scroll', req);
        window.removeEventListener('resize', req);
        if (rafId) window.cancelAnimationFrame(rafId);
        statsIo?.disconnect();
        belIo?.disconnect();
      };
    }

    return clean;
  }, []);

  const scrubWords = ap.scrubText.split(' ');
  const bentoItems = [
    { cls: 'bt-main', src: `${base}media/prince-portrait.webp`, alt: 'Prince Kumar portrait' },
    { cls: 'bt-pup', src: `${base}media/card-kridaz.svg`, alt: 'Kridaz.com platform' },
    { cls: 'bt-a', src: `${base}media/card-hubsnap.svg`, alt: 'Hubsnap Creator OS' },
    { cls: 'bt-b', src: `${base}media/card-ims.svg`, alt: 'IMS 40+ enterprise modules' },
    { cls: 'bt-d', src: `${base}media/card-ea.svg`, alt: 'EA Overseas portal' },
  ];

  return (
    <main data-view="about" id="aboutPage" ref={pageRef}>
      <header className="pg ab4">
        <div className="abh-outer">
          <div className="abh-run">
            <div aria-hidden="true" className="mesh">
              <i className="b1" />
              <i className="b2" />
              <i className="b3" />
            </div>
            <div className="abh">
              <div className="wrap">
                <div className="eyebrow">About me</div>
                <p aria-label={ap.scrubText} className="abs-t" id="absT" ref={absTRef} role="text">
                  {scrubWords.map((w, idx) => (
                    <React.Fragment key={idx}>
                      <span className="sw">{w}</span>{' '}
                      {idx === 3 && (
                        <span className="abs-p">
                          <img alt="" className="lz ld" loading="lazy" src={`${base}media/prince-portrait.webp`} style={{ objectPosition: '50% 15%' }} />
                        </span>
                      )}
                      {idx === 12 && (
                        <span className="abs-p">
                          <img alt="" className="lz ld" loading="lazy" src={`${base}media/card-hubsnap.svg`} />
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <div className="wrap abh-img">
            <div className="ab9-bento">
              {bentoItems.map((b) => (
                <figure className={b.cls} key={b.cls}>
                  <img alt={b.alt} className="lz ld" loading="eager" src={b.src} />
                </figure>
              ))}
              {bentoItems.map((b) => (
                <figure aria-hidden="true" className={b.cls} key={`dup-${b.cls}`}>
                  <img alt="" className="lz ld" loading="eager" src={b.src} />
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="wrap ab9-t ab9-t2">
          <h1 className="pg-title">
            {ap.bentoTitle} <em>{ap.bentoTitleEm}</em>
          </h1>
          <div className="ab9-c">
            <div className="ab-copy">
              <p className="ab-lead rv">{ap.bentoLead}</p>
            </div>
            <a
              className="link"
              href="#/resume"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/resume');
              }}
            >
              <span className="lt">View resume</span> ↗
            </a>
          </div>
        </div>

        <div className="wrap ab9-s">
          <ul className="ab9-r" ref={statsUlRef}>
            {ap.stats.map((st, idx) => (
              <li key={st.label} style={{ ['--i' as string]: idx }}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="wrap">
        {/* EXPERIENCE */}
        <section className="abn abx">
          <div className="sec-head">
            <div className="eyebrow rv">Experience</div>
            <p className="lead rv">{ap.experienceLead}</p>
          </div>
          <input
            aria-label="Show all experience"
            checked={showAllExp}
            className="xpx"
            id="xpx"
            type="checkbox"
            onChange={(e) => setShowAllExp(e.target.checked)}
          />
          <div className="xpw">
            <div className="xp">
              {ap.experiences.map((exp) => (
                <div className="xg2 rv" key={exp.company}>
                  <div className="xg2-l">
                    <h3>{exp.company}</h3>
                    <p>{exp.location}</p>
                    <p>{exp.period}</p>
                  </div>
                  <div className="xg2-r">
                    {exp.roles.map((r) => (
                      <div className="xr2" key={r.title}>
                        <h4>{r.title}</h4>
                        <time>{r.period}</time>
                        <ul className="xa">
                          {r.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <label className="xpm" htmlFor="xpx" role="button" tabIndex={0}>
            <span className="m">{showAllExp ? 'Show less' : 'Show all experience'}</span>
            <span className="l">Show less</span>
          </label>
        </section>

        {/* APPROACH */}
        <section className="abn abp">
          <div className="sec-head">
            <div className="eyebrow rv">How I approach a project</div>
            <h2 className="title rv">
              {ap.approachTitle}
              <br />
              <em>{ap.approachTitleEm}</em>
            </h2>
          </div>
          <div className="hl2-g rv">
            {ap.approachSteps.map((s) => (
              <div key={s.num}>
                <span>{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT I DO */}
        <section className="abn abd">
          <div className="sec-head">
            <div className="eyebrow rv">What I do</div>
            <h2 className="title rv">
              {ap.whatIDoTitle}
              <br />
              <em>{ap.whatIDoTitleEm}</em>
            </h2>
          </div>
          <div className="hl2-g rv">
            {ap.disciplines.map((d) => (
              <div key={d.num}>
                <span>{d.num}</span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW I WORK WITH TEAMS */}
        <section className="abn abn-w">
          <div className="sec-head">
            <div className="eyebrow rv">How I work with teams</div>
            <h2 className="title rv">
              {ap.teamWorkTitle}
              <br />
              <em>{ap.teamWorkTitleEm}</em>
            </h2>
          </div>
          <div className="hl2-g rv">
            {ap.teamRoutines.map((r) => (
              <div key={r.num}>
                <span>{r.num}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & STACK */}
        <section className="abn abe">
          <div className="sec-head">
            <div className="eyebrow rv">Education &amp; Stack</div>
          </div>
          <div className="abn-4 rv">
            {ap.education.map((edu) => (
              <div key={edu.degree}>
                <b>{edu.degree}</b>
                <span>{edu.notes || edu.institution}</span>
              </div>
            ))}
            {ap.skillHighlights.map((sh) => (
              <div key={sh.label}>
                <b>{sh.label}</b>
                <span>{sh.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* OUTSIDE THE BRIEF */}
        <section className="abn abi">
          <div className="abi-h">
            <div className="eyebrow rv">Outside the brief</div>
            <h2 className="title rv">
              What I&apos;m building and <em>exploring.</em>
            </h2>
          </div>
          <ul className="abi-l" ref={believeRef}>
            {ap.interests.map((item) => (
              <li key={item}>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <section className="abn-b rv">
            <div className="eyebrow">What I believe</div>
            <p className="abn-q">{ap.belief}</p>
          </section>
        </section>
      </div>
    </main>
  );
};
