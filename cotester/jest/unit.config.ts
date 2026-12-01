import type { Config } from "jest";
import base from "./base.config.ts";

/**
 * Unit test configuration.
 * Run with: jest --config cotester/jest/unit.config.ts
 */
const config: Config = {
  ...base,
  displayName: "unit",
  roots: ["<rootDir>/../tests"],
  testMatch: ["**/*.test.ts"],
  coverageDirectory: "<rootDir>/../coverage/unit",
};

export default config;
