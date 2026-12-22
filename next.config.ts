import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // URLs from the previous version of this site. Listed one by one because /projects/* also serves images.
  async redirects() {
    return [
      {
        source: "/projects/comport-computer-laboratory-reservation-system",
        destination: "/work/comport",
        permanent: true,
      },
      {
        source: "/projects/dcart-grocery-ecommerce-management-system",
        destination: "/work/dcart",
        permanent: true,
      },
      {
        source: "/projects/cafe-pos-web-based-point-of-sale-system",
        destination: "/work/cafe-pos",
        permanent: true,
      },
      { source: "/projects/business-website-catering-service", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
