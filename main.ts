import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I told my manager I need a better work-life balance, so he moved my desk closer to the window, handed me a plant, and called it a promotion.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
