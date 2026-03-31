export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Browser config
      BROWSER: "chrome" | "firefox" | "webkit";
      HEADLESS?: "true" | "false";

      // Base URL for tests
      BASE_URL: string;

      // Timeouts
      DEFAULT_TIMEOUT?: string;

      // Credentials (example)
      USERNAME?: string;
      PASSWORD?: string;

      // Environment type
      NODE_ENV: "development" | "test" | "production";

      // API configuration
      API_BASE_URL?: string;
      API_KEY?: string;

      // Retry config
      RETRY_COUNT?: string;
    }
  }
}