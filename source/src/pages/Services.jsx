import { useEffect } from "react";
import Header from "../components/Header.jsx";
import Closing from "../components/Closing.jsx";
import Lightbox from "../components/Lightbox.jsx";

export default function Services() {
  // The 3D scene and scroll effects start once React has put the page on screen.
  useEffect(() => {
    import("../scripts/start-page.js");
  }, []);
  return (
    <>
      <canvas id="waves" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header page="services" />

      <main id="main">
        <section className="top top--row">
          <h1>Services</h1>
          <p className="lead">
            Design and creative services for businesses, brands and freelance clients, focused on helping
            ideas look professional and work better online.
          </p>
          <div className="deck" id="deck">
            <article className="panelx strip--uiuxx">
              <button type="button" className="panelx__tab" aria-label="UI/UX design">
                <span>UI/UX design</span>
              </button>
              <div className="panelx__in">
                <div>
                  <h2>UI/UX design</h2>
                  <p>
                    Wireframes, user flows, modern interfaces and polished digital experiences designed for
                    clarity and usability.
                  </p>
                  <a href="contact.html" className="btn btn--solid">
                    Start a project
                  </a>
                </div>
                <div className="strip__art">
                  <img src="thumbs/work-lyfcare-ui.webp" alt="" loading="lazy" />
                </div>
              </div>
            </article>
            <article className="panelx strip--graphicx">
              <button type="button" className="panelx__tab" aria-label="Graphic design">
                <span>Graphic design</span>
              </button>
              <div className="panelx__in">
                <div>
                  <h2>Graphic design</h2>
                  <p>
                    Social media creatives, posters, banners, branding assets and marketing visuals tailored
                    to your audience.
                  </p>
                  <a href="contact.html" className="btn btn--solid">
                    Start a project
                  </a>
                </div>
                <div className="strip__art">
                  <img src="thumbs/flyers-coffee-post.webp" alt="" loading="lazy" />
                </div>
              </div>
            </article>
            <article className="panelx strip--webx">
              <button type="button" className="panelx__tab" aria-label="Web design">
                <span>Web design</span>
              </button>
              <div className="panelx__in">
                <div>
                  <h2>Web design</h2>
                  <p>
                    Clean, responsive website designs for portfolios, business sites and landing pages that
                    feel modern and professional.
                  </p>
                  <a href="contact.html" className="btn btn--solid">
                    Start a project
                  </a>
                </div>
                <div className="strip__art">
                  <img src="thumbs/work-ghar-sajao-interiors.webp" alt="" loading="lazy" />
                </div>
              </div>
            </article>
            <article className="panelx strip--videox">
              <button type="button" className="panelx__tab" aria-label="Video editing">
                <span>Video editing</span>
              </button>
              <div className="panelx__in">
                <div>
                  <h2>Video editing</h2>
                  <p>
                    Short-form edits, promotional videos and engaging motion-ready content for social and
                    business use.
                  </p>
                  <a href="contact.html" className="btn btn--solid">
                    Start a project
                  </a>
                </div>
                <div className="strip__art strip__play">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <path d="M30 18 84 50 30 82Z" />
                  </svg>
                  <i />
                </div>
              </div>
            </article>
            <article className="panelx strip--frontendx">
              <button type="button" className="panelx__tab" aria-label="Frontend development">
                <span>Frontend development</span>
              </button>
              <div className="panelx__in">
                <div>
                  <h2>Frontend development</h2>
                  <p>
                    Frontend implementation that turns design ideas into responsive web pages and interactive
                    layouts.
                  </p>
                  <a href="contact.html" className="btn btn--solid">
                    Start a project
                  </a>
                </div>
                <div className="strip__art strip__code" aria-hidden="true">
                  <pre>{"<Hero>\n  <Title>\n    Hello\n  </Title>\n  <Button/>\n</Hero>"}</pre>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="sec">
          <h2 className="big">From idea to final result</h2>
          <p className="soft">
            A simple and transparent process, so your project is delivered smoothly and on time.
          </p>
          <div className="path" id="path">
            <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#D8B4FE" />
                  <stop offset=".5" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#5a35c0" />
                </linearGradient>
              </defs>
              <path d="M120 60 C520 -30 900 120 860 260 C820 420 180 330 200 500 C215 640 560 560 860 760" />
              <path
                id="trail"
                d="M120 60 C520 -30 900 120 860 260 C820 420 180 330 200 500 C215 640 560 560 860 760"
              />
            </svg>
            <ol>
              <li style={{ "--x": "4", "--y": "2", "--r": "-2deg" }}>
                <b>1</b>
                <h3>Discussion</h3>
                <p>Understand your needs and project goals.</p>
              </li>
              <li style={{ "--x": "62", "--y": "17", "--r": "2deg" }}>
                <b>2</b>
                <h3>Planning</h3>
                <p>Create a clear strategy and timeline.</p>
              </li>
              <li style={{ "--x": "12", "--y": "48", "--r": "-1.5deg" }}>
                <b>3</b>
                <h3>Design and development</h3>
                <p>Bring ideas to life with creativity and precision.</p>
              </li>
              <li style={{ "--x": "66", "--y": "74", "--r": "1.5deg" }}>
                <b>4</b>
                <h3>Final delivery</h3>
                <p>Review, refine and deliver the final result.</p>
              </li>
            </ol>
          </div>
        </section>
        <Closing />
      </main>
      <Lightbox />
    </>
  );
}
