import { CONTACT } from "../data/data.js";

/** Opens the visitor's email app with the message filled in. */
function send(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.currentTarget));
  const subject = `Project inquiry from ${d.name || "your portfolio"}`;
  const body = Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join("\n");
  location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function MailForm({ children, ...rest }) {
  return <form {...rest} onSubmit={send}>{children}</form>;
}
