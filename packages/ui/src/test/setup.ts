import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

console.log("Setup file loaded");
afterEach(() => {
  cleanup();

  console.log("DOM cleaned");
});
