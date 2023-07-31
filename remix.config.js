/** @type {import('@remix-run/dev').AppConfig} */
module.exports = {
  ignoredRouteFiles: ["**/.*", ""],
  watchPaths: ["!**/*.fixture.tsx"],
  future: {
    v2_normalizeFormMethod: true,
    v2_meta: true,
    v2_headers: true,
    v2_routeConvention: true,
    v2_errorBoundary: true,
    v2_dev: true,
  },
  // When running locally in development mode, we use the built in remix
  // server. This does not understand the vercel lambda module format,
  // so we default back to the standard build output.
  serverBuildPath: process.env.NODE_ENV === "development" ? "build/index.js" : "api/index.js",
  ignoredRouteFiles: ["**/.*"],
  publicPath: "/build/",
  serverMainFields: ["main", "module"],
  serverModuleFormat: "cjs",
  serverPlatform: "node",
  serverMinify: false,
};
