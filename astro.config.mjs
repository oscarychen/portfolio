// @ts-check

import { readdirSync, readFileSync } from "node:fs";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Map each blog post URL to its last-modified date for the sitemap.
const blogDir = new URL("./src/content/blog/", import.meta.url);
const postDates = new Map(
  readdirSync(blogDir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const src = readFileSync(new URL(f, blogDir), "utf8");
      const field = (name) => src.match(new RegExp(`^${name}:\\s*"?([^"\\n]+)"?`, "m"))?.[1];
      const date = new Date(field("updatedDate") ?? field("pubDate") ?? "");
      return [`https://oscarchen.ca/blog/${f.replace(/\.mdx?$/, "")}/`, date];
    })
    .filter(([, d]) => !Number.isNaN(d.valueOf())),
);

// https://astro.build/config
export default defineConfig({
  site: "https://oscarchen.ca",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith("/404/"),
      serialize(item) {
        const lastmod = postDates.get(item.url);
        if (lastmod) item.lastmod = lastmod.toISOString();
        return item;
      },
    }),
  ],
});
