// The site has four looks, one per rug (palettes in themes.css). It opens in the
// Isfahan look; clicking the hero rug moves to the next one (see rug.js), and the
// choice holds while the visitor moves between pages.
// Preview one with ?theme=isfahan | nain | crimson | star
(function () {
  // How a visit starts. Clicking the rug changes the look either way.
  //   "isfahan"  every visit opens in the Isfahan look
  //   "rotate"   each visit opens in a different look from the visitor's last one
  var START = "isfahan";

  var looks = ["isfahan", "nain", "crimson", "star"];
  var wool = { isfahan: "#F4ECDF", nain: "#F3F1EA", crimson: "#F6EEE2", star: "#F7F2E5" };
  var root = document.documentElement;

  function apply(look) {
    if (look === "isfahan") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", look);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", wool[look]);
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
