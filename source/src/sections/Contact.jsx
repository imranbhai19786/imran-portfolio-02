import Ghost from "../components/Ghost.jsx";
import MailForm from "../components/MailForm.jsx";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <Ghost words={["Contact", "Say hello", "Contact"]} />
      <a className="pill" href="https://wa.me/916397435909" target="_blank" rel="noopener">
        <span>Let’s talk</span>
        <i aria-hidden="true" />
      </a>
      <div className="win win--form">
        <div className="win__bar">
          <i />
          <i />
          <i />
          <span>imran / contact</span>
        </div>
        <div className="win__body contact__body">
          <div>
            <h2>Have a project in mind?</h2>
            <p className="soft">
              Open to full-time UI/UX and web designer roles, freelance work and brand identity projects.
            </p>
            <p>
              <a href="mailto:imran.codewithdesign@gmail.com">imran.codewithdesign@gmail.com</a>
            </p>
            <p>
              <a href="https://wa.me/916397435909" target="_blank" rel="noopener">
                +91 639-743-5909
              </a>
            </p>
            <p className="soft">DLF Phase 3, Gurugram</p>
          </div>
          <MailForm className="form" id="contactForm">
            <label>
              Your name
              <input name="name" required autoComplete="name" />
            </label>{" "}
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>{" "}
            <label>
              Project scope
              <select name="scope">
                <option>UI/UX &amp; Product Design</option>
                <option>Website / React Web App</option>
                <option>Graphic &amp; Print Campaign</option>
                <option>Brand Book &amp; Visual Identity</option>
                <option>AI-Driven Design Sprint</option>
              </select>
            </label>{" "}
            <label>
              Message
              <textarea name="message" rows="3" required />
            </label>{" "}
            <button className="btn btn--solid btn--full" type="submit">
              Write the email
            </button>
          </MailForm>
        </div>
      </div>
      <footer className="end">
        <span>© 2026 Imran • imranportfolio02</span>
        <a href="https://imranbhai19786.github.io/imran-portfolio-01/">Imran Portfolio 01</a>
      </footer>
    </section>
  );
}
