import { useEffect } from "react";
import Header from "../components/Header.jsx";
import ReviewCount from "../components/ReviewCount.jsx";
import Talk from "../components/Talk.jsx";
import Ghost from "../components/Ghost.jsx";
import Compose from "../components/Compose.jsx";
import Closing from "../components/Closing.jsx";

export default function Reviews() {
  // The 3D scene and scroll effects start once React has put the page on screen.
  useEffect(() => {
    import("../scripts/start-page.js");
  }, []);
  return (
    <>
      <canvas id="waves" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header page="reviews" />

      <main id="main">
        <section className="top score">
          <div>
            <h1>What people say</h1>
            <p className="lead">
              Real feedback from clients, colleagues and collaborators who have worked with me on design, web
              and creative projects.
            </p>
            <p className="facts">
              <span>
                <strong>50+</strong> projects completed
              </span>
              <span>
                <ReviewCount /> client reviews
              </span>
              <span>
                <strong>100%</strong> positive feedback
              </span>
            </p>
          </div>
          <p className="score__num" aria-label="4.7 average rating">
            4.7
          </p>
        </section>
        <section className="sec">
          <Talk />
        </section>
        <section className="sec">
          <Ghost words={["Your turn", "Review", "Your turn"]} />
          <div className="win" data-tilt3d="">
            <div className="win__bar">
              <i />
              <i />
              <i />
              <span>imran / new review</span>
            </div>
            <Compose />
          </div>
        </section>
        <Closing />
      </main>
    </>
  );
}
