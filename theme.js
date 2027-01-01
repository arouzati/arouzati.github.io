// The site has four looks, one per rug (palettes in themes.css). It opens in the
// Isfahan look; clicking the hero rug moves to the next one (see rug.js), and the
// choice holds while the visitor moves between pages.
// Preview one with ?theme=isfahan | nain | crimson | star
// The button in the header dims whichever look is on, and the browser remembers it.
// Preview that with ?dim=1 (or ?dim=0)
(function () {
  // How a visit starts. Clicking the rug changes the look either way.
  //   "isfahan"  every visit opens in the Isfahan look
  //   "rotate"   each visit opens in a different look from the visitor's last one
  var START = "isfahan";

  var looks = ["isfahan", "nain", "crimson", "star"];
  var wool = { isfahan: "#F4ECDF", nain: "#F3F1EA", crimson: "#F6EEE2", star: "#F7F2E5" };
  var woolDim = { isfahan: "#181B2C", nain: "#122023", crimson: "#1F1416", star: "#151C2B" };
  var root = document.documentElement;

  function paintBar() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", (root.hasAttribute("data-dim") ? woolDim : wool)[root.getAttribute("data-theme") || "isfahan"]);
  }
  function setDim(on) {
    if (on) root.setAttribute("data-dim", ""); else root.removeAttribute("data-dim");
    if (dimmer) dimmer.setAttribute("aria-pressed", String(on));
    paintBar();
  }
  function savedDim() { try { return localStorage.getItem("dim") === "1"; } catch (e) { return false; } }
  var dimmer = null;

  function apply(look) {
    if (look === "isfahan") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", look);
    paintBar();
    try { sessionStorage.setItem("look", look); } catch (e) {}
  }

  var pick = new URLSearchParams(location.search).get("theme");
  if (looks.indexOf(pick) < 0) { try { pick = sessionStorage.getItem("look"); } catch (e) {} }
  if (looks.indexOf(pick) < 0 && START === "rotate") {
    var last = null;
    try { last = localStorage.getItem("look"); } catch (e) {}
    var choices = looks.filter(function (l) { return l !== last; });
    pick = choices[Math.floor(Math.random() * choices.length)];
    try { localStorage.setItem("look", pick); } catch (e) {}
  }
  if (looks.indexOf(pick) < 0) pick = "isfahan";
  apply(pick);

  var askDim = new URLSearchParams(location.search).get("dim");
  setDim(askDim ? askDim === "1" : savedDim());
  // Coming back with the Back button can show a saved copy of the page: bring it up to date
  window.addEventListener("pageshow", function (e) { if (e.persisted) setDim(savedDim()); });

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    if (!header) return;
    dimmer = document.createElement("button");
    dimmer.type = "button";
    dimmer.className = "dimmer";
    dimmer.title = "Dim the site";
    dimmer.setAttribute("aria-label", "Dim the site");
    dimmer.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor"/></svg>';
    dimmer.addEventListener("click", function () {
      var on = !root.hasAttribute("data-dim");
      try { localStorage.setItem("dim", on ? "1" : "0"); } catch (e) {}
      var swap = function () { setDim(on); };
      if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(swap); else swap();
    });
    var list = header.querySelector("nav ul");
    if (list) { var li = document.createElement("li"); li.appendChild(dimmer); list.appendChild(li); } else header.appendChild(dimmer);
    setDim(root.hasAttribute("data-dim"));
  });

  window.siteLook = {
    current: function () { return root.getAttribute("data-theme") || "isfahan"; },
    // Moves to the next look. change(look) reweaves the rug that was clicked, and the
    // new colours spread outward from it. Older browsers fade the colours instead.
    next: function (rug, change) {
      var look = looks[(looks.indexOf(this.current()) + 1) % looks.length];
      var swap = function () { apply(look); change(look); };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { swap(); return; }
      if (!document.startViewTransition) {
        root.classList.add("look-shift");
        clearTimeout(this.t);
        this.t = setTimeout(function () { root.classList.remove("look-shift"); }, 900);
        swap();
        return;
      }
      var r = rug.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.classList.add("look-spread");
      var vt = document.startViewTransition(swap);
      vt.ready.then(function () {
        root.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + far + "px at " + x + "px " + y + "px)"] },
          { duration: 900, easing: "cubic-bezier(.45, 0, .25, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(function () {});
      vt.finished.finally(function () { root.classList.remove("look-spread"); });
    },
  };

  // Start writing the Persian name once its font is here (or after a moment regardless)
  var pen = function () { root.classList.add("pen-ready"); };
  setTimeout(pen, 1500);
  document.addEventListener("DOMContentLoaded", function () {
    if (document.fonts && document.fonts.load) document.fonts.load('40px "Noto Nastaliq Urdu"', "امیر روضاتی").then(pen, pen); else pen();
  });
})();
