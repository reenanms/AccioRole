import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // Starts the production server (built by `npm test`) and stops it after
    // all tests, even when they fail.
    globalSetup: ["tests/setup/server.ts"],
  },
});
