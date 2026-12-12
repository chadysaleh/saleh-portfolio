// Chooses between the original layout (default) and Version 2.
// Runs in <head> before the page paints. Version 2's files are only loaded when it is on.
(function () {
  var root = document.documentElement;
  var on = false;
  try {
    var q = new URLSearchParams(location.search).get("v");
    on = q ? q === "2" : localStorage.getItem("layout") === "2";
  } catch (e) {}

  // Any button marked data-layout switches layout and reloads (the choice is remembered)
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-layout]");
    if (!b) return;
    try { localStorage.setItem("layout", b.dataset.layout); } catch (err) {}
    location.href = location.pathname;
  });

  if (!on) return;
  root.classList.add("v2");
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "css/v2.css?v=4";
  document.head.appendChild(css);
  // By DOMContentLoaded the page's own scripts (and their data) have run
  document.addEventListener("DOMContentLoaded", function () {
    var s = document.createElement("script");
    s.src = "js/v2.js?v=7";
    document.body.appendChild(s);
  });
  // If Version 2 fails to start, fall back to the original layout
  setTimeout(function () {
    if (!root.classList.contains("v2-ready")) root.classList.remove("v2");
  }, 4000);
})();
