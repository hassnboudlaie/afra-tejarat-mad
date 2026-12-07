import { fileURLToPath } from "node:url";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { site, titleFor } from "./src/lib/afra";
import { featuredParts } from "./src/lib/sourcing";

const output = fileURLToPath(new URL("../redesign", import.meta.url));

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function writeCataloguePages() {
  const home = await readFile(join(output, "index.html"), "utf8");
  const pages = [
    ...site.categories.map(category => ({
      folder: `categories/${category.id}`,
      title: titleFor(category, "fa"),
      description: category.description.fa,
    })),
    ...featuredParts.map(part => ({
      folder: `parts/${part.id}`,
      title: part.title.fa,
      description: part.description.fa,
    })),
  ];
  await Promise.all(pages.map(async page => {
    const folder = join(output, page.folder);
    await mkdir(folder, { recursive: true });
    const html = home
      .replaceAll('"./assets/', '"../../assets/')
      .replace('href="../"', 'href="../../../"')
      .replace(/<title>[^<]+<\/title>/, () => `<title>${escapeHtml(page.title)} | افرا تجارت ماد</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(page.description));
    await writeFile(join(folder, "index.html"), html);
  }));
}

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    { name: "afra-catalogue-pages", apply: "build", closeBundle: writeCataloguePages },
  ],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    outDir: "../redesign",
    emptyOutDir: true,
  },
});
