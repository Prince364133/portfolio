import React, { useEffect, useRef } from 'react';
import { princeProfile } from '../../data/princePortfolioData';
import { setupRevealsAndScrubs } from '../../utils/portfolioEffects';

export const ContactView: React.FC = () => {
  const pageRef = useRef<HTMLElement>(null);
  const cp = princeProfile.contactPage;

  useEffect(() => {
    return setupRevealsAndScrubs(pageRef.current);
  }, []);

  return (
    <main data-view="contact" id="contactPage" ref={pageRef}>
      <header className="pg mh">
        <div aria-hidden="true" className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="wrap">
          <div className="eyebrow">{cp.eyebrow}</div>
          <h1 className="pg-title">
            {cp.title}
            <br /> <em>{cp.titleEm}</em>
          </h1>
          <p className="pg-sub">{cp.sub}</p>
        </div>
      </header>

      <section className="ct-sec">
        <div className="wrap ct9">
          <div className="ct9-write">
            <div className="rv">
              <span className="ct-tag">Write to me</span>
              <h2>Skip the form.</h2>
              <p>Email or WhatsApp, whichever you prefer. I will reply personally.</p>
            </div>
            <div className="ct9-cards rv">
              <a className="ct9-card" href={princeProfile.whatsappUrl} rel="noopener noreferrer" target="_blank">
                <span className="k">WhatsApp · {princeProfile.phone}</span>
                <strong>Chat directly</strong>
                <p>Best for quick engineering or product discussions.</p>
                <i>↗</i>
              </a>
              <a className="ct9-card" href={`mailto:${princeProfile.email}`}>
                <span className="k">Email</span>
                <strong>{princeProfile.email}</strong>
                <p>Best for role inquiries, project briefs, or technical consulting.</p>
                <i>↗</i>
              </a>
            </div>
          </div>

          <div className="ct9-split">
            <div className="ct9-panel rv">
              <span className="ct-tag">Engineering &amp; Product</span>
              <h2>Need an engineer, AI architect, or zero-to-one builder?</h2>
              <p className="d">
                Available for engineering leadership, full-stack systems, and AI workflow builds. I work directly with founders to scope clearly and ship fast.
              </p>
              <div className="blk">
                <h3 className="tagm">What I take on</h3>
                <div className="chips2">
                  {cp.services.map((srv) => (
                    <span key={srv}>{srv}</span>
                  ))}
                </div>
              </div>
              <div className="blk">
                <h3 className="tagm">How it works</h3>
                <ol className="ct-steps">
                  {cp.howItWorks.map((step) => (
                    <li key={step.num}>
                      <span>{step.num}</span>
                      <div>
                        <b>{step.title}</b>
                        <p>{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="ct9-panel rv">
              <span className="ct-tag">Live links</span>
              <h2>Explore my deployed products &amp; codebases.</h2>
              <p className="d">
                Inspect my GitHub repositories, live consulting builds, and independent startups.
              </p>
              <div className="blk">
                <h3 className="tagm">Profiles</h3>
                <div className="chips2">
                  <a href={princeProfile.github} rel="noopener noreferrer" target="_blank">
                    <span>GitHub ↗</span>
                  </a>
                  <a href={princeProfile.linkedin} rel="noopener noreferrer" target="_blank">
                    <span>LinkedIn ↗</span>
                  </a>
                  <a href={princeProfile.website} rel="noopener noreferrer" target="_blank">
                    <span>princegupta.web.app ↗</span>
                  </a>
                </div>
              </div>
              <div className="blk">
                <h3 className="tagm">Live sites</h3>
                <div className="chips2">
                  {princeProfile.additionalLinks.map((lnk) => (
                    <a href={lnk.url} key={lnk.url} rel="noopener noreferrer" target="_blank">
                      <span>{lnk.label} ↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
