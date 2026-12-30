import Ghost from "../components/Ghost.jsx";

export default function About() {
  return (
    <section className="about" id="about">
      <Ghost words={["Imran", "Portfolio", "Imran", "Portfolio"]} />
      <div className="win" data-tilt3d="">
        <div className="win__bar">
          <i />
          <i />
          <i />
          <span>imran / about</span>
        </div>
        <div className="win__body about__body">
          <div className="about__pic" role="img" aria-label="Portrait of Imran" />
          <div>
            <p className="hey">Hey!</p>
            <h2>Creative design, built with code and AI.</h2>
            <p className="soft">
              From mobile apps like Lyfcare and school web platforms to complete brand books, print-ready
              campaigns and React builds, I pair visual polish with dependable engineering.
            </p>
            <div className="metrics">
              <div>
                <strong>40+</strong>
                <span>Campaign flyers</span>
              </div>
              <div>
                <strong>17</strong>
                <span>Web &amp; UI projects</span>
              </div>
              <div>
                <strong>2+</strong>
                <span>Years of experience</span>
              </div>
            </div>
            <div className="row">
              <a href="about.html" className="btn btn--solid">
                More about me
              </a>
              <a href="assets/Imran-Resume.pdf?v=2" target="_blank" rel="noopener" className="btn btn--glass">
                Download resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
