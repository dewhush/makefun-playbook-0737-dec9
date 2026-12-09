import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `$1,000 in week one with an AI agent.

Start cost: $35. Cursor+Claude $20, domain $12, $3 host. No ads, no course, no audience needed.

Day 0: one-page site, three sample descriptions you wrote. That is the portfolio.

Day 1: pick one narrow job — AI-written product descriptions for Shopify stores. Find 5 niche stores on X, send a free sample each.

Day 2-3: 120 cold DMs, 20 descriptions for $150. Need 7 yeses (~6% close).

Day 4-6: deliver 7 jobs at $150 = $1,050. Agent drafts, you edit 20 min each, 4 hours/day.

Invoice each job on delivery via Stripe Payment Link (50% upfront); payouts land by Day 7.

Realistic: 7 sales from 120 DMs is the hard part — newcomers average 2-4. Fallback: upsell 4 buyers to $250 bundles = $1,000.

7 x $150 = $1,050. Minus $35 = $1,015 net. The agent writes; you sell. Selling is the job. No sales by Day 3? Halve the price, double the DMs.`;

const MAX = 900;
if (TEXT.length > MAX) throw new Error(`entry is ${TEXT.length} chars, max ${MAX}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT);
console.log(`${TEXT.length} chars written to ${join(dir, "entry.txt")}`);
