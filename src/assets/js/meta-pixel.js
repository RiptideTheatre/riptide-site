/* Meta Pixel for Reset, only after consent.
   Pages call rtTrack("InitiateCheckout") / rtTrack("Purchase", {value:45, currency:"GBP"}).
   Nothing loads and nothing is sent until the visitor accepts the banner.
   The choice is remembered in localStorage ("rt-ads-consent": "yes" | "no"). */
(function () {
  var PIXEL_ID = "1174967838838571";
  var KEY = "rt-ads-consent";
  var queue = [];
  var loaded = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded) return;
    loaded = true;
    /* Meta's standard loader */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
    queue.forEach(function (q) { window.fbq("track", q[0], q[1] || {}); });
    queue = [];
  }

  window.rtTrack = function (event, params) {
    if (loaded && window.fbq) window.fbq("track", event, params || {});
    else queue.push([event, params]);
  };

  function banner() {
    var css = document.createElement("style");
    css.textContent =
      ".rt-consent{position:fixed;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9999;max-width:520px;margin:0 auto;" +
      "background:#FAFAF8;color:#1E2431;border:1px solid #D6D9D5;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.18);padding:16px 18px;" +
      "font:15px/1.5 'Hanken Grotesk',system-ui,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}" +
      ".rt-consent p{margin:0;flex:1 1 240px}" +
      ".rt-consent div{display:flex;gap:8px}" +
      ".rt-consent button{font:inherit;font-weight:500;border-radius:999px;padding:8px 16px;cursor:pointer;border:1px solid #1E2431;background:transparent;color:#1E2431}" +
      ".rt-consent button.yes{background:#1E2431;color:#FAFAF8}";
    document.head.appendChild(css);
    var box = document.createElement("div");
    box.className = "rt-consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookies");
    box.innerHTML = '<p>We use cookies to see which ads bring people to Reset.</p><div><button type="button" class="no">Decline</button><button type="button" class="yes">Accept</button></div>';
    box.querySelector(".yes").onclick = function () { set("yes"); box.remove(); load(); };
    box.querySelector(".no").onclick = function () { set("no"); box.remove(); queue = []; };
    document.body.appendChild(box);
  }

  var choice = get();
  if (choice === "yes") load();
  else if (choice !== "no") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner);
    else banner();
  }
})();
