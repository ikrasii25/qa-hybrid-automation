import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "jdwokn",
  e2e: {
    experimentalPromptCommand: true,
    baseUrl: "https://www.saucedemo.com"
  },
});
