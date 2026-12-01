// lib/writing.ts
// Published long-form pieces for the Science & Tech page. Only finished,
// public writing goes here: each entry links to where it actually lives.
// While this list is empty, the Science & Tech page and its card on the
// home page are left out of the site.

export interface Article {
  title: string;
  excerpt: string;
  tags: string[];
  /** Where the piece is published. Required: no link, no entry. */
  href: string;
  /** Publication date as shown on the card, e.g. "March 2027". */
  date: string;
}

export const SCIENCE_ARTICLES: Article[] = [];

export const HAS_SCIENCE_ARTICLES = SCIENCE_ARTICLES.length > 0;
