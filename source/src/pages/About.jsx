import { useEffect } from "react";
import Header from "../components/Header.jsx";
import Ghost from "../components/Ghost.jsx";
import Files from "../components/Files.jsx";
import Bars from "../components/Bars.jsx";
import KitList from "../components/KitList.jsx";
import Switches from "../components/Switches.jsx";
import Likes from "../components/Likes.jsx";
import Closing from "../components/Closing.jsx";

export default function About() {
  // The 3D scene and scroll effects start once React has put the page on screen.
  useEffect(() => {
    import("../scripts/start-page.js");
  }, []);
  return (
    <>
      <canvas id="waves" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header page="about" />

      <main id="main">
        <section className="top hello">
          <Ghost words={["Imran", "Designer", "Imran"]} />
          <div className="hello__copy">
            <h1>Hello, I’m Imran</h1>
            <p className="lead">
              I focus on clean visuals and user-friendly digital experiences. Over the last 2 years I have
              worked across graphic design, web design, UI/UX, video editing and frontend support.
            </p>
            <div className="row">
              <a href="contact.html" className="btn btn--solid">
                Let’s talk
              </a>
              <a href="assets/Imran-Resume.pdf?v=2" target="_blank" rel="noopener" className="btn btn--glass">
                Download resume
              </a>
            </div>
          </div>
          <div className="hello__pic">
            <div role="img" aria-label="Portrait of Imran" />
            <p className="note">
              <strong>2+</strong>years of experience
            </p>
            <p className="note">
              <strong>50+</strong>projects completed
            </p>
            <p className="note">
              <strong>100%</strong>client satisfaction
            </p>
          </div>
        </section>
        <section className="sec">
          <h2 className="big">My journey, file by file</h2>
          <Files />
        </section>
        <section className="sec">
          <h2 className="big">Skills and proficiency</h2>
          <p className="soft">How deep each craft goes, from pixel-level UI to production code.</p>
          <Bars />
          <KitList />
        </section>
        <section className="sec traits">
          <div>
            <h2 className="big">What I bring</h2>
            <Switches />
          </div>
          <div>
            <h2 className="big">What I love</h2>
            <Likes />
            <p className="talks">I speak Hindi, English and Urdu.</p>
          </div>
        </section>
        <Closing />
      </main>
    </>
  );
}
