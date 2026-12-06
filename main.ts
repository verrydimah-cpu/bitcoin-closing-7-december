// Bitcoin Closing Price on 7 December — make.fun entry (program/v1)
// Writes exactly one text to <output>/entry.txt: one exact BTC price in USD
// for the Binance BTC/USDT daily close on 7 December, plus one sentence of
// concrete reasoning. The gate requires UTF-8 text of 1-240 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });

const entry =
  "Bitcoin closes 7 December at $44,217: short covering off the 5 December capitulation low reclaims the breakdown shelf on thin Sunday liquidity, pulling the Binance BTC/USDT daily close above its post-crash consolidation.";

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
