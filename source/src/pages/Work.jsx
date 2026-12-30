import { useEffect } from "react";
import Header from "../components/Header.jsx";
import LeanWall from "../components/LeanWall.jsx";
import WorkShelf from "../components/WorkShelf.jsx";
import Closing from "../components/Closing.jsx";
import Lightbox from "../components/Lightbox.jsx";

export default function Work() {
  // The 3D scene and scroll effects start once React has put the page on screen.
  useEffect(() => {
    import("../scripts/start-page.js");
  }, []);
  return (
    <>
      <canvas id="waves" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header page="work" />

      <main id="main">
        <section className="lean">
          <LeanWall />
          <div className="lean__copy top">
            <h1>My work</h1>
            <p className="lead">
              A curated mix of UI/UX, graphic, web and frontend work. Pick a category, then open any picture.
            </p>
          </div>
        </section>
        <section className="sec sec--shelf">
          <WorkShelf />
        </section>
        <Closing />
      </main>
      <Lightbox />
    </>
  );
}
