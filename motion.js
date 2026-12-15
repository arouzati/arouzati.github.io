// Small interactions: header on scroll, the nav hairline, the phone tilt,
// the "Four rules" reveal and copy-the-email. Everything here is optional:
// the site works the same without it. You shouldn't need to edit this file.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  // ── Header: frosted paper once the page has moved ──────────────
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ── Nav: one hairline that glides to the section you're reading ─
  var nav = document.querySelector(".site-header nav");
  if (nav && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var ink = document.createElement("span");
    ink.className = "nav-ink no-glide";
    ink.setAttribute("aria-hidden", "true");
    nav.appendChild(ink);

    var current = null;
    var place = function (link) {
      if (!link || !link.offsetWidth) { ink.classList.remove("is-on"); return; }
      var n = nav.getBoundingClientRect(), r = link.getBoundingClientRect();
      ink.style.setProperty("--x", (r.left - n.left) + "px");
      ink.style.setProperty("--w", r.width);
      ink.classList.add("is-on");
    };
    var setCurrent = function (id) {
      var link = null;
      links.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        if (on) { link = a; a.setAttribute("aria-current", "true"); } else { a.removeAttribute("aria-current"); }
      });
      current = link;
      place(link);
      // Appear in place the first time, glide after that
      if (link) requestAnimationFrame(function () { ink.classList.remove("no-glide"); });
    };

    // A section counts as "being read" when it crosses a line ~40% down the screen.
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      var active = null;
      sections.forEach(function (s) { if (visible[s.id]) active = s.id; });
      // Sections without their own nav link (How I build, About) hide the hairline
      if (active !== (current && current.getAttribute("href").slice(1))) setCurrent(active);
    }, { rootMargin: "-40% 0px -59% 0px" });
    sections.forEach(function (s) { io.observe(s); });
    window.addEventListener("resize", function () { place(current); });
  }

  // ── Phone: leans toward the pointer, glare follows ─────────────
  // Mouse and trackpad only; off for touch and for reduced motion.
  document.querySelectorAll(".app").forEach(function (card) {
    var phone = card.querySelector(".phone:not(.placeholder)");
    if (!phone) return;
    var frame = 0, px = 0, py = 0;
    var MAX = 5; // degrees

    function render() {
      frame = 0;
      var r = phone.getBoundingClientRect();
      // -1…1 from the phone's centre, eased so the edges don't snap
      var nx = Math.max(-1, Math.min(1, (px - (r.left + r.width / 2)) / (r.width * 1.6)));
      var ny = Math.max(-1, Math.min(1, (py - (r.top + r.height / 2)) / (r.height * 0.9)));
      phone.style.setProperty("--ry", (nx * MAX).toFixed(2) + "deg");
      phone.style.setProperty("--rx", (-ny * MAX * 0.7).toFixed(2) + "deg");
      phone.style.setProperty("--ry-n", nx.toFixed(3));
      phone.style.setProperty("--gx", (50 + nx * 60).toFixed(1) + "%");
      phone.style.setProperty("--gy", (20 + ny * 40).toFixed(1) + "%");
    }
    card.addEventListener("pointermove", function (e) {
      if (!finePointer.matches || reduce.matches || e.pointerType !== "mouse") return;
      px = e.clientX; py = e.clientY;
      phone.classList.add("is-tilting");
      if (!frame) frame = requestAnimationFrame(render);
    });
    card.addEventListener("pointerleave", function () {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      phone.classList.remove("is-tilting");
      ["--rx", "--ry", "--ry-n"].forEach(function (p) { phone.style.removeProperty(p); });
    });
  });

  // ── Four rules: each rule is drawn in turn when the list arrives ─
  var rules = document.querySelector(".principles");
  if (rules) {
    if (!("IntersectionObserver" in window)) { rules.classList.add("is-in"); }
    else {
      var ro = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { rules.classList.add("is-in"); ro.disconnect(); }
      }, { rootMargin: "0px 0px -15% 0px" });
      ro.observe(rules);
    }
  }

  // ── Email: a quiet "Copy" beside the address ───────────────────
  var row = document.getElementById("email-row");
  var email = document.getElementById("email-link");
  if (row && email && navigator.clipboard) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.innerHTML = '<span class="idle">Copy</span><span class="done" aria-hidden="true">Copied</span>';
    btn.setAttribute("aria-label", "Copy email address");
    var status = document.createElement("span");
    status.setAttribute("role", "status");
    status.className = "visually-hidden";
    status.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
    var timer = 0;
    var selectEmail = function () {
      var range = document.createRange();
      range.selectNodeContents(email);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    };
    var done = function () {
      btn.classList.add("is-done");
      status.textContent = "Email address copied";
      clearTimeout(timer);
      timer = setTimeout(function () { btn.classList.remove("is-done"); status.textContent = ""; }, 2200);
    };
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(email.textContent.trim()).then(done, function () {
        // Clipboard blocked: try the older route, else leave the address selected to copy by hand
        selectEmail();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        if (ok) { window.getSelection().removeAllRanges(); done(); }
      });
    });
    row.appendChild(btn);
    row.appendChild(status);
  }
})();
