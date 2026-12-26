import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import localesConfig from "./src/i18n/locales.json" with { type: "json" };

const sitemapLocales = Object.fromEntries(
  localesConfig.active.map((code) => [code, code]),
);

export default defineConfig({
  site: "https://elementalearn.com",
  base: "/",
  trailingSlash: "always",
  output: "static",
  build: { format: "directory" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    sitemap({
      customPages: ["https://elementalearn.com/study/"],
      filter: (page) => !page.endsWith("/404/") && !page.endsWith("/404.html"),
      i18n: {
        defaultLocale: localesConfig.default,
        locales: sitemapLocales,
      },
    }),
  ],
});
