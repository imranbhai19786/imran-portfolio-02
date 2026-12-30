export default function Services() {
  return (
    <section className="services" id="services">
      <h2 className="big">What I make</h2>
      <div className="strips" id="strips">
        <article className="strip strip--uiux" data-work="uiux">
          <h3>UI/UX design</h3>
          <p>Wireframes, user flows and polished app screens, made clear and easy to use.</p>
          <div className="strip__art">
            <img src="thumbs/work-lyfcare-ui.webp" alt="" loading="lazy" />
          </div>
        </article>
        <article className="strip strip--graphic" data-work="graphic">
          <h3>Graphic design</h3>
          <p>Posters, social posts, banners and branding made for your audience.</p>
          <div className="strip__art">
            <img src="thumbs/flyers-coffee-post.webp" alt="" loading="lazy" />
          </div>
        </article>
        <article className="strip strip--web" data-work="web">
          <h3>Web design</h3>
          <p>Responsive sites for portfolios, businesses and landing pages.</p>
          <div className="strip__art">
            <img src="thumbs/work-ghar-sajao-interiors.webp" alt="" loading="lazy" />
          </div>
        </article>
        <a className="strip strip--video" href="contact.html">
          <h3>Video editing</h3>
          <p>Short edits, promos and motion-ready content for social media.</p>
          <div className="strip__art strip__play">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path d="M30 18 84 50 30 82Z" />
            </svg>
            <i />
          </div>
        </a>
        <article className="strip strip--frontend" data-work="frontend">
          <h3>Frontend builds</h3>
          <p>Design ideas turned into fast, responsive web pages.</p>
          <div className="strip__art strip__code">
            <pre aria-hidden="true">{"<Hero>\n  <Title>\n    Hello\n  </Title>\n  <Button/>\n</Hero>"}</pre>
          </div>
        </article>
      </div>
      <div className="services__foot">
        <a href="services.html" className="btn btn--glass">
          All services and process
        </a>
      </div>
    </section>
  );
}
