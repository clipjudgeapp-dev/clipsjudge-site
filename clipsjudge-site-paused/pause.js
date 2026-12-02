/* ClipsJudge pause mode (Dec 2026).
   While the app server is off, every "Sign up / Start free trial / Log in" link goes to the
   waitlist instead of a dead app, and a slim bar tells visitors we're back soon.
   The rest of the site (pricing, terms, privacy, refund, contact) stays exactly as it is.
   TO RESUME: set PAUSED = false below (or delete the pause.js line from the pages). */
(function () {
  var PAUSED = true;
  var WAITLIST = "WAITLIST_FORM_LINK";        // paste the Google Form link here
  var BACK = "back mid-December";
  if (!PAUSED) return;
  var target = WAITLIST.indexOf("http") === 0 ? WAITLIST
    : "mailto:clipjudge.app@gmail.com?subject=" + encodeURIComponent("ClipsJudge waitlist");
  var APP = "app.clipsjudge.com";
  var LABELS = { "Start free trial": "Join the waitlist", "Sign up free": "Join waitlist" };

  function css() {
    var s = document.createElement("style");
    s.textContent =
      "#cj-pause{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;display:flex;align-items:center;gap:12px;" +
      "justify-content:space-between;flex-wrap:wrap;padding:12px 14px 12px 16px;border-radius:16px;background:rgba(19,19,21,.96);" +
      "border:1px solid #2E2E33;box-shadow:0 12px 40px rgba(0,0,0,.45);color:#F4F4F5;font:600 14px/1.35 -apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif;max-width:760px;margin:0 auto}" +
      "#cj-pause i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#E8B547;margin-right:10px;box-shadow:0 0 0 4px rgba(232,181,71,.18)}" +
      "#cj-pause a{background:#E8B547;color:#141006;text-decoration:none;font-weight:800;padding:9px 14px;border-radius:10px;white-space:nowrap}" +
      "#cj-pause b{color:#fff}#cj-pause span{color:#C8C8CE}" +
      "#cj-modal{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:20px}" +
      "#cj-modal.on{display:flex}#cj-modal>div{max-width:420px;width:100%;background:#131315;border:1px solid #2E2E33;border-radius:20px;padding:24px;color:#F4F4F5;" +
      "font:15px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif}" +
      "#cj-modal h3{font-size:19px;margin:0 0 8px}#cj-modal p{color:#C8C8CE;margin:0 0 18px}" +
      "#cj-modal a{display:block;text-align:center;background:#E8B547;color:#141006;font-weight:800;text-decoration:none;padding:13px;border-radius:12px}" +
      "#cj-modal button{display:block;width:100%;margin-top:10px;background:none;border:1px solid #2E2E33;color:#C8C8CE;padding:11px;border-radius:12px;font:inherit;cursor:pointer}";
    document.head.appendChild(s);
  }

  function bar() {
    if (document.getElementById("cj-pause")) return;
    var d = document.createElement("div");
    d.id = "cj-pause";
    d.innerHTML = '<div><i></i><b>ClipsJudge is paused for an upgrade</b> <span>· ' + BACK +
      '. Accounts and hours are safe.</span></div><a href="' + target + '" target="_blank" rel="noopener">Join the waitlist →</a>';
    document.body.appendChild(d);
    var m = document.createElement("div");
    m.id = "cj-modal";
    m.innerHTML = '<div><h3>We\'re upgrading ClipsJudge</h3><p>The app is paused until ' + BACK.replace("back ", "") +
      '. Your account and remaining hours are safe. Join the waitlist and we\'ll email you (with bonus hours) the moment we\'re back.</p>' +
      '<a href="' + target + '" target="_blank" rel="noopener">Join the waitlist →</a><button type="button">Close</button></div>';
    m.addEventListener("click", function (e) { if (e.target === m || e.target.tagName === "BUTTON") m.classList.remove("on"); });
    document.body.appendChild(m);
  }

  function relabel(root) {
    var links = (root || document).querySelectorAll('a[href*="' + APP + '"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      // change only the words of the button, keep its icons/markup
      var walker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = walker.nextNode())) {
        var t = n.nodeValue.trim();
        if (LABELS[t]) n.nodeValue = n.nodeValue.replace(t, LABELS[t]);
      }
    }
  }

  // every click on an app link opens the waitlist message instead of a dead page
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="' + APP + '"]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    var m = document.getElementById("cj-modal");
    if (m) m.classList.add("on"); else window.open(target, "_blank");
  }, true);

  function start() {
    css(); bar();
    // relabel only after the page's own script has finished taking over the buttons,
    // so the two never disagree (changing them earlier upsets the page's React code)
    function later() {
      setTimeout(function () {
        relabel();
        new MutationObserver(function () { relabel(); }).observe(document.getElementById("root") || document.body,
          { childList: true, subtree: true, characterData: true });
      }, 400);
    }
    if (document.readyState === "complete") later(); else window.addEventListener("load", later);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
