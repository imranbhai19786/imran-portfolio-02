import { createRoot, hydrateRoot } from "react-dom/client";

/** The built site already holds the page as HTML, so React takes it over; in development it draws it from scratch. */
export function mount(Page) {
  const root = document.getElementById("root");
  if (root.firstElementChild) hydrateRoot(root, <Page />);
  else createRoot(root).render(<Page />);
}
