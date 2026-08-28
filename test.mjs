import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { calculate, money, makeMessage } = require("./app.js");

const standard = calculate({ hours: 6, rate: 100, bufferPercent: 20, rush: false });
assert.deepEqual(standard, { hours: 6, rate: 100, bufferPercent: 20, rushPercent: 0, base: 600, buffer: 120, rush: 0, total: 720 });
assert.equal(calculate({ hours: 2, rate: 100, bufferPercent: 20, rush: true }).total, 300);
assert.equal(calculate({ hours: "bad", rate: 100, bufferPercent: 20 }).total, 0);
assert.equal(money(1234, "KRW"), "₩1,234");
assert.match(money(720, "USD"), /\$720\.00/);

const message = makeMessage({ client: "Mina", project: "Launch site", change: "Add a pricing page", hours: 1, days: 1, currency: "USD", payment: "before work begins" }, calculate({ hours: 1, rate: 80, bufferPercent: 0 }));
assert.match(message, /Hi Mina/);
assert.match(message, /Add a pricing page/);
assert.match(message, /\$80\.00/);
assert.match(message, /adds 1 business day/);
assert.match(message, /reply “Approved”/);

const terms = await readFile(new URL("./pro-terms.md", import.meta.url), "utf8");
const card = await readFile(new URL("./scope-seal-card.svg", import.meta.url), "utf8");
const page = await readFile(new URL("./index.html", import.meta.url), "utf8");
assert.match(terms, /Personal — 15,000 sats/);
assert.match(terms, /Studio — 100,000 sats/);
assert.match(terms, /must contain only the buyer's GitHub username/);
assert.match(terms, /not legal, tax, accounting/);
assert.doesNotMatch(`${terms}\n${card}`, /gimbeomjin|gmail|naver|\/Users\//i);
assert.match(card, /12 editable client scripts/);
assert.match(page, /COMPLETED PRO PACK · v1\.0\.0/);
assert.match(page, /Personal: 15,000 sats · Studio: 100,000 sats/);
assert.match(page, /shopstr\.market\/listing\/naddr1/);
assert.doesNotMatch(page, /PLANNED OFFER|early access/i);
console.log("ScopeSeal: 20 assertions passed");
