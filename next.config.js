/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

// Baseline hardening headers. The CSP is production-only because React's dev
// tooling needs eval. 'unsafe-inline' is required for Next's inline bootstrap
// scripts and the theme-init script; everything else is locked to same-origin.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(isProd
    ? [
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline'",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob:",
            "font-src 'self' data:",
            "connect-src 'self'",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
          ].join('; '),
        },
      ]
    : []),
];

const nextConfig = {
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // The site is now a single page; keep old links working.
  async redirects() {
    return [
      { source: '/about', destination: '/', permanent: false },
      { source: '/skills', destination: '/#skills', permanent: false },
      { source: '/education', destination: '/#education', permanent: false },
      { source: '/blog', destination: '/#writing', permanent: false },
    ];
  },
};

module.exports = nextConfig;
