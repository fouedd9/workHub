import { describe, it, expect } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("should merge CSS classes", () => {
    expect(cn("p-4", "text-white")).toBe("p-4 text-white");
  });

  it("should resolve conflicting Tailwind classes", () => {
    expect(cn("p-4", "p-8")).toBe("p-8");
  });
  it("should handle conditional classes", () => {
    expect(cn("p-4", false && "opacity-50", true && "text-white")).toBe(
      "p-4 text-white",
    );
  });
});
