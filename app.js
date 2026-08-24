(function (root) {
  "use strict";

  const CURRENCY = {
    USD: { locale: "en-US", digits: 2 }, KRW: { locale: "ko-KR", digits: 0 },
    EUR: { locale: "en-IE", digits: 2 }, GBP: { locale: "en-GB", digits: 2 },
    CAD: { locale: "en-CA", digits: 2 }, AUD: { locale: "en-AU", digits: 2 }
  };

  function finiteNonNegative(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : fallback;
  }

  function calculate(input) {
    const hours = finiteNonNegative(input.hours, 0);
    const rate = finiteNonNegative(input.rate, 0);
    const bufferPercent = finiteNonNegative(input.bufferPercent, 0);
    const rushPercent = input.rush ? 25 : 0;
    const base = hours * rate;
    const buffer = base * bufferPercent / 100;
    const rush = (base + buffer) * rushPercent / 100;
    return { hours, rate, bufferPercent, rushPercent, base, buffer, rush, total: base + buffer + rush };
  }

  function money(amount, currency) {
    const code = CURRENCY[currency] ? currency : "USD";
    const config = CURRENCY[code];
    return new Intl.NumberFormat(config.locale, { style: "currency", currency: code, minimumFractionDigits: config.digits, maximumFractionDigits: config.digits }).format(amount);
  }

  function clean(value, fallback) { return String(value || "").trim() || fallback; }

  function makeMessage(input, result) {
    const client = clean(input.client, "there");
    const project = clean(input.project, "our project");
    const change = clean(input.change, "the additional requested work");
    const days = Math.floor(finiteNonNegative(input.days, 0));
    const impact = days === 0 ? "does not change the current delivery date" : `adds ${days} business day${days === 1 ? "" : "s"} to the delivery timeline`;
    return `Hi ${client},\n\nThanks for the request regarding ${project}. I’m happy to add the following change:\n\n${change}\n\nBecause this falls outside the original scope, I’ve prepared a change order for ${money(result.total, input.currency)}. This includes ${result.hours} estimated hour${result.hours === 1 ? "" : "s"} of work${result.bufferPercent ? ` and a ${result.bufferPercent}% delivery-risk buffer` : ""}${result.rushPercent ? ", plus rush scheduling" : ""}. The change ${impact}.\n\nPayment terms: ${clean(input.payment, "Before work begins")}. I’ll schedule the work once you reply “Approved” and payment is arranged.\n\nIf you’d prefer to keep the original budget and timeline, no problem—I’ll continue with the original scope.\n\nThank you.`;
  }

  const api = { calculate, money, makeMessage };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ScopeSeal = api;

  if (typeof document === "undefined") return;
  const byId = (id) => document.getElementById(id);
  const form = byId("change-order-form");
  function read() { return { client: byId("client").value, project: byId("project").value, change: byId("change").value, hours: byId("hours").value, rate: byId("rate").value, currency: byId("currency").value, bufferPercent: byId("buffer").value, days: byId("days").value, payment: byId("payment").value, rush: byId("rush").checked }; }
  function render() {
    const input = read(); const result = calculate(input);
    byId("total").textContent = money(result.total, input.currency);
    const extras = [`${result.hours} hours × ${money(result.rate, input.currency)}`];
    if (result.bufferPercent) extras.push(`${result.bufferPercent}% buffer`);
    if (result.rushPercent) extras.push(`${result.rushPercent}% rush fee`);
    byId("breakdown").textContent = extras.join(" + ");
    byId("message").value = makeMessage(input, result);
  }
  form.addEventListener("input", render);
  byId("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(byId("message").value); byId("status").textContent = "Copied. Ready to send."; }
    catch (_) { byId("message").select(); byId("status").textContent = "Select and copy the highlighted message."; }
  });
  byId("download").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([byId("message").value], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "change-order.txt"; link.click(); URL.revokeObjectURL(url);
    byId("status").textContent = "Downloaded change-order.txt";
  });
  render();
})(typeof globalThis !== "undefined" ? globalThis : this);
