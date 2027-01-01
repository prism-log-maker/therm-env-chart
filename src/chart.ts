import * as readline from "node:readline";
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line) => {
  const [sensor, val] = line.split("=");
  if (!sensor || !val) return;
  const width = Math.min(40, Math.max(0, Math.round(Number(val))));
  process.stdout.write(`${sensor.padEnd(16)} ${"#".repeat(width)} (${val})\n`);
});