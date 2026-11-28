import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";

// Vitest doesn't enable globals, so Testing Library can't register its own
// cleanup; unmount rendered trees between tests here instead.
afterEach(async () => {
  if (typeof document !== "undefined") {
    const { cleanup } = await import("@testing-library/react");
    cleanup();
  }
});
