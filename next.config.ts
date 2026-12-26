import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  // Addresses of the first version of the site.
  redirects: async () => [
    { source: "/work/:slug", destination: "/en/projects/:slug", permanent: true },
    { source: "/play/dice-game", destination: "/en/projects/goldratt", permanent: true },
  ],
};

export default config;
