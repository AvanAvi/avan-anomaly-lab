// lib/projects.ts
// The projects shown on the home page and in the workshop (/projects).
// Only published work belongs here: every entry links to a public
// repository, and every claim in it should be checkable there.
//
// To add a project, append one object to PROJECTS. Nothing else needs
// to change: the filter tags, the stats and the home page count are all
// derived from this list.

export type ProjectStatus = "released" | "active" | "completed";

/** One box in a project's flow diagram. */
export interface FlowNode {
  label: string;
  /** Optional short note under the label, such as a tool or a number. */
  detail?: string;
}

/**
 * One row of the flow diagram. A step with one node is a plain box;
 * a step with two or more draws them side by side (work done in parallel).
 */
export interface FlowStep {
  nodes: FlowNode[];
}

export interface Project {
  /** Stable id, used as the React key. Usually the repository name. */
  slug: string;
  title: string;
  /** Year the project started, or a range such as "2019–2026". */
  years: string;
  /** One sentence for the home page list. */
  tagline: string;
  /** A short plain paragraph: what it is and what it does. */
  summary: string;
  /** Tech stack. Also used as the filter tags on the workshop page. */
  tags: string[];
  /** How the project works, top to bottom, drawn as a diagram. */
  flow: FlowStep[];
  status: ProjectStatus;
  /** Public source code. Required: unpublished work does not go here. */
  repo: string;
  /** Optional live demo or documentation site. */
  demo?: string;
}

export const STATUS_LABELS: Record<ProjectStatus, { label: string; tone: "positive" | "active" | "neutral" }> = {
  released: { label: "Released", tone: "positive" },
  active: { label: "Active", tone: "active" },
  completed: { label: "Completed", tone: "neutral" },
};

export const PROJECTS: Project[] = [
  {
    slug: "mini-rag",
    title: "mini-rag",
    years: "2026",
    tagline: "Answers questions from a small set of documents, and says so when the answer isn't there.",
    summary:
      "A small question-answering tool written in Python. You ask a question and it looks through 20 Wikipedia articles on fusion, reactor safety and industrial control systems. It searches two ways at once, by matching keywords and by matching meaning, then merges the two result lists. If nothing is a close enough match, it replies \"Not found in the corpus.\" instead of guessing. It also comes with an evaluation that measures how well each search method finds the right passage.",
    tags: ["Python", "BM25", "fastembed", "NumPy"],
    flow: [
      { nodes: [{ label: "Your question" }] },
      { nodes: [{ label: "20 articles, cut into chunks", detail: "500 characters each" }] },
      {
        nodes: [
          { label: "Keyword search", detail: "BM25" },
          { label: "Meaning search", detail: "embeddings" },
        ],
      },
      { nodes: [{ label: "Merge the two rankings", detail: "reciprocal rank fusion" }] },
      { nodes: [{ label: "Best passages, or \"not found\"" }] },
    ],
    status: "released",
    repo: "https://github.com/AvanAvi/mini-rag",
  },
  {
    slug: "proofcrawl",
    title: "proofcrawl",
    years: "2026",
    tagline: "A Rust web crawler that keeps a record of every page it fetches or skips, and why.",
    summary:
      "A web crawler written in Rust that keeps a record of its own decisions. Before touching a page it reads the site's rules, such as robots.txt, ai.txt and the newer AI-usage signals, and decides whether it's allowed. Every decision, including a refusal, is saved as a receipt with a SHA-256 hash, so anyone can check later what the crawler saw and why it acted. The rule parsers, the policy check and the receipts work today. The full crawl loop isn't built yet.",
    tags: ["Rust", "tokio", "reqwest", "rustls", "serde"],
    flow: [
      { nodes: [{ label: "A URL to consider" }] },
      { nodes: [{ label: "Read the site's rules", detail: "robots.txt, ai.txt, TDMRep, headers" }] },
      { nodes: [{ label: "Policy check", detail: "allow or deny, with reasons" }] },
      {
        nodes: [
          { label: "Allowed", detail: "fetch safely" },
          { label: "Denied", detail: "skip the page" },
        ],
      },
      { nodes: [{ label: "Receipt for the decision", detail: "hashed with SHA-256" }] },
    ],
    status: "active",
    repo: "https://github.com/AvanAvi/rust_webscrapper",
  },
  {
    slug: "infinite-trials",
    title: "Infinite Trials",
    years: "2019–2026",
    tagline: "An undergraduate idea for encoding passwords with partition numbers, why it failed, and a working redesign.",
    summary:
      "This started as an undergraduate project: turn each character of a password into an integer partition number and add them up. A later analysis showed the flaw. Addition throws away the order of the characters, so many passwords end up with the same value and can't be recovered. Version 2 in C++ tries to search for the original anyway. Version 3 is a new design that is keyed and fully reversible, with a written threat model of what it doesn't protect against. A browser walkthrough lets you try each step.",
    tags: ["Python", "C++", "GMP", "TypeScript", "Vite"],
    flow: [
      { nodes: [{ label: "Password" }] },
      { nodes: [{ label: "Read it as one big number", detail: "base 62" }] },
      { nodes: [{ label: "Scramble it with a secret key", detail: "Feistel network, HMAC-SHA256" }] },
      { nodes: [{ label: "Turn the number into a partition" }] },
      { nodes: [{ label: "Reverse every step with the key", detail: "to get the password back" }] },
    ],
    status: "active",
    repo: "https://github.com/AvanAvi/Infinite_Trials",
  },
  {
    slug: "book-mgmt",
    title: "Book Management",
    years: "2025",
    tagline: "A Spring Boot app for managing books and categories, built test-first with full test coverage.",
    summary:
      "A web app for keeping a library of books sorted into categories. You can add, edit and delete books and categories through web pages or through a REST API, and the data lives in a MySQL database run with Docker. It was built test-first, with unit, integration and end-to-end tests. Line coverage and mutation coverage are both at 100%, and every push is checked in CI.",
    tags: ["Java", "Spring Boot", "MySQL", "Docker", "JUnit", "Selenium"],
    flow: [
      {
        nodes: [
          { label: "Web pages", detail: "Thymeleaf" },
          { label: "REST API", detail: "JSON" },
        ],
      },
      { nodes: [{ label: "Controllers" }] },
      { nodes: [{ label: "Services", detail: "books and categories" }] },
      { nodes: [{ label: "Repositories", detail: "Spring Data JPA" }] },
      { nodes: [{ label: "MySQL database", detail: "in Docker" }] },
    ],
    status: "completed",
    repo: "https://github.com/AvanAvi/book-mgmt",
  },
  {
    slug: "rusty-server",
    title: "RustyServer",
    years: "2024",
    tagline: "A small multithreaded web server in Rust, written with only the standard library.",
    summary:
      "A small web server written in Rust with no outside libraries. It listens for browser connections and hands each one to a pool of four worker threads, so a slow request doesn't hold up the others. It returns a home page or a 404 page, and when it stops, it waits for every worker to finish before closing.",
    tags: ["Rust", "Threads", "TCP"],
    flow: [
      { nodes: [{ label: "Browser request" }] },
      { nodes: [{ label: "TCP listener", detail: "port 7878" }] },
      { nodes: [{ label: "Thread pool", detail: "4 workers share a queue" }] },
      {
        nodes: [
          { label: "Known page", detail: "index.html" },
          { label: "Anything else", detail: "404.html" },
        ],
      },
      { nodes: [{ label: "Clean shutdown", detail: "every worker finishes" }] },
    ],
    status: "completed",
    repo: "https://github.com/AvanAvi/Rust_Server_Project",
  },
];
