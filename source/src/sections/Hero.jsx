export default function Hero() {
  return (
    <section className="film" id="hero">
      <canvas id="film" aria-hidden="true" />
      <div className="film__copy">
        <h1>
          Designer
          <br />
          Portfolio
        </h1>
        <div>
          <p>I’m Imran, a UI/UX, web and graphic designer in Gurugram.</p>
          <a href="#projects" className="btn btn--solid">
            See my work
          </a>
        </div>
      </div>
    </section>
  );
}
