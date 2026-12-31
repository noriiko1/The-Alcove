import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

// Vercel fills this in during a build. It is the live domain even in preview builds,
// and follows a custom domain once one is added, so no address is written down here.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  plugins: [reactRouter()],
  define: {
    "import.meta.env.SITE_ORIGIN": JSON.stringify(domain ? `https://${domain}` : ""),
  },
});
