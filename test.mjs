import assert from "node:assert/strict";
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
console.log("ScopeSeal: 10 assertions passed");
