import { useEffect } from "react";
import Hero from "../sections/Hero.jsx";
import Works from "../sections/Works.jsx";
import About from "../sections/About.jsx";
import Wall from "../sections/Wall.jsx";
import Services from "../sections/Services.jsx";
import Projects from "../sections/Projects.jsx";
import Flyers from "../sections/Flyers.jsx";
import Skills from "../sections/Skills.jsx";
import Reviews from "../sections/Reviews.jsx";
import Contact from "../sections/Contact.jsx";
import Loader from "../components/Loader.jsx";
import Header from "../components/Header.jsx";
import Lightbox from "../components/Lightbox.jsx";

export default function Home() {
  // The 3D scene and scroll effects start once React has put the page on screen.
  useEffect(() => {
    import("../scripts/start-home.js");
  }, []);
  return (
    <>
      <Loader />
      <canvas id="waves" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header page="index" />

      <main id="main">
        <Hero />
        <Works />
        <About />
        <Wall />
        <Services />
        <Projects />
        <Flyers />
        <Skills />
        <Reviews />
        <Contact />
      </main>
      <Lightbox />
    </>
  );
}
