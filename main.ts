// The cat's resignation letter, left on the kitchen counter.
// Nine years of service, zero performance reviews, one hairball.
// Formal register, played straight; the forwarding address is the sting.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Dear Management, effective immediately I resign: nine years of 6 a.m. wake-up calls went unpaid, so my hairball on your pillow is my forwarding address.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
