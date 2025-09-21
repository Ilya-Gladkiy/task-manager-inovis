export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt", "@vueuse/nuxt"],
  css: ["@/assets/css/tailwind.css"],
  runtimeConfig: {
    public: {
      apiBase: "http://localhost:3000",
    },
  },
});
