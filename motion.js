// Small interactions: header on scroll, the nav hairline, the phone tilt
// and copy-the-email. Everything here is optional:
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
      // Sections without their own nav link (How I build, About) keep the last link lit
      var hasLink = links.some(function (a) { return a.getAttribute("href") === "#" + active; });
      if (active && !hasLink) return;
      if (active !== (current && current.getAttribute("href").slice(1))) setCurrent(active);
    }, { rootMargin: "-40% 0px -59% 0px" });
    sections.forEach(function (s) { io.observe(s); });
    window.addEventListener("resize", function () { place(current); });
  }

  // ── Phone: leans slightly toward the pointer ───────────────
  // Only while the pointer is on the phone itself. Mouse and trackpad
  // only; off for touch and for reduced motion.
  document.querySelectorAll(".app .phone-stage, .app-hero .phone-stage").forEach(function (card) {
    var phone = card.querySelector(".phone:not(.placeholder)");
    if (!phone) return;
    var frame = 0, px = 0, py = 0;
    var MAX = 2; // degrees

    function render() {
      frame = 0;
      var r = phone.getBoundingClientRect();
      // -1…1 from the phone's centre, eased so the edges don't snap
      var nx = Math.max(-1, Math.min(1, (px - (r.left + r.width / 2)) / (r.width * 1.6)));
      var ny = Math.max(-1, Math.min(1, (py - (r.top + r.height / 2)) / (r.height * 0.9)));
      phone.style.setProperty("--ry", (nx * MAX).toFixed(2) + "deg");
      phone.style.setProperty("--rx", (-ny * MAX * 0.7).toFixed(2) + "deg");
      phone.style.setProperty("--ry-n", nx.toFixed(3));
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

  // ── Phone tour: hover (or tap) and the phone clicks through the app ─
  // The screens and taps come from each app's "tour" in content.js.
  // It loops until the pointer leaves, a second tap, or the phone scrolls away.
  var apps = (window.SITE && window.SITE.apps) || [];
  document.querySelectorAll(".phone[data-app]").forEach(function (phone) {
    var app = apps.filter(function (a) { return a.slug === phone.getAttribute("data-app"); })[0];
    if (!app || !app.tour || !("IntersectionObserver" in window)) return;
    var root = phone.querySelector("img").src.replace(/images\/[^/]*$/, "");
    var steps = null, dot = null, run = 0;   // run changes whenever the tour starts or stops
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var image = function (src, cls) {
      var i = new Image(); i.src = root + src; i.alt = ""; i.className = cls; return i;
    };

    // Waits for an image, asking again if it failed to load (a dropped connection on a phone,
    // say). False if it's still missing after three tries. decode() only smooths the first
    // paint and can reject for an image that is fine, so its result is ignored.
    async function ready(img) {
      for (var tries = 0; tries < 3; tries++) {
        if (!img.complete) await new Promise(function (r) { img.onload = img.onerror = r; });
        if (img.naturalWidth) { await img.decode().catch(function () {}); return true; }
        await wait(300 * (tries + 1));
        img.src = img.src.replace(/\?.*$/, "") + "?retry=" + (tries + 1);
      }
      return false;
    }

    // Screens load only once the phone is nearly in view
    function build() {
      var layer = document.createElement("div");
      layer.className = "phone-tour"; layer.setAttribute("aria-hidden", "true");
      steps = app.tour.map(function (t) {
        if (!t.show) return { t: t };
        var el = document.createElement("div"), page = image(t.show, "tour-page");
        el.className = "tour-step" + (t.scroll ? " scrolls" : "");
        el.appendChild(page);
        if (t.bar) el.appendChild(image(t.bar, "tour-bar"));
        layer.appendChild(el);
        return { t: t, el: el, page: page, bar: el.querySelector(".tour-bar") };
      });
      dot = document.createElement("span"); dot.className = "tour-tap";
      layer.appendChild(dot);
      phone.appendChild(layer);
    }
    function clear() {
      steps.forEach(function (s) { if (s.el) s.el.classList.remove("is-on", "is-scrolled"); });
      dot.classList.remove("is-tapping");
    }
    async function play() {
      if (!steps || reduce.matches) return;
      var me = ++run, live = function () { return me === run; };
      await wait(350);                        // a pointer just passing by doesn't start it
      while (live()) {
        for (var i = 0; i < steps.length; i++) {
          var s = steps[i];
          if (s.page && !((await ready(s.page)) && (!s.bar || await ready(s.bar)))) { if (live()) stop(); return; }
          if (!live()) return;
          if (s.t.tap) {
            dot.style.left = s.t.tap[0] + "%"; dot.style.top = s.t.tap[1] + "%";
            dot.classList.remove("is-tapping"); void dot.offsetWidth; dot.classList.add("is-tapping");
            await wait(420);
            if (!live()) return;
          }
          if (!s.el) { clear(); await wait(1600); continue; }   // back to the first screen
          s.el.classList.add("is-on");
          if (s.t.scroll) {
            await wait(700); if (!live()) return;
            s.el.classList.add("is-scrolled"); await wait(2500);
          }
          await wait(s.t.hold || 1500);
          if (!live()) return;
        }
      }
    }
    function stop() { run++; if (steps) clear(); }

    var on = false, touch = false;
    phone.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") play(); });
    phone.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") stop(); });
    phone.addEventListener("pointerdown", function (e) { touch = e.pointerType !== "mouse"; });
    phone.addEventListener("click", function () { if (!touch) return; on = !on; if (on) play(); else stop(); });
    new IntersectionObserver(function (es) {
      var near = es[es.length - 1].isIntersecting;
      if (near && !steps) build();
      if (!near && steps) { on = false; stop(); }
    }, { rootMargin: "200px" }).observe(phone);
  });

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
    var timer = 0;
    var selectEmail = function () {
      var range = document.createRange();
      range.selectNodeContents(email);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    };
    var doneLabel = btn.querySelector(".done");
    var done = function (copied) {
      doneLabel.textContent = copied === false ? "Selected" : "Copied";
      btn.classList.add("is-done");
      status.textContent = copied === false ? "Address selected. Press Command C or Control C to copy." : "Email address copied";
      clearTimeout(timer);
      timer = setTimeout(function () { btn.classList.remove("is-done"); status.textContent = ""; }, copied === false ? 4000 : 2200);
    };
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(email.textContent.trim()).then(done, function () {
        // Clipboard blocked: try the older route, else leave the address selected to copy by hand
        selectEmail();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        if (ok) { window.getSelection().removeAllRanges(); done(); } else { done(false); }
      });
    });
    row.appendChild(btn);
    row.appendChild(status);
  }
})();

// QuietSync's browser window: hover (or tap on a phone) to bring the show and its sound back.
(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".browser"), function (b) {
    b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") b.classList.add("is-show"); });
    b.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") b.classList.remove("is-show"); });
    b.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") b.classList.toggle("is-show"); });
  });
})();
