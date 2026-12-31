(() => {
  "use strict";
  const key = "astrolinke-language";
  const read = (storage, k) => { try { return window[storage].getItem(k); } catch { return null; } };
  const write = (storage, k, value) => { try { window[storage].setItem(k, value); } catch {} };
  let manuallySelected = false;
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-language]");
    if (!a) return;
    manuallySelected = true;
    write("localStorage", key, a.dataset.language);
  });
  // Only the neutral home entry uses automatic selection. Language-specific
  // article URLs are never redirected; both are crawlable without JavaScript.
  if (document.body.dataset.languageEntry !== "true" || location.pathname !== "/" || location.hash) return;
  const pick = lang => { if (!manuallySelected && lang === "my" && read("localStorage", key) !== "en") location.replace("/my/" + location.search); };
  const chosen = read("localStorage", key);
  if (chosen === "my" || chosen === "en") { pick(chosen); return; }
  // Same-origin navigation intentionally stays on the explicitly selected URL.
  try { if (document.referrer && new URL(document.referrer).origin === location.origin) return; } catch {}
  const cached = read("sessionStorage", key + "-country");
  if (cached === "MM" || cached === "OTHER") { pick(cached === "MM" ? "my" : "en"); return; }
  const fallback = () => {
    const burmese = (navigator.languages || [navigator.language]).some(x => /^my(?:-|$)/i.test(x || ""));
    pick(burmese ? "my" : "en");
  };
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") { fallback(); return; }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1800);
  fetch("https://get.geojs.io/v1/ip/country", {signal: controller.signal, credentials:"omit", referrerPolicy:"no-referrer", cache:"no-store"})
    .then(res => { if (!res.ok) throw Error("country lookup failed"); return res.text(); })
    .then(text => { const code = text.trim().toUpperCase(); if (!/^[A-Z]{2}$/.test(code) || code === "XX") throw Error("unknown country"); write("sessionStorage", key + "-country", code === "MM" ? "MM" : "OTHER"); pick(code === "MM" ? "my" : "en"); })
    .catch(fallback).finally(() => clearTimeout(timer));
})();