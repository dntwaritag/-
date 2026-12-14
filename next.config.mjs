/** Static export: the build output in out/ can be hosted anywhere. */
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};
