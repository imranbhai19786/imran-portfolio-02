import Ghost from "./Ghost.jsx";
import SiteFooter from "./SiteFooter.jsx";

/** The last section of every inner page. */
export default function Closing() {
  return (
    <section className="close">
      <Ghost words={["Imran", "Say hello", "Imran"]} />
      <h2>Let’s create something great for your brand.</h2>
      <a className="pill" href="contact.html"><span>Let’s talk</span><i aria-hidden="true" /></a>
      <p>Quick response, flexible pricing. Prefer chat? <a href="https://wa.me/916397435909" target="_blank" rel="noopener"><strong>WhatsApp me</strong></a></p>
      <SiteFooter />
    </section>
  );
}
