import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // cacheComponents: true,
  // partialPrefetching: true,
  // reactCompiler: true,

  output: "export",

  // Testing sass
  // sassOptions: {
  //   implementation: 'sass-embedded'
  // },

  basePath: '/portfolio'
};

export default nextConfig;
