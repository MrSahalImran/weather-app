import { defineConfig } from "vite";

export default defineConfig({
  // Environment variables with VITE_ prefix will be exposed to the client
  define: {
    __WEATHER_API_KEY__: JSON.stringify(process.env.WEATHER_API_KEY),
  },
  server: {
    port: 3000,
  },
});
