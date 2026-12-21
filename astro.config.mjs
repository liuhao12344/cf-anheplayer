// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";
import path from "path";
import { fileURLToPath } from "url";
import { prepareSources } from "./scripts/lib/prepare-sources.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** 读取 JSON 文件，失败时返回 null（构建期文件尚未生成时不阻塞） */
const readJson = (relPath) => {
  try {
    return JSON.parse(fs.readFileSync(path.resolve(__dirname, relPath), "utf8"));
  } catch {
    return null;
  }
};

// 构建/开发前准备 public/sources/（本地音源副本与在线音源镜像）
const prepareBuildDataIntegration = {
  name: "prepare-build-data",
  hooks: {
    "astro:config:setup": async ({ command }) => {
      if (command !== "dev" && command !== "build") return;
      await prepareSources(__dirname);
    },
  },
};

// AnhePlayer 独立宣传页，部署到 Cloudflare Pages（anhe-player.loc.cc）。
export default defineConfig({
  site: "https://anhe-player.loc.cc",
  output: "static",
  trailingSlash: "always",
  devToolbar: {
    enabled: false,
  },
  integrations: [
    prepareBuildDataIntegration,
    sitemap({
      // 站点已收敛为音源状态单页，sitemap 只收录 /sources/
      filter: (page) => new URL(page).pathname === "/sources/",
      // 音源状态每 4 小时更新一次，lastmod 取检测结果时间
      lastmod: new Date(),
      serialize(item) {
        const status = readJson("src/data/sources-status.json");
        const parseDate = (value) => {
          const date = value ? new Date(value) : null;
          return date && !Number.isNaN(date.getTime()) ? date : null;
        };
        return {
          ...item,
          lastmod: parseDate(status?.generatedAt) ?? item.lastmod,
          changefreq: "hourly",
          priority: 0.8,
        };
      },
    }),
  ],
  i18n: {
    locales: ["zh-CN"],
    defaultLocale: "zh-CN",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  },
});
