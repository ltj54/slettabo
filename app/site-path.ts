export const siteBasePath = (process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "/slettabo").replace(/\/$/, "");

export function sitePath(path: string) {
  if (path.startsWith("/") && !path.startsWith("//")) return `${siteBasePath}${path}`;
  return path;
}
