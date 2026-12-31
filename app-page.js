// Builds an app's own page (/apps/<slug>/) from content.js.
// The page says which app it is with <main data-app="zoor">.
// You shouldn't need to edit this file: change the app in content.js.
(function () {
  var site = window.SITE;
  var main = document.querySelector("[data-app]");
  if (!site || !main) return;
  var slug = main.getAttribute("data-app");
  var all = (site.apps || []).concat(site.extensions || [], site.projects || []);
  var app = all.filter(function (a) { return a.slug === slug; })[0];
  if (!app) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function slugify(s) { return String(s).toLowerCase().replace(/[^a-z]+/g, "-"); }
  function isExternal(url) { return /^https?:/.test(url); }
  function linkAttrs(url) { return 'href="' + esc(url) + '"' + (isExternal(url) ? ' target="_blank" rel="noopener"' : ""); }
  var ARROW = '<span class="arr" aria-hidden="true"><span>↗</span></span>';
  var NEWTAB = '<span class="visually-hidden"> (opens in a new tab)</span>';
  function btn(l) {
    return '<a class="btn ' + (l.primary ? "btn-primary" : "btn-ghost") + '" ' + linkAttrs(l.url) + ">" + esc(l.label) +
      (isExternal(l.url) ? ARROW + NEWTAB : "") + "</a>";
  }
  function fmtDate(iso) {
    var d = new Date(iso + "T12:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  }

  // Projects keep their one link in url/linkLabel; apps have a links list
  var links = app.links || (app.url ? [{ label: app.linkLabel || "View on GitHub", url: app.url, primary: true }] : []);

  var picture = app.screenshot
    ? '<div class="phone-stage"><div class="phone" data-app="' + esc(slug) + '"><img src="/' + esc(app.screenshot) + '" alt="' + esc(app.screenshotAlt) + '" fetchpriority="high" width="320" height="640"></div></div>'
    : app.icon
    ? '<img class="app-icon" data-app="' + esc(slug) + '" src="/' + esc(app.icon) + '" alt="' + esc(app.iconAlt) + '" width="320" height="320">'
    : '<div class="rug-wrap"><button class="rug" type="button" data-rug data-seed="' + esc(slug) + '" aria-label="A small rug woven for ' + esc(app.name) + '. Click to weave a new one."><canvas aria-hidden="true"></canvas></button></div>';

  var html =
    '<p class="crumbs"><a href="/#apps">← All apps</a></p>' +
    '<div class="app-hero"><div>' +
      (app.nameFa ? '<p class="fa" lang="fa">' + esc(app.nameFa) + "</p>" : "") +
      "<h1>" + esc(app.name) + "</h1>" +
      (app.meaning ? '<p class="meaning">' + esc(app.meaning) + "</p>" : "") +
      (app.subtitle ? '<p class="subtitle">' + esc(app.subtitle) + "</p>" : "") +
      '<span class="badge badge-' + slugify(app.status) + '">' + esc(app.status) + "</span>" +
      '<p class="what">' + esc(app.what) + "</p>" +
      '<dl class="facts">' +
        (app.forWho ? "<div><dt>For</dt><dd>" + esc(app.forWho) + "</dd></div>" : "") +
        (app.note ? "<div><dt>Privacy</dt><dd>" + esc(app.note) + "</dd></div>" : "") +
        (app.statusNote ? "<div><dt>Status</dt><dd>" + esc(app.statusNote) + "</dd></div>" : "") +
      "</dl>" +
      '<div class="actions">' + links.map(btn).join("") + "</div>" +
    "</div>" + picture + "</div>";

  if (app.features && app.features.length) {
    html += '<section aria-labelledby="what-title"><h2 id="what-title">What it does</h2><ul class="features">' +
      app.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></section>";
  }
  if (app.timeline && app.timeline.length) {
    html += '<section aria-labelledby="grew-title"><h2 id="grew-title">How it grew</h2><ol class="timeline">' +
      app.timeline.map(function (t) {
        return '<li><time datetime="' + esc(t.date) + '">' + esc(fmtDate(t.date)) + "</time><p>" + esc(t.text) + "</p></li>";
      }).join("") + "</ol></section>";
  }
  if (app.nextLong || app.next) {
    html += '<section aria-labelledby="next-title"><div class="next-box"><h2 id="next-title">What\'s next</h2><p>' +
      esc(app.nextLong || app.next) + '</p><div class="actions">' + links.slice(0, 1).map(btn).join("") +
      '<a class="btn btn-ghost" href="mailto:' + esc(site.email) + "?subject=" + encodeURIComponent(app.name) + '">Email me about ' + esc(app.name) + "</a></div></div></section>";
  }
  var others = all.filter(function (a) { return a.slug && a.slug !== slug; });
  if (others.length) {
    html += '<section aria-labelledby="other-title"><h2 id="other-title">Other things I\'m building</h2><ul class="other-apps">' +
      others.map(function (a) {
        return '<li><a class="btn btn-ghost" href="/apps/' + encodeURIComponent(a.slug) + '/">' + esc(a.name) +
          (a.nameFa ? ' <span class="fa" lang="fa" aria-hidden="true">' + esc(a.nameFa) + "</span>" : "") + "</a></li>";
      }).join("") + "</ul></section>";
  }

  main.innerHTML = html;
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
