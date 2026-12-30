/* Shared content for every 3D page — reuses the V2 assets one folder up */
export const A = "assets/";
export const NET = "https://imranportfolio01.netlify.app/"; // full-size images for the popup (an <img> needs no CORS)
export const PROJECTS = [
  { title: "VoxCall AI – Mobile App UI", role: "UI Design • 84-Screen Mobile App", tools: "Figma, Light & Dark Themes, Prototyping", img: "work/voxcall-splash.jpg", thumb: "work/voxcall-splash.jpg", live: "https://www.figma.com/proto/q3UiLjCFSsoaHQxPuLlC6o/Designs?page-id=7624%3A2404&node-id=7624-2983&starting-point-node-id=7624%3A2405&scaling=scale-down", desc: "A complete mobile app design for real-time AI translated calls (Hindi ↔ English): 84 screens from onboarding to calling, subscriptions and settings, in light and dark themes." },
  { title: "Lyfcare – Family Care Mobile UI", role: "UI/UX Design • Mobile E-Commerce", tools: "Figma, Mobile Design System, E-Commerce UX", img: "work/lyfcare-ui.png", thumb: "work/lyfcare-ui.png", live: A + "work/lyfcare-ui.pdf", desc: "Conversion-focused mobile e-commerce UI for Lyfcare featuring age-based discovery, auto-refill plans, Caregiver Hub and WhatsApp Circle." },
  { title: "ShopEase – E-Commerce App UI", role: "UI/UX Design • 7-Screen Flow", tools: "Figma, Checkout & Cart UX", img: "work/shopease-full.jpg", thumb: "work/shopease-cover.jpg", desc: "Complete 7-screen mobile commerce UI: onboarding, login, Mega Sale home, product detail, coupon cart, UPI checkout and receipt." },
  { title: "Luxury Watch Store – Mobile UI", role: "UI/UX Design • Dark Luxury Retail", tools: "Figma, Dark-Mode UI, Product Gallery UX", img: "work/watch-store-full.jpg", thumb: "work/watch-store-cover.jpg", desc: "Dark-theme timepiece shopping app with an editorial auth splash, categorised watch discovery, discount grid and product detail." },
  { title: "Ghar Sajao Interiors – Live Website", role: "Web Design & Development", tools: "HTML5, CSS3, JavaScript", img: "work/ghar-sajao-interiors.jpg", thumb: "work/ghar-sajao-interiors.jpg", live: "https://gharsajaointeriors.com/", desc: "Interior design & contractor website across Delhi NCR, Goa and Hyderabad with modular kitchen packages and quote booking." },
  { title: "Lyfcare – Brand Identity & Logo", role: "Branding • Logo & Mockups", tools: "Adobe Illustrator, Brand Guidelines", img: "work/lyfcare-brand-book.png", thumb: "work/lyfcare-brand-cover.png", live: A + "work/lyfcare-brand-book.pdf", desc: "Infinity-ribbon logo, connected wordmark, employee ID, smartwatch, App Store and iOS icon applications." },
  { title: "World Human Rights Day", role: "Awareness Campaign", tools: "Illustrator, Photoshop", img: "work/human-rights-day.png", thumb: "work/human-rights-day.png", desc: "Multi-variant campaign built around inclusive hand illustrations, radiant globe symbolism and editorial typography." },
  { title: "Snow – Winter Vacation", role: "Holiday Flyer • Winter Series", tools: "Photoshop, Illustrator", img: "work/aurora-alpine.png", thumb: "work/aurora-alpine.png", desc: "Night-sky alpine winter vacation flyer for the Dec – Jan holidays." },
  { title: "Winter Vacation – Holiday Series", role: "Holiday Flyer • Winter Series", tools: "Illustrator, Photoshop", img: "work/swiss-crimson-sun.png", thumb: "work/swiss-crimson-sun.png", desc: "Minimal winter vacation flyer with a crimson sun, layered mountains and a Dec – Jan ribbon." },
  { title: "Business Portfolio Website", role: "Development • Responsive Web", tools: "HTML5, CSS3, JavaScript", img: NET + "assets/business-portfolio-website-BBiZXHJL.png", thumb: "netlify/business-portfolio.jpg", desc: "A clean personal portfolio website designed to present skills, projects, and services for job and freelance opportunities." },
  { title: "Franciscan School Website – Classic", role: "Web Design • Educational Platform", tools: "Figma, HTML5, CSS3", img: NET + "assets/franciscan-school-classic-hero-NYEulsxk.png", thumb: "netlify/franciscan-classic.jpg", live: NET + "projects/franciscan-school-classic.pdf", desc: "An elegant school homepage in navy and gold, with quick-access admission links, principal’s note, news, toppers, gallery, and school stats." },
  { title: "Franciscan School Website – Playful", role: "Web Design • Illustrated Theme", tools: "Figma, Illustration, Web UI", img: NET + "assets/franciscan-school-playful-DGn7ykUt.jpg", thumb: "netlify/franciscan-playful.jpg", live: NET + "projects/franciscan-school-playful.pdf", desc: "A colourful, kid-friendly school website with an illustrated hero, quick-access icons, news board, photo gallery, birthdays, and toppers." },
  { title: "Franciscan School Website – Orange", role: "Web Design • Vibrant Layout", tools: "Figma, Web UI, Responsive Design", img: NET + "assets/franciscan-school-orange-CfB2Ht-U.jpg", thumb: "netlify/franciscan-orange.jpg", live: NET + "projects/franciscan-school-orange.jpg", desc: "A bold orange school website with rounded shapes, notice board, principal and founder messages, photo and video galleries, and app download." },
  { title: "Web Design Figma Concept 01", role: "Web Design • Interactive Prototype", tools: "Figma, Auto Layout, Prototyping", img: NET + "assets/kartech-web-solutions-f9ezVJrQ.png", thumb: "netlify/figma-concept-01.jpg", live: "https://www.figma.com/proto/q3UiLjCFSsoaHQxPuLlC6o/Untitled?node-id=3492-448&t=HXv5CZtd1Pgs4hbk-1&scaling=scale-down-width&content-scaling=fixed&page-id=1907%3A4682", desc: "An interactive Figma web design concept with a polished layout and responsive presentation." },
  { title: "Web Design Figma Concept 02", role: "Web Design • Interactive Prototype", tools: "Figma, Grid Layout, Navigation UX", img: NET + "assets/web-design-figma-concept-02-BgcmPz99.png", thumb: "netlify/figma-concept-02.jpg", live: "https://www.figma.com/proto/q3UiLjCFSsoaHQxPuLlC6o/Untitled?node-id=2628-1999&t=Hr9fDbtf1qxmeNtj-1&scaling=scale-down-width&content-scaling=fixed&page-id=2591%3A350", desc: "A second interactive Figma web design concept focused on clean sections and user-friendly navigation." },
  { title: "IMRAN Personal Brand Identity", role: "Branding • Logo & Stationery", tools: "Illustrator, Photoshop, InDesign", img: "full/imran-brand.jpg", thumb: "netlify/imran-brand.jpg", live: NET + "projects/imran-brand-identity.jpg", desc: "A modern personal logo and identity for “Design | Develop | Create”, with a forward-moving swoosh, a blue and orange palette, signage, and business card mockups." },
  { title: "Winter Vacation Break", role: "School Holiday Announcement", tools: "Photoshop", img: "work/torn-paper-adventure.png", thumb: "work/torn-paper-adventure.png", desc: "School winter break announcement flyer (20 Dec – 5 Jan) over snowy mountain photography." },
];

export const SCHOOL_PROTOS = [
  ["01", "school-prototype-01--C_cciXN.jpg", "node-id=3-3&page-id=3%3A2&starting-point-node-id=3%3A3"],
  ["02", "school-prototype-02-BveWW0ko.png", "node-id=3-6300&page-id=3%3A1907&starting-point-node-id=3%3A6300"],
  ["03", "school-prototype-03-CJ4VSzY1.png", "node-id=3-8019&page-id=3%3A8018&starting-point-node-id=3%3A8019"],
  ["04", "school-prototype-04-BeO_Aovo.png", "node-id=2-4795&page-id=2%3A1624&starting-point-node-id=2%3A4795"],
  ["05", "school-prototype-05-cuYg2PV0.png", "node-id=926-4328&page-id=604%3A2&starting-point-node-id=926%3A4328"],
  ["06", "school-prototype-06-BKtPIEff.png", "node-id=947-993&page-id=604%3A679&starting-point-node-id=947%3A993"],
  ["07", "school-prototype-07-pnlLIslF.png", "node-id=983-534&page-id=604%3A2109&starting-point-node-id=983%3A534"],
  ["08", "school-prototype-08-yQ6o8bo8.png", "node-id=1117-1419&page-id=632%3A2&starting-point-node-id=1117%3A1419"],
  ["09", "school-prototype-09-kb_P4JSm.png", "node-id=1052-1020&page-id=604%3A2324&starting-point-node-id=1052%3A1020"],
  ["10", "school-prototype-10-Dz3Nmlut.png", "node-id=1237-530&page-id=1189%3A2947&starting-point-node-id=1237%3A530"],
  ["11", "school-prototype-11-BOB19SgT.png", "node-id=1159-277&page-id=702%3A122&starting-point-node-id=1159%3A277"],
].map(([n, file, q]) => ({
  title: "School Website Prototype " + n, role: "Web Design • Figma Prototype", tools: "Figma Interactive Prototype",
  img: NET + "assets/" + file, thumb: "netlify/school-" + n + ".jpg",
  live: "https://www.figma.com/proto/DvZPENNV1IXEbWfNJIDWyY/School-Website-Sample?" + q + "&scaling=scale-down-width&content-scaling=fixed",
  desc: "An interactive Figma prototype of a school website design. Open it to click through the screens.",
}));

export const FLYERS = [
  ["school-classroom.jpg", "Ruskin Bond School – Classroom", "School Admission Campaign"],
  ["school-lunch-table.jpg", "Ruskin Bond School – Lunch Table", "School Admission Campaign"],
  ["school-thinking-room.jpg", "Ruskin Bond School – Thinking Room", "School Admission Campaign"],
  ["childrens-day.png", "Happy Children’s Day – 14th Nov", "School & Social Campaign"],
  ["world-aids-day.png", "World AIDS Day – 1st December", "Awareness Day Creative"],
  ["human-rights-fist.jpg", "International Human Rights Day", "Awareness Campaign"],
  ["human-rights-power.jpg", "Human Rights Day – 10th December", "Awareness Poster"],
  ["world-human-rights.png", "World Human Rights Day – One Planet", "Awareness Flyer"],
  ["human-rights-book.jpg", "World Human Rights Day – Light", "Awareness Flyer"],
  ["shaheed-diwas.jpg", "Shaheed Diwas – 23 March", "Commemorative Poster"],
  ["world-water-day.jpg", "World Water Day – 22 March", "Awareness Poster"],
  ["baisakhi.jpg", "Happy Baisakhi", "Festival Campaign Flyer"],
  ["eid-al-fitr.jpg", "Eid al-Fitr", "Festival Campaign Flyer"],
  ["ram-navami.jpg", "Ram Navami", "Festival Campaign Flyer"],
  ["navratri.jpg", "Happy Navratri", "Festival Campaign Flyer"],
  ["gudi-padwa.jpg", "Gudi Padwa", "Festival Greeting Flyer"],
  ["national-tech-day.jpg", "National Technology Day", "Awareness Campaign"],
  ["womens-day.jpg", "Women’s Day Campaign", "Campaign Poster"],
  ["happy-womens-day.jpeg", "Happy Women’s Day", "Social Campaign"],
  ["earth-day.jpg", "Earth Day Campaign", "Awareness Flyer"],
  ["bhai-dooj.png", "Happy Bhai Dooj – 11th Nov", "Festival Greeting Flyer"],
  ["govardhan-puja.png", "Happy Govardhan Puja", "Festival Greeting Flyer"],
  ["kartik-purnima.png", "Happy Kartik Purnima", "Festival Greeting Flyer"],
  ["santas-secret-visit.png", "Santa’s Secret Visit – 25th Dec", "Seasonal Holiday Flyer"],
  ["christmas-together.png", "The Magic of Christmas Together", "Seasonal Holiday Flyer"],
  ["christmas-fairytale.png", "A Christmas Fairytale", "Seasonal Holiday Flyer"],
  ["merry-christmas-ornament.png", "Merry Christmas Ornament", "Seasonal Holiday Flyer"],
  ["human-rights-scales.jpg", "Human Rights – Scales of Justice", "Awareness Campaign"],
  ["human-rights-gavel.jpg", "Human Rights – Justice Gavel", "Awareness Campaign"],
  ["skincare-kit.png", "Skincare Mini Kit", "Product Social Media Ad"],
  ["pizza-post.png", "Artisan Pizza Social Creative", "Food & Beverage Ad"],
  ["raksha-bandhan.png", "Happy Raksha Bandhan", "Festival Campaign Flyer"],
  ["coffee-post.jpg", "Special Coffee Social Ad", "Commercial Social Post"],
  ["bus-post.jpg", "Bus Travel Promotional Post", "Commercial Social Post"],
  ["abaya-fashion.png", "Fashion & Abaya Social Creative", "Commercial Social Post"],
  ["fanta-ad.webp", "Beverage Splash Ad", "Commercial Social Post"],
  ["food-ad.webp", "Food Delivery Creative", "Commercial Social Post"],
  ["easter.jpg", "Happy Easter", "Seasonal Holiday Flyer"],
  ["good-friday.jpg", "Good Friday", "Seasonal Holiday Flyer"],
  ["brand-mockup.jpg", "Product Packaging Mockup", "Brand & Packaging Design"],
  ["new-mockup.jpg", "Studio Presentation Mockup", "Brand & Print Mockup"],
].map(([f, title, role]) => ({ title, role, tools: "Photoshop, Illustrator", img: "flyers/" + f, thumb: "flyers/" + f, desc: role + " designed by Imran." }));
FLYERS.push(
  { title: "Graphic Social Post", role: "Commercial Social Post", tools: "Photoshop", img: "netlify/graphic-post.jpg", thumb: "netlify/graphic-post.jpg", desc: "Commercial Social Post designed by Imran." },
  { title: "Happy Easter – Variant", role: "Seasonal Holiday Flyer", tools: "Photoshop, Illustrator", img: "netlify/easter-2.jpg", thumb: "netlify/easter-2.jpg", desc: "Seasonal Holiday Flyer designed by Imran." },
);

export const TOOLS = [
  ["Fg", "Figma", "#D8B4FE"], ["Ps", "Photoshop", "#A77BFA"], ["Ai", "Illustrator", "#C9A2FD"], ["Id", "InDesign", "#8B5CF6"],
  ["Ae", "After Effects", "#D8B4FE"], ["Pr", "Premiere Pro", "#A77BFA"], ["Re", "React & JS", "#C9A2FD"], ["GS", "Google Stitch", "#8B5CF6"],
];

export const CONTACT = {
  email: "imran.codewithdesign@gmail.com",
  phone: "+91 639-743-5909", phoneHref: "https://wa.me/916397435909",
  location: "DLF Phase 3, Gurugram", maps: "https://www.google.com/maps?q=DLF+Phase+3+Gurugram",
};

export const SERVICES = [
  { n: "01", key: "uiux", title: "UI/UX Design", text: "Wireframes, user flows, modern interfaces and polished digital experiences designed for clarity and usability.", color: 0xd8b4fe },
  { n: "02", key: "graphic", title: "Graphic Design", text: "Social media creatives, posters, banners, branding assets and marketing visuals tailored to your audience.", color: 0xa77bfa },
  { n: "03", key: "web", title: "Web Design", text: "Clean, responsive website designs for portfolios, business sites and landing pages that feel modern and professional.", color: 0x8b5cf6 },
  { n: "04", key: "video", title: "Video Editing", text: "Short-form edits, promotional videos and engaging motion-ready content for social and business use.", color: 0xc084fc },
  { n: "05", key: "frontend", title: "Frontend Development", text: "Frontend implementation that turns design ideas into responsive web pages and interactive layouts.", color: 0xf8f7ff },
];

export const PROCESS = [
  ["01", "Discussion", "Understand your needs and project goals."],
  ["02", "Planning", "Create a clear strategy and timeline."],
  ["03", "Design & Development", "Bring ideas to life with creativity and precision."],
  ["04", "Final Delivery", "Review, refine and deliver the final result."],
];

export const REVIEWS = [
  { text: "Imran delivered a clean and modern design with strong attention to detail. Communication was smooth and the final result felt professional.", who: "Startup Client", what: "Landing Page Project", stars: 5 },
  { text: "The graphics and layout work were creative, polished, and exactly what we needed for a stronger online presence.", who: "Business Owner", what: "Branding & Graphics", stars: 5 },
  { text: "Good design sense, easy collaboration, and thoughtful UI decisions. The project felt well handled from start to finish.", who: "Creative Collaboration", what: "UI/UX Project", stars: 4 },
];

export const EXPERIENCE = [
  { when: "Feb 2026 – Present", role: "UI/UX Designer & Graphic Designer", org: "Franciscan Solutions Pvt. Ltd. – Noida",
    points: ["Designed creative graphics and marketing materials for digital and print campaigns.", "Collaborated with the team on UI/UX design and web development projects."] },
  { when: "1.2 Years", role: "Web Designer & Graphic Designer", org: "Webrife Infotech System",
    points: ["Built responsive and dynamic web applications with a strong focus on UI/UX design.", "Delivered engaging visual design and video editing solutions for client projects."] },
];

export const EDUCATION = [
  { when: "2025 – Present", title: "Bachelor of Computer Applications (BCA)", where: "IGNOU University • 1st year, pursuing", text: "Building a stronger foundation in computer applications while growing practical design and frontend skills." },
  { when: "2023 – 2025", title: "GFSD – New Media Animation", where: "Dargah Mandir Road, Sambhal", text: "Graphic design, web design, visual composition and creative tools." },
  { when: "2025", title: "Intermediate (12th)", where: "Govt Inter College, Dheemarkheri, Sambhal", text: "Continued focus on creative and digital learning." },
  { when: "2023", title: "High School (10th)", where: "CH C S M HSS, Iugawar, Sambhal", text: "Where the interest in design, digital work and visual creativity began." },
];

export const SKILLS = [
  { name: "UI/UX Design", pct: 94, tools: ["Figma", "XD", "Framer"], icon: "◐", color: "#D8B4FE" },
  { name: "Graphic & Print", pct: 92, tools: ["Brand Books", "Photoshop", "Illustrator"], icon: "✦", color: "#A77BFA" },
  { name: "Web Design", pct: 90, tools: ["HTML", "CSS", "Tailwind"], icon: "⌘", color: "#8B5CF6" },
  { name: "AI Design Workflows", pct: 90, tools: ["Google Stitch", "Firefly", "Midjourney"], icon: "✺", color: "#E9D5FF" },
  { name: "Video Editing", pct: 84, tools: ["Premiere Pro", "After Effects"], icon: "▶", color: "#C084FC" },
  { name: "Front-End", pct: 82, tools: ["React", "JavaScript", "REST API"], icon: "{}", color: "#B794FC" },
]

/** Category used by the Work page filters. */
export function categoryOf(item) {
  const r = item.role || "";
  if (/^UI/.test(r)) return "UI Design";
  if (/^Branding/.test(r)) return "Branding";
  if (/^Development|Web Design & Development/.test(r)) return "Development";
  if (/^Web Design/.test(r)) return "Web Design";
  return "Graphic Projects";
}


/** Full toolkit, by category (from the resume). */
export const SKILL_GROUPS = [
  { name: "Graphic Design", icon: "✦", color: "#A77BFA", items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "CorelDRAW", "Canva", "Photopea"] },
  { name: "UI/UX Design", icon: "◐", color: "#D8B4FE", items: ["Figma", "Adobe XD", "Framer", "Wireframing", "Prototyping", "Responsive Design"] },
  { name: "Web Design", icon: "⌘", color: "#8B5CF6", items: ["HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap", "JavaScript", "jQuery"] },
  { name: "Front-End Development", icon: "{}", color: "#B794FC", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Web Design", "REST API Integration", "Git & GitHub"] },
  { name: "Video Editing", icon: "▶", color: "#C084FC", items: ["Premiere Pro", "After Effects", "Adobe Audition", "Filmora", "CapCut Pro"] },
  { name: "AI Design Tools", icon: "✺", color: "#E9D5FF", items: ["Google Stitch", "Adobe Firefly", "Figma AI", "Canva Magic Studio", "Midjourney", "Leonardo AI", "Ideogram"] },
];
export const STRENGTHS = [
  { name: "Creativity", icon: "✦", text: "Original concepts & visual flair" },
  { name: "Problem Solving", icon: "⚙", text: "UX clarity & debugging" },
  { name: "Teamwork", icon: "◈", text: "Cross-functional sync" },
  { name: "Fast Learner", icon: "⚡", text: "Rapid AI & stack adoption" },
];
export const INTERESTS = [
  { name: "Web Design", icon: "⌘" }, { name: "Photography", icon: "◉" },
  { name: "Video Editing", icon: "▶" }, { name: "Exploring New Tech", icon: "✺" },
];
