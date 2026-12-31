import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "social-preview",
      transformIndexHtml(html) {
        const url = process.env.SITE_URL?.replace(/\/$/, "");
        return url ? html.replace("./share.jpg", url + "/share.jpg") : html;
      },
    },
  ],
});
