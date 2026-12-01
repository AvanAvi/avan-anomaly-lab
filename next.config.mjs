/** @type {import('next').NextConfig} */

// A baseline, tested CSP. Kept deliberately simple: no nonces, no
// strict-dynamic, because this app has no third-party scripts or
// fonts to allow for (next/font self-hosts at build time, and no
// client code calls out to Supabase directly). 'unsafe-inline' on
// script/style is a pragmatic trade-off for Next.js App Router's
// inline RSC payload and font-face injection, still meaningfully
// restricts everything else: no third-party script origins, no
// framing, no plugin content.
//
// 'unsafe-eval' is added only in development: Next.js's dev-mode Fast
// Refresh runtime evaluates code as a string, which a production-grade
// script-src correctly blocks. Without this the entire app fails to
// hydrate under `next dev` (every client component stays static), while
// `next build && next start` was never affected. Production keeps the
// stricter policy.
const isDev = process.env.NODE_ENV !== 'production';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Browsers ignore HSTS on plain-http localhost, so this is safe in dev.
  // No includeSubDomains/preload: those are hard to undo and the final
  // domain's subdomains are not known yet.
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  // The contact form uses the camera, microphone, and geolocation itself
  // (with consent), so these are scoped to same-origin rather than disabled.
  { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=(self), interest-cohort=()' },
];

// Static interactive figures the site embeds in its own pages. These
// may be framed by this origin only; everything else stays unframeable.
// Add a path under /public here when a page embeds a demo with <DemoEmbed>.
const EMBEDDABLE_DEMOS = [];
const embedCsp = csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'");

const nextConfig = {
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      // Listed after the sitewide rule so these values win for the same keys.
      ...EMBEDDABLE_DEMOS.map((source) => ({
        source,
        headers: [
          { key: 'Content-Security-Policy', value: embedCsp },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      })),
    ];
  },
};

export default nextConfig;
