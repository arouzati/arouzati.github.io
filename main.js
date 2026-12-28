// Builds the app cards, project cards, Now list and links from content.js.
// You shouldn't need to edit this file to update content.
(function () {
  var site = window.SITE;
  if (!site) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z]+/g, "-"); }
  function badge(status) { return '<span class="badge badge-' + slug(status) + '">' + esc(status) + "</span>"; }
  function isExternal(url) { return /^https?:/.test(url); }
  function linkAttrs(url) { return 'href="' + esc(url) + '"' + (isExternal(url) ? ' target="_blank" rel="noopener"' : ""); }
  // The ↗ glyph, wrapped so it can slide out and back in on hover (motion in styles.css)
  var ARROW = '<span class="arr" aria-hidden="true"><span>↗</span></span><span class="visually-hidden"> (opens in a new tab)</span>';
  // Apps with a slug get their own page at /apps/<slug>/
  function pageUrl(a) { return "/apps/" + encodeURIComponent(a.slug) + "/"; }
  function title(a) { return a.slug ? '<a href="' + pageUrl(a) + '">' + esc(a.name) + "</a>" : esc(a.name); }
  function nameFa(a) { return a.nameFa ? '<span class="fa" lang="fa" aria-hidden="true">' + esc(a.nameFa) + "</span>" : ""; }
  function pageLink(a) { return a.slug ? '<p class="page-link"><a class="ink" href="' + pageUrl(a) + '">More about ' + esc(a.name) + "</a></p>" : ""; }
  function fact(term, text) { return text ? "<div><dt>" + term + "</dt><dd>" + esc(text) + "</dd></div>" : ""; }

  // Apps
  var appList = document.getElementById("app-list");
  appList.innerHTML = (site.apps || []).map(function (a, i) {
    // The first screenshot is the largest thing on the first screen: fetch it first, lazy-load the rest
    var load = i === 0 ? 'fetchpriority="high"' : 'loading="lazy"';
    var shot = a.screenshot
      ? '<div class="phone-stage"><div class="phone" data-app="' + esc(a.slug) + '"><img src="' + esc(a.screenshot) + '" alt="' + esc(a.screenshotAlt) + '" ' + load + ' width="320" height="640"></div></div>'
      : '<div class="phone placeholder" role="img" aria-label="Screenshot not available yet"><div><strong>Screenshot coming</strong>when it\'s ready to show</div></div>';
    var links = (a.links || []).map(function (l) {
      return '<a class="btn btn-small ' + (l.primary ? "btn-primary" : "btn-ghost") + '" ' + linkAttrs(l.url) + ">" + esc(l.label) + (isExternal(l.url) ? ARROW : "") + "</a>";
    }).join("");
    return '<article class="app">' + shot +
      "<div>" +
        '<div class="app-head"><h3>' + title(a) + "</h3>" + nameFa(a) + badge(a.status) + "</div>" +
        (a.subtitle ? '<p class="subtitle">' + esc(a.subtitle) + "</p>" : "") +
        '<p class="what">' + esc(a.what) + "</p>" +
        '<dl class="facts">' + fact("For", a.forWho) + fact("Privacy", a.note) + fact("Next", a.next) + "</dl>" +
        '<div class="actions">' + links + "</div>" + pageLink(a) +
      "</div></article>";
  }).join("");

  // A card drawn from live totals. Stays hidden until they load and pass liveStatsFrom.
  function statsCard(p) {
    return p.liveStats
      ? '<div class="stats" role="group" aria-label="' + esc(p.name) + ' so far" data-src="' + esc(p.liveStats) + '" data-from="' + (Number(p.liveStatsFrom) || 1) + '" hidden></div>'
      : "";
  }

  // Chrome extensions. The little browser window: an ad plays muted; hover or tap and the show is back with sound.
  var BROWSER =
    '<div class="browser" role="img" aria-label="A browser window. During an ad, QuietSync shows a red AD badge and the sound is off. When the show returns, the sound comes back.">' +
      '<div class="browser-bar"><i></i><i></i><i></i><span class="browser-url"></span>' +
        '<span class="ext"><svg viewBox="0 0 128 128" width="24" height="24"><rect x="4" y="4" width="120" height="120" rx="28" fill="#16305a"/><path d="M20 50H38L60 30V98L38 78H20Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><g fill="none" stroke="#e94560" stroke-width="8" stroke-linecap="round"><path d="M77.6 59.3A18 18 0 0 1 110.6 55"/><path d="M112.4 68.7A18 18 0 0 1 79.4 73"/></g><path d="M114.9 64 118.9 48.9 100.7 57.4ZM75.1 64 71.1 79.1 89.3 70.6Z" fill="#e94560"/></svg><b>AD</b></span></div>' +
      '<div class="screen">' +
        '<svg class="show" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="var(--indigo)"/><circle cx="232" cy="62" r="24" fill="var(--saffron)"/><path d="M0 128 70 74 128 118 190 82 320 146V180H0Z" fill="var(--rose)"/><path d="M0 154 92 116 176 152 250 126 320 156V180H0Z" fill="var(--madder)"/></svg>' +
        '<div class="ad"><strong>Ad</strong><span>1 of 3</span></div>' +
        '<div class="sound"><span class="bars"><i></i><i></i><i></i><i></i><i></i></span><span class="off">Sound off</span><span class="on">Sound on</span></div>' +
      "</div></div>";
  var extensions = site.extensions || [];
  if (!extensions.length) document.getElementById("extensions").hidden = true;
  document.getElementById("extension-list").innerHTML = extensions.map(function (p) {
    return '<article class="app extension">' + BROWSER + "<div>" +
      '<div class="app-head"><h3>' + title(p) + "</h3>" + badge(p.status) + "</div>" +
      '<p class="what">' + esc(p.what) + "</p>" +
      '<dl class="facts">' + fact("For", p.forWho) + fact("Status", p.statusNote) + fact("Next", p.next) + "</dl>" + statsCard(p) +
      '<div class="actions"><a class="btn btn-small btn-primary" ' + linkAttrs(p.url) + ">" + esc(p.linkLabel) + ARROW + "</a></div>" + pageLink(p) +
    "</div></article>";
  }).join("");

  // Projects
  var projectList = document.getElementById("project-list");
  var projects = site.projects || [];
  if (!projects.length) document.getElementById("projects").hidden = true;
  projectList.innerHTML = projects.map(function (p) {
    var tech = (p.tech || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    // If the image file is missing, the figure removes itself instead of showing a broken image
    var shot = p.image
      ? '<figure class="project-shot"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" loading="lazy" width="1080" height="1080" onerror="this.parentNode.remove()"></figure>'
      : "";
    return '<article class="project">' + shot +
      '<div class="app-head"><h3>' + title(p) + "</h3>" + badge(p.status) + "</div>" +
      '<p class="what">' + esc(p.what) + "</p>" +
      '<dl class="facts">' + fact("For", p.forWho) + fact("Status", p.statusNote) + fact("Next", p.next) + "</dl>" +
      (tech ? '<ul class="tech" aria-label="Built with">' + tech + "</ul>" : "") +
      '<div class="more-row"><a class="more ink" ' + linkAttrs(p.url) + ">" + esc(p.linkLabel || "View on GitHub") + ARROW + "</a>" +
        (p.slug ? '<a class="more ink" href="' + pageUrl(p) + '">More about ' + esc(p.name) + "</a>" : "") + "</div>" +
      "</article>";
  }).join("");

  // Live totals (e.g. QuietSync's relay), drawn as a card once there are enough to show.
  function count(x) { return (Number(x) || 0).toLocaleString("en-US"); }
  function quietTime(seconds) {
    var m = Math.round((Number(seconds) || 0) / 60), h = Math.floor(m / 60);
    if (!h) return m + " min";
    return count(h) + " hr" + (m % 60 ? " " + (m % 60) + " min" : "");
  }
  // On this computer only, ?stats=sample shows the card with made-up numbers, labelled as a sample.
  var sample = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]stats=sample\b/.test(location.search)
    ? { people: 9, breaks: 68, seconds: 6120, services: { Netflix: 31, Hulu: 22, "Prime Video": 9, "HBO Max": 6 } }
    : null;
  Array.prototype.forEach.call(document.querySelectorAll(".stats[data-src]"), function (card) {
    var totals = sample
      ? Promise.resolve({ allTime: sample })
      : fetch(card.getAttribute("data-src")).then(function (r) { return r.json(); });
    totals.then(function (d) {
      var t = d && d.allTime;
      if (!t || !(t.breaks >= Number(card.getAttribute("data-from")))) return;
      var services = Object.keys(t.services || {})
        .map(function (k) { return [k, Number(t.services[k]) || 0]; })
        .filter(function (x) { return x[1] > 0; })
        .sort(function (x, y) { return y[1] - x[1]; });
      var most = services.length ? services[0][1] : 1;
      card.innerHTML =
        '<p class="stats-main"><strong>' + count(t.breaks) + "</strong> ad breaks muted</p>" +
        '<p class="stats-quiet">' + quietTime(t.seconds) + " of quiet</p>" +
        '<ul class="stats-services">' + services.map(function (x) {
          return "<li><span>" + esc(x[0]) + '</span><i aria-hidden="true"><b style="width:' + (x[1] / most * 100).toFixed(1) + '%"></b></i><span class="n">' + count(x[1]) + "</span></li>";
        }).join("") + "</ul>" +
        '<p class="stats-foot">' + (sample ? "Sample numbers, for preview only" : "From people who share their counts") + "</p>";
      card.hidden = false;
    }).catch(function () {});
  });

  // Now
  var now = site.now || {};
  document.getElementById("now-list").innerHTML = (now.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
  document.getElementById("now-updated").textContent = now.updated ? "Last updated " + now.updated + "." : "";

  // Contact
  if (site.email) {
    var e = document.getElementById("email-link");
    e.href = "mailto:" + site.email;
    e.textContent = site.email;
  }
  document.getElementById("social-list").innerHTML = (site.socials || []).map(function (s) {
    return "<li><a " + linkAttrs(s.url) + ' aria-label="' + esc(s.label) + ", " + esc(s.handle) + ' (opens in a new tab)">' +
      '<span class="label">' + esc(s.label) + ARROW + '</span><span class="handle">' + esc(s.handle) + "</span></a></li>";
  }).join("");

  document.getElementById("year").textContent = new Date().getFullYear();
})();
