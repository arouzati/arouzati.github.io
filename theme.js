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
    next: function () {
      var look = looks[(looks.indexOf(this.current()) + 1) % looks.length];
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!calm) {                       // let the colours fade across instead of jumping
        root.classList.add("look-shift");
        clearTimeout(this.t);
        this.t = setTimeout(function () { root.classList.remove("look-shift"); }, 900);
      }
      apply(look);
      return look;
    },
  };
})();
