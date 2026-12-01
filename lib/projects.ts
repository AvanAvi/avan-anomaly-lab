// lib/projects.ts
// The projects shown on the home page and in the workshop (/projects).
// Only published work belongs here: every entry links to a public
// repository, and every claim in it should be checkable there.
//
// To add a project, append one object to PROJECTS. Nothing else needs
// to change: the filter tags, the stats and the home page count are all
// derived from this list.

export type ProjectStatus = "released" | "active";

export interface Project {
  /** Stable id, used as the React key. Usually the repository name. */
  slug: string;
  title: string;
  /** Year the project started, or a range such as "2019–2026". */
  years: string;
  /** One sentence for the home page list. */
  tagline: string;
  /** Two or three plain sentences: what it is and what it does. */
  summary: string;
  /** Short, specific facts a reader can verify in the repository. */
  highlights: string[];
  tags: string[];
  status: ProjectStatus;
  /** Public source code. Required: unpublished work does not go here. */
  repo: string;
  /** Optional live demo or documentation site. */
  demo?: string;
}

export const STATUS_LABELS: Record<ProjectStatus, { label: string; tone: "positive" | "active" | "neutral" }> = {
  released: { label: "Released", tone: "positive" },
  active: { label: "Active", tone: "active" },
};

export const PROJECTS: Project[] = [
  {
    slug: "mini-rag",
    title: "mini-rag",
    years: "2026",
    tagline: "Hybrid keyword and embedding search that answers from a small local corpus, or says it can't.",
    summary:
      "A small hybrid-retrieval question-answering pipeline over a local corpus of 20 English Wikipedia articles on fusion, reactor safety and industrial control systems. It combines BM25 keyword search with dense embedding search, merges the two rankings with reciprocal rank fusion, and only answers when the best match clears a threshold, so a question the corpus can't answer gets \"Not found in the corpus.\" instead of a guess.",
    highlights: [
      "Built-in evaluation on 31 hand-written questions (25 answerable, 6 unanswerable) comparing BM25, dense and hybrid retrieval at two chunk sizes with hit@k, recall@k and MRR.",
      "Reports its own limits: on this question set hybrid search did not beat dense search alone, and the README says so with the numbers.",
      "One TOML file configures corpus, chunking, embedding model and answer generator, with commands to build a question set and recalibrate the threshold for a new corpus or model.",
      "393 tests and 34 logged design decisions, each with its reasons and trade-offs.",
    ],
    tags: ["Python", "RAG", "BM25", "Embeddings", "Evaluation"],
    status: "released",
    repo: "https://github.com/AvanAvi/mini-rag",
  },
  {
    slug: "proofcrawl",
    title: "proofcrawl",
    years: "2026",
    tagline: "A Rust crawler built around evidence: a receipt for every URL it considers, including the ones it skips.",
    summary:
      "A self-hostable web crawler in Rust whose main output is evidence. Every URL it considers, allowed or denied, gets a receipt recording the crawler's declared identity and purpose, the site signals it observed, and the rule and reasons behind the decision. The scope is deliberately limited to that evidence core, and the end-to-end crawl pipeline is not built yet.",
    highlights: [
      "Parsers for robots.txt, Content-Signal, TDMRep, ai.txt, X-Robots-Tag and meta robots, feeding a policy evaluator that records why each URL was allowed or denied.",
      "Receipt types with canonical JSON encoding, SHA-256 hashing and a versioned receipt schema.",
      "An SSRF-safe HTTP client on reqwest and rustls, tested against a local mock site.",
      "Strict gates in CI: no unsafe code, no unwrap or panic, documented public items, cargo-audit, cargo-deny and a custom convention checker.",
    ],
    tags: ["Rust", "Web crawling", "tokio", "Security"],
    status: "active",
    repo: "https://github.com/AvanAvi/rust_webscrapper",
  },
  {
    slug: "infinite-trials",
    title: "Infinite Trials",
    years: "2019–2026",
    tagline: "Integer partition numbers as a password encoding, an honest analysis of why V1 fails, and a keyed, reversible V3.",
    summary:
      "A long-running project on integer partition numbers as a basis for password encoding. Version 1, an undergraduate project in Python, mapped each character to a partition number and summed them. A later analysis showed why that can't be decrypted exactly: addition ignores character order and collides heavily, so the 10-character password \"password12\" shares its value with 166,165 other character multisets.",
    highlights: [
      "Version 2 in C++17 with GMP and CMake: meet-in-the-middle, backtracking-with-pruning and hybrid decryption strategies, built and tested in CI.",
      "Version 3 is a different, reversible construction: base-62 encoding, a keyed Feistel network with an HMAC-SHA256 round function and cycle walking, then unranking into a partition.",
      "A written threat model states what Version 3 does not cover: deterministic encryption, a custom unaudited Feistel construction, and ciphertext length leaking password length.",
      "An interactive browser showcase in TypeScript and Vite, with the heavy math in a Web Worker, where every number traces to the analysis documents or live computation.",
    ],
    tags: ["Python", "C++", "TypeScript", "Cryptography", "Number theory"],
    status: "active",
    repo: "https://github.com/AvanAvi/Infinite_Trials",
  },
];
