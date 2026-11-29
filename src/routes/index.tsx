import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import gardenImage from "../assets/mossgrove-garden.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mossgrove | Gardens worth coming home to" },
      {
        name: "description",
        content: "Bespoke garden design, build and care for lasting outdoor spaces.",
      },
      { property: "og:title", content: "Mossgrove | Gardens worth coming home to" },
      {
        property: "og:description",
        content: "Bespoke garden design, build and care for lasting outdoor spaces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function LeafMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="brand-mark" fill="currentColor">
      <path d="M18.5 12.2C11.3 6.5 4.3 9 4.4 16.8c5.8 3.6 12.2 1.8 14.1-4.6Z" />
      <path d="M21.3 12.1C26.6 4.6 35 7.4 35.8 15.4c-4.9 3.4-11.4 2.5-14.5-3.3Z" />
      <path d="m20 14.5-3.1 11.1h2.7l3.3-11.1Z" />
    </svg>
  );
}

function NavigationLinks() {
  return (
    <>
      <a href="#services">Services</a>
      <a href="#work">Our Work</a>
      <a href="#process">Process</a>
      <a href="#about">About</a>
    </>
  );
}

function Index() {
  return (
    <div className="site-shell">
      <header className="site-header" id="top">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Mossgrove home">
            <LeafMark />
            <span>Mossgrove</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <NavigationLinks />
          </nav>

          <div className="header-actions">
            <a className="button button--light header-cta" href="#contact">
              Book a visit
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <details className="mobile-menu">
              <summary aria-label="Open navigation menu">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </summary>
              <nav className="mobile-menu-links" aria-label="Mobile navigation">
                <NavigationLinks />
                <a className="mobile-menu-cta" href="#contact">Book a visit</a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={gardenImage}
            alt="A considered garden with a reflecting pool, sculpted planting and warm sunset light"
          />
          <div className="hero-inner">
            <div className="hero-metric hero-metric--left">
              <strong>18</strong>
              <span>years designing</span>
            </div>
            <div className="hero-copy">
              <p className="hero-kicker">Bespoke outdoor spaces</p>
              <h1 id="hero-title">
                <span>Gardens worth</span>
                <span>coming home to.</span>
              </h1>
              <p className="hero-description">
                Bespoke garden design, build and care for lasting outdoor spaces.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#contact">
                  Plan my garden
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
                <a className="button button--outline" href="#work">See our work</a>
              </div>
            </div>
            <div className="hero-metric hero-metric--right">
              <strong>340+</strong>
              <span>gardens made</span>
            </div>
          </div>
          <div className="hero-ribbon" aria-label="Our services">
            <span>Design</span>
            <i aria-hidden="true" />
            <span>Build</span>
            <i aria-hidden="true" />
            <span>Care</span>
          </div>
        </section>

        <section className="intro-section page-section" id="about">
          <div className="section-inner intro-layout">
            <div>
              <p className="section-kicker">A little more outside</p>
              <h2>Make room for the moments that matter.</h2>
            </div>
            <div className="intro-copy">
              <p>
                A garden should feel like it belongs to you. We shape welcoming,
                enduring spaces around the way you live—then bring every detail
                to life with care.
              </p>
              <a className="text-link" href="#process">
                Get to know our approach <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="services-section page-section" id="services">
          <div className="section-inner">
            <div className="section-heading-row">
              <div>
                <p className="section-kicker">From first sketch to first sunset</p>
                <h2>Everything your garden needs to grow.</h2>
              </div>
              <p className="section-aside">
                One thoughtful team, from the first conversation through every season.
              </p>
            </div>
            <div className="service-list">
              <article className="service-item">
                <span className="service-number">01</span>
                <h3>Garden design</h3>
                <p>Personal plans that bring flow, texture and purpose outdoors.</p>
                <ArrowUpRight aria-hidden="true" size={18} />
              </article>
              <article className="service-item">
                <span className="service-number">02</span>
                <h3>Thoughtful build</h3>
                <p>Skilled making, considered materials and details made to last.</p>
                <ArrowUpRight aria-hidden="true" size={18} />
              </article>
              <article className="service-item">
                <span className="service-number">03</span>
                <h3>Ongoing care</h3>
                <p>Seasonal attention to help your garden settle in and flourish.</p>
                <ArrowUpRight aria-hidden="true" size={18} />
              </article>
            </div>
          </div>
        </section>

        <section className="work-section page-section" id="work">
          <div className="section-inner work-layout">
            <div>
              <p className="section-kicker section-kicker--light">Our work</p>
              <h2>Made for the way you want to live.</h2>
            </div>
            <div className="work-notes">
              <p>Slow mornings in the sun.</p>
              <p>Long evenings around the table.</p>
              <p>A little more green, every day.</p>
            </div>
          </div>
        </section>

        <section className="process-section page-section" id="process">
          <div className="section-inner">
            <p className="section-kicker">Good gardens begin with listening</p>
            <h2>A clear path to your outdoor space.</h2>
            <div className="process-list">
              <article>
                <span>01</span>
                <h3>Listen</h3>
                <p>We start with your place, your plans and what matters most.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Shape</h3>
                <p>Together, we make a thoughtful design for the life you live.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Bring to life</h3>
                <p>Our team builds, plants and cares for every considered detail.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section page-section" id="contact">
          <div className="section-inner contact-layout">
            <div>
              <p className="section-kicker">The first step is a conversation</p>
              <h2>Let’s make your garden feel like home.</h2>
            </div>
            <div className="contact-action">
              <a className="button button--forest" href="mailto:hello@example.com?subject=Garden%20visit">
                Book a visit <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a className="contact-email" href="mailto:hello@example.com">hello@example.com</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner footer-layout">
          <a className="brand brand--footer" href="#top" aria-label="Mossgrove home">
            <LeafMark />
            <span>Mossgrove</span>
          </a>
          <p>Gardens worth coming home to.</p>
          <a href="#top" className="back-to-top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}