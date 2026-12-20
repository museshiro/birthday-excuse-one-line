// Writes the single entry line (137 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I wrapped your gift in July to be early, hid it so well I found it today behind the Christmas lights, still wearing a bow and judging me.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    writeFileSync("entry.txt", line + "\n", "utf8");
  } catch {
    // Nothing else to try; keep the failure silent and non-destructive.
  }
}
