import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `mongodb` is a server-only package; keep it out of the client bundle.
  serverExternalPackages: ["mongodb"],
};

export default nextConfig;
