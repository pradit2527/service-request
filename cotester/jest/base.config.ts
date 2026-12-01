import type { Config } from "jest";

/**
 * Base Jest configuration shared by all test suites.
 * Import and spread into unit.config.ts or e2e.config.ts.
 */
const base: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  transform: {
    "^.+\\.ts$": "ts-jest",
  },
  moduleFileExtensions: ["ts", "js", "json"],
  verbose: true,
  clearMocks: true,
};

export default base;
