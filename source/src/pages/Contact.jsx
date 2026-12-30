import { useEffect } from "react";
import Header from "../components/Header.jsx";
import Ghost from "../components/Ghost.jsx";
import MailForm from "../components/MailForm.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export default function Contact() {
  // The 3D scene and scroll effects start once React has put the page on screen.
  useEffect(() => {
    import("../scripts/start-page.js");
  }, []);
  return (
    <>
      <canvas id="waves" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header page="contact" />

      <main id="main">
        <section className="top reach">
          <Ghost words={["Contact", "Say hello", "Contact", "Say hello"]} />
          <h1>Your next design project starts here</h1>
          <a className="pill" href="https://wa.me/916397435909" target="_blank" rel="noopener">
            <span>WhatsApp</span>
            <i aria-hidden="true" />
          </a>
          <p className="lead">
            I’m available for jobs and freelance work in UI/UX, graphic design, web design, video editing and
            frontend. I usually reply within 24 hours.
          </p>
          <div className="win win--form" data-tilt3d="">
            <div className="win__bar">
              <i />
              <i />
              <i />
              <span>imran / new message</span>
            </div>
            <div className="win__body contact__body">
              <div>
                <h2>Tell me about your project</h2>
                <ul className="ways">
                  <li>
                    <span>Email</span>
                    <a href="mailto:imran.codewithdesign@gmail.com">imran.codewithdesign@gmail.com</a>
                  </li>
                  <li>
                    <span>Phone and WhatsApp</span>
                    <a href="tel:+916397435909">+91 639-743-5909</a>
                  </li>
                  <li>
                    <span>Location</span>
                    <a
                      href="https://www.google.com/maps?q=DLF+Phase+3+Gurugram"
                      target="_blank"
                      rel="noopener"
                    >
                      DLF Phase 3, Gurugram
                    </a>
                  </li>
                </ul>
              </div>
              <MailForm className="form" id="contactForm">
                <label>
                  Your name
                  <input name="name" required />
                </label>{" "}
                <label>
                  Your email
                  <input name="email" type="email" required />
                </label>{" "}
                <label>
                  Company / role (optional)
                  <input name="company" />
                </label>{" "}
                <label>
                  Project type{" "}
                  <select name="type">
                    <option>UI/UX Design</option>
                    <option>Graphic Design</option>
                    <option>Web Design</option>
                    <option>Video Editing</option>
                    <option>Frontend Development</option>
                    <option>Job Opportunity</option>
                    <option>Other</option>
                  </select>
                </label>{" "}
                <label>
                  Message
                  <textarea name="message" rows="4" required />
                </label>{" "}
                <button className="btn btn--solid btn--full" type="submit">
                  Write the email
                </button>
              </MailForm>
            </div>
          </div>
        </section>
        <section className="sec">
          <h2 className="big">More than just design</h2>
          <div className="whys" id="whys">
            <article>
              <h3>Creative solutions</h3>
              <p>Fresh and unique ideas for your brand or product.</p>
            </article>
            <article>
              <h3>On-time delivery</h3>
              <p>Projects delivered with quality and on time.</p>
            </article>
            <article>
              <h3>Clear communication</h3>
              <p>Regular updates and a transparent process.</p>
            </article>
            <article>
              <h3>Long-term support</h3>
              <p>Ongoing help even after the project is delivered.</p>
            </article>
          </div>
        </section>
        <section className="close">
          <SiteFooter />
        </section>
      </main>
    </>
  );
}
