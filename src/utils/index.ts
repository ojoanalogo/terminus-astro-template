import type { CollectionEntry } from "astro:content";
import path from "path";

export function sortMDByDate(posts: CollectionEntry<"blog">[] = []) {
  return posts.sort(
    (a, b) =>
      new Date(b.data.publishDate).valueOf() -
      new Date(a.data.publishDate).valueOf()
  );
}

/**
 * Prefixes an internal, root-relative path with the configured `base`
 * (e.g. `/terminus-astro-template` when deployed to GitHub Pages), so links
 * keep working when the site isn't served from the domain root.
 */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getBlogImage(slug: string, fileName: string) {
  const filename = path.parse(fileName);
  const name = filename.name;
  const ext = filename.ext;

  switch (ext) {
    case ".webp":
      return import(`../content/blog/${slug}/${name}.webp`);
    case ".jpg":
      return import(`../content/blog/${slug}/${name}.jpg`);
    case ".png":
      return import(`../content/blog/${slug}/${name}.png`);
    case ".svg":
      return import(`../content/blog/${slug}/${name}.svg`);
    case ".gif":
      return import(`../content/blog/${slug}/${name}.gif`);
    case ".avif":
      return import(`../content/blog/${slug}/${name}.avif`);
    case ".jpeg":
      return import(`../content/blog/${slug}/${name}.jpeg`);
    default:
      return import(`../content/blog/${slug}/${name}.jpg`);
  }
}
