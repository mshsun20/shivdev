export const projects = [
  {
    id: "orbit", name: "Orbit Analytics", category: "Full Stack", type: "ANALYTICS PLATFORM",
    color: "#b7a6ee", accent: "#a689fa", art: "orbit",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    description: "A single workspace for product teams to turn noisy event data into clear, actionable insights.",
    challenge: "Product teams often have plenty of event data but still struggle to answer basic questions about activation and retention. Orbit explores how a focused workspace can make those questions easier to ask.",
    approach: "I designed an event ingestion pipeline, a relational reporting layer, and a dashboard that puts trends in context. Saved views make recurring product questions easy to revisit."
  },
  {
    id: "forma", name: "Forma Studio", category: "Frontend", type: "COMMERCE EXPERIENCE",
    color: "#c9dcae", accent: "#c9df9c", art: "forma",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    description: "An editorial storefront that makes browsing everyday objects feel more like visiting a design studio.",
    challenge: "Design-led shops need room for storytelling without making the simple job of finding a product any harder.",
    approach: "I built a responsive editorial grid, accessible product filters, and a cart that keeps the browsing context intact. A restrained visual system gives the objects room to speak."
  },
  {
    id: "relay", name: "Relay API", category: "Backend", type: "DEVELOPER TOOLING",
    color: "#a8c5e6", accent: "#90bbf8", art: "relay",
    tags: ["Node.js", "Redis", "Docker"],
    description: "A webhook delivery service with predictable retries, useful logs, and a straightforward integration.",
    challenge: "A dropped webhook can be hard to diagnose when delivery attempts are scattered across services and logs.",
    approach: "I separated ingestion from delivery with a queue, added clear retry rules, and designed an event timeline that makes it easier to see what happened during each delivery attempt."
  }
];

export const skills = [
  { title: "Frontend", number: "01", description: "Accessible interfaces that stay fast and clear across screen sizes.", tags: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", number: "02", description: "APIs and data models that are easy to understand and maintain.", tags: ["Node.js", "Express.js", "REST APIs", "MongoDB", "PostgreSQL"] },
  { title: "Delivery", number: "03", description: "Repeatable builds and practical tooling for dependable releases.", tags: ["VPS Server", "AWS", "Docker", "Git", "CI/CD"] }
];

export const services = [
  ["Website development", "Static or dynamic websites built with a modern framework and deployed to a CDN."],
  ["Software development", "Custom software solutions built with a focus on maintainability, performance, and security."],
  ["Backend development", "API design, data modeling, and integrations for new or existing products."],
  ["Frontend development", "Responsive, accessible interfaces built from a design or improved in place."],
  ["UI/UX design", "Designing interfaces and interactions that are clear, usable, and delightful."],
];

export const budgets = [
  "Not sure yet",
  "Under $5,000",
  "$5,000-$20,000",
  "$20,000-$40,000",
  "$40,000-$60,000",
  "$60,000-$80,000",
  "$80,000-$100,000",
  "$100,000+"
];
