import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "guards",
          include: ["tests/docs/**/*.test.ts", "tests/study/**/*.test.ts"],
        },
      },
    ],
  },
});
