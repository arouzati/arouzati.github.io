// Picks one of four rug looks for each visit (the palettes live in themes.css).
// The look holds for the whole visit and doesn't repeat the last visit's.
// Preview one with ?theme=isfahan | nain | crimson | star
(function () {
  var looks = ["isfahan", "nain", "crimson", "star"];
  var wool = { isfahan: "#F4ECDF", nain: "#F3F1EA", crimson: "#F6EEE2", star: "#F7F2E5" };
  var pick = new URLSearchParams(location.search).get("theme");
  try {
    if (looks.indexOf(pick) < 0) pick = sessionStorage.getItem("look");
    if (looks.indexOf(pick) < 0) {
      var last = localStorage.getItem("look");
      var choices = looks.filter(function (l) { return l !== last; });
      pick = choices[Math.floor(Math.random() * choices.length)];
      localStorage.setItem("look", pick);
    }
    sessionStorage.setItem("look", pick);
  } catch (e) {
    if (looks.indexOf(pick) < 0) pick = looks[Math.floor(Math.random() * looks.length)];
  }
  if (pick !== "isfahan") document.documentElement.setAttribute("data-theme", pick);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", wool[pick]);
})();
