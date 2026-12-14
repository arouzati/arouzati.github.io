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
  function fact(term, text) { return text ? "<div><dt>" + term + "</dt><dd>" + esc(text) + "</dd></div>" : ""; }

  // Apps
  var appList = document.getElementById("app-list");
  appList.innerHTML = (site.apps || []).map(function (a) {
    var shot = a.screenshot
      ? '<div class="phone"><img src="' + esc(a.screenshot) + '" alt="' + esc(a.screenshotAlt) + '" loading="lazy" width="320" height="640"></div>'
      : '<div class="phone placeholder" role="img" aria-label="Screenshot not available yet"><div><strong>Screenshot coming</strong>when it\'s ready to show</div></div>';
    var links = (a.links || []).map(function (l) {
      return '<a class="btn btn-small ' + (l.primary ? "btn-primary" : "btn-ghost") + '" ' + linkAttrs(l.url) + ">" + esc(l.label) + (isExternal(l.url) ? " ↗" : "") + "</a>";
    }).join("");
    return '<article class="app">' + shot +
      "<div>" +
        '<div class="app-head"><h3>' + esc(a.name) + "</h3>" + badge(a.status) + "</div>" +
        (a.subtitle ? '<p class="subtitle">' + esc(a.subtitle) + "</p>" : "") +
        '<p class="what">' + esc(a.what) + "</p>" +
        '<dl class="facts">' + fact("For", a.forWho) + fact("Privacy", a.note) + fact("Next", a.next) + "</dl>" +
        '<div class="actions">' + links + "</div>" +
      "</div></article>";
  }).join("");

  // Projects
  var projectList = document.getElementById("project-list");
  var projects = site.projects || [];
  if (!projects.length) document.getElementById("projects").hidden = true;
  projectList.innerHTML = projects.map(function (p) {
    var tech = (p.tech || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    return '<article class="project">' +
      '<div class="app-head"><h3>' + esc(p.name) + "</h3>" + badge(p.status) + "</div>" +
      '<p class="what">' + esc(p.what) + "</p>" +
      '<dl class="facts">' + fact("For", p.forWho) + fact("Status", p.statusNote) + fact("Next", p.next) + "</dl>" +
      (tech ? '<ul class="tech" aria-label="Built with">' + tech + "</ul>" : "") +
      '<a class="more" ' + linkAttrs(p.url) + ">View on GitHub ↗</a>" +
      "</article>";
  }).join("");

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
      '<span class="label">' + esc(s.label) + ' ↗</span><span class="handle">' + esc(s.handle) + "</span></a></li>";
  }).join("");

  document.getElementById("year").textContent = new Date().getFullYear();
})();
