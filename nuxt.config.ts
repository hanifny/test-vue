export default defineNuxtConfig({
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBaseUrl: 'http://127.0.0.1:8000',
    }
  }
})