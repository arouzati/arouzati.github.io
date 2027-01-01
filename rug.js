// The little rugs, drawn knot by knot and woven from the bottom row up,
// the way a loom works. Brush one with the pointer to lift the pile;
// click (or press Enter) to weave another. You shouldn't need to edit this file.
//
// Kinds, picked with the data-rug attribute:
//   data-rug             follows the page's look (theme.js); clicking it moves the
//                        whole site to the next look
//   data-rug="isfahan"   an Isfahan carpet: fine weave, ivory field of scrolling
//                        vines, round lobed medallion, corner quarter-medallions,
//                        navy border of palmettes
//   data-rug="nain" | "crimson" | "star"
//                        star medallion on a lobed field, wide bright border, in
//                        teal and ivory, red and royal blue, or ivory and sky blue
//   data-rug="tribal"    a village rug: coarse knots, a diamond medallion,
//                        a red or indigo field, a running-diamond border
// data-seed="anything" always weaves the same rug for that word.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // ── Isfahan ─────────────────────────────────────────────────────
  var ISFAHAN = {
    cols: 69, rows: 103, line: 0.12, brushR: 4.5, dur: 1700,
    design: function (seed) {
      var COLS = 69, ROWS = 103, CX = 34, CY = 51, FIELD = 13;
      var HW = CX - FIELD + 0.5, HH = CY - FIELD + 0.5;
      var DYES = {
        ivory: [238, 228, 207], navy: [30, 41, 84], rose: [163, 46, 54], sky: [122, 155, 184],
        salmon: [204, 124, 106], sand: [203, 178, 140], green: [92, 120, 88], dark: [44, 30, 27],
      };
      var r = rng(seed);
      var roseField = r() < 0.3;                         // most Isfahans have ivory fields; some are red
      var F = roseField
        ? { ground: "rose", stem: "ivory", stem2: "sand", flower: "navy", petal: "ivory", palm: "sky", core: "salmon" }
        : { ground: "ivory", stem: "navy", stem2: "sky", flower: "rose", petal: "salmon", palm: "sky", core: "navy" };
      var lobes = [8, 12, 16][Math.floor(r() * 3)];
      var AX = 12 + Math.floor(r() * 3), AY = 16 + Math.floor(r() * 4);   // medallion radii
      var P = [8, 9, 10][Math.floor(r() * 3)];          // vine repeat in the field
      var A = 1.3 + r() * 0.9;                           // how much the vines curl
      var B = [10, 12][Math.floor(r() * 2)];             // border palmette repeat
      var borderPalm = r() < 0.5 ? "rose" : "salmon";
      var LA = 10 + Math.floor(r() * 3), LB = 13 + Math.floor(r() * 4);   // corner medallions

      return grid(COLS, ROWS, function (x, y) { return DYES[knot(x, y)]; });

      function knot(x, y) {
        var edge = Math.min(x, y, COLS - 1 - x, ROWS - 1 - y);
        var horiz = Math.min(y, ROWS - 1 - y) <= Math.min(x, COLS - 1 - x);
        var t = horiz ? Math.abs(x - CX) : Math.abs(y - CY);   // along the band, mirrored from its middle
        if (edge === 0 || edge === 2 || edge === 10 || edge === 12) return "dark";
        if (edge === 1) return t % 4 < 1 ? "ivory" : "rose";                 // outer guard
        if (edge === 11) return t % 3 < 1 ? "rose" : "sky";                  // inner guard
        if (edge >= 3 && edge <= 9) return border(edge - 6, t);              // main border, 7 knots deep
        return field(x - CX, y - CY);
      }

      // Main border: navy ground, palmettes pointing into the field, rosettes between, a vine linking them
      function border(c, t) {
        var a = ((t % B) + B) % B - B / 2;
        var phi = Math.atan2(c, a);
        var dp = Math.hypot(a / 3.1, (c - 0.4) / 2.7);
        if (dp < 1 + 0.16 * Math.cos(phi * 5)) return dp < 0.42 ? "ivory" : dp < 0.62 ? "sky" : borderPalm;
        var dr = Math.hypot(Math.abs(a) - B / 2, c);
        if (dr < 0.8) return "rose";
        if (dr < 2.1) return "ivory";
        if (Math.abs(c - 2.2 * Math.sin(Math.PI * a / (B / 2))) < 0.55) return "sky";
        return "navy";
      }

      function field(u, v) {
        var fx = Math.abs(u), fy = Math.abs(v);
        var th = Math.atan2(v, u);

        // Central medallion (toranj): round, lobed, in rings
        var q = Math.hypot(u / AX, v / AY) / (1 + 0.09 * Math.cos(lobes * th));
        if (q <= 1) {
          if (q > 0.92) return "dark";
          if (q > 0.76) return (fx + fy) % 4 === 0 && fx % 2 === 0 ? "salmon" : "navy";
          if (q > 0.70) return "ivory";
          if (q > 0.50) return (fx % 3 === 0 && fy % 3 === 0) ? "sky" : "rose";
          if (q > 0.45) return "dark";
          if (q < 0.1) return "rose";
          return q / (0.34 * (1 + 0.42 * Math.cos(8 * th))) < 1 ? "navy" : "ivory";   // the star at the heart
        }

        // Pendants (sartoranj) above and below, on a short stem
        var py = fy - (AY + 5);
        var dp = Math.hypot(fx / 3, py / 2.4);
        if (dp < 1) return dp < 0.45 ? "rose" : "navy";
        if (dp < 1.2) return "dark";
        if (fx < 0.6 && fy > AY && fy < AY + 3) return "navy";
        if (fx < 0.6 && py > 2 && py < 5) return "navy";

        // Corner quarter-medallions (lachak)
        var dl = Math.hypot((HW - fx) / LA, (HH - fy) / LB);
        var lth = Math.atan2(HH - fy, HW - fx);
        dl /= 1 + 0.06 * Math.cos(lth * 10);
        if (dl < 1) {
          if (dl > 0.9) return "dark";
          if (dl > 0.62 && dl < 0.74) return "rose";
          return (fx + fy) % 3 === 0 && fx % 3 === 1 ? "ivory" : "navy";
        }

        // The field: two families of scrolling vines (islimi), with rosettes and palmettes on them
        var cx = Math.round(fx / P) * P, cy = Math.round(fy / P) * P;
        var hx = Math.floor(fx / P) * P + P / 2, hy = Math.floor(fy / P) * P + P / 2;
        var dr = Math.hypot(fx - hx, fy - hy), pr = Math.atan2(fy - hy, fx - hx);
        if (dr < 0.9) return F.core;
        if (dr < 2.1 * (0.72 + 0.28 * Math.cos(6 * pr))) return dr < 1.6 ? F.flower : F.petal;
        var dq = Math.hypot(fx - cx, fy - cy), qr = Math.atan2(fy - cy, fx - cx);
        if (dq < 0.7) return F.core;
        if (dq < 1.6 * (0.78 + 0.22 * Math.cos(5 * qr))) return F.palm;
        var my = ((fy % P) + P) % P - P / 2, mx = ((fx % P) + P) % P - P / 2;
        if (Math.abs(my - A * Math.sin(2 * Math.PI * fx / P)) < 0.5) return F.stem;
        if (Math.abs(mx - A * Math.sin(2 * Math.PI * fy / P + Math.PI)) < 0.5) return F.stem2;
        if ((Math.round(fx) * 7 + Math.round(fy) * 13) % 29 === 0) return "green";   // a few leaves
        return F.ground;
      }
    },
  };

  // ── Tribal (the first rug) ──────────────────────────────────────
  var TRIBAL = {
    cols: 31, rows: 45, line: 0.45, brushR: 2.4, dur: 1300,
    design: function (seed) {
      var COLS = 31, ROWS = 45, CX = 15, CY = 22;
      var C = {
        madder: [156, 42, 34], indigo: [28, 37, 80], saffron: [223, 162, 42],
        wool: [240, 228, 205], walnut: [58, 36, 28], rose: [196, 106, 84],
      };
      var r = rng(seed);
      var fieldDye = r() < 0.6 ? "madder" : "indigo";
      var borderDye = fieldDye === "madder" ? "indigo" : "madder";
      var motifDye = r() < 0.5 ? "saffron" : "wool";
      var lattice = 4 + Math.floor(r() * 3);        // spacing of the small field diamonds
      var rings = 3 + Math.floor(r() * 2);          // medallion layers
      var medW = 7 + Math.floor(r() * 3), medH = 11 + Math.floor(r() * 4);
      var chain = 6 + 2 * Math.floor(r() * 2);      // border motif repeat
      var ringDyes = [borderDye, motifDye, fieldDye === "madder" ? "rose" : "saffron", "wool", borderDye];

      return grid(COLS, ROWS, function (x, y) { return C[knot(x, y)]; });

      function knot(x, y) {
        var edge = Math.min(x, y, COLS - 1 - x, ROWS - 1 - y);
        if (edge === 0) return "walnut";
        if (edge === 1) return (x + y) % 2 ? motifDye : borderDye;          // outer checker guard
        if (edge >= 2 && edge <= 5) {                                        // border band with a diamond chain
          var u = edge - 2;
          var t = (y === edge || y === ROWS - 1 - edge) ? x : y;
          if (x - edge === 0 || COLS - 1 - x - edge === 0) t = y;
          var p = Math.abs((t % chain) - chain / 2);
          if (u === 0 || u === 3) return borderDye;
          if (p <= u - 0.5) return motifDye;
          if (p === u + 0.5 || p === u) return "walnut";
          return borderDye;
        }
        if (edge === 6) return x % 2 && y % 2 ? motifDye : "walnut";        // inner guard
        var fx = Math.abs(x - CX), fy = Math.abs(y - CY);
        var d = fx / medW + fy / medH;                                       // diamond medallion
        if (d <= 1) {
          if (fx === 0 && fy === 0) return "walnut";
          return ringDyes[Math.min(Math.floor(d * rings * 1.4), ringDyes.length - 1)] || fieldDye;
        }
        if (d <= 1.08) return "walnut";
        var sx = Math.min(x - 7, COLS - 8 - x), sy = Math.min(y - 7, ROWS - 8 - y);
        var s = sx / (medW * 0.6) + sy / (medH * 0.45);                      // corner spandrels
        if (s <= 1) return s > 0.78 ? motifDye : borderDye;
        if (fx === 0 && fy <= medH + 3) return motifDye;                     // pendants
        if ((fx + fy) % lattice === 0 && (fx + fy) % 2 === 0) return motifDye === "wool" ? "saffron" : "wool";
        return fieldDye;
      }
    },
  };

  // ── Medallion carpets: star medallion on a lobed field, wide bright border ──
  // One composition, three colourings, after three classic city rugs:
  //   data-rug="nain"     teal field in an ivory surround, ivory border (Nain)
  //   data-rug="crimson"  red field, royal-blue border (Isfahan)
  //   data-rug="star"     ivory field, sky-blue border, dark star medallion (Isfahan)
  function medallion(P) {
    return {
      cols: 69, rows: 103, line: 0.1, brushR: 4.5, dur: 1700,
      design: function (seed) {
        var COLS = 69, ROWS = 103, CX = 34, CY = 51, IN = 15;
        var HW = CX - IN + 0.5, HH = CY - IN + 0.5;
        var D = P.dyes, r = rng(seed);
        var points = [8, 12, 16][Math.floor(r() * 3)];     // star medallion points
        var MR = 11 + Math.floor(r() * 3);                   // medallion radius
        var scal = [18, 22, 26][Math.floor(r() * 3)];       // scallops on the field's edge
        var FP = [6, 7][Math.floor(r() * 2)];               // flower repeat
        var A = 1 + r() * 0.8;
        var B = [11, 13][Math.floor(r() * 2)];              // border palmette repeat

        return grid(COLS, ROWS, function (x, y) { return D[knot(x, y)]; });

        function knot(x, y) {
          var edge = Math.min(x, y, COLS - 1 - x, ROWS - 1 - y);
          var horiz = Math.min(y, ROWS - 1 - y) <= Math.min(x, COLS - 1 - x);
          var t = horiz ? Math.abs(x - CX) : Math.abs(y - CY);
          if (edge === 0 || edge === 2 || edge === 12 || edge === 14) return "dark";
          if (edge === 1) return t % 3 < 1 ? P.guardB : P.guardA;
          if (edge === 13) return t % 3 < 1 ? P.guardA : P.guardB;
          if (edge >= 3 && edge <= 11) return border(edge - 7, t);
          return field(x - CX, y - CY);
        }

        // Wide main border: palmettes alternating with rosettes on a running vine
        function border(c, t) {
          var a = ((t % B) + B) % B - B / 2;
          var phi = Math.atan2(c, a);
          var dp = Math.hypot(a / 3.2, c / 3.3);
          if (dp < 1 + 0.18 * Math.cos(phi * 6)) return dp < 0.35 ? P.b.core : dp < 0.7 ? P.b.palm2 : P.b.palm;
          var dr = Math.hypot(Math.abs(a) - B / 2, c);
          if (dr < 0.9) return P.b.core;
          if (dr < 2.2 * (0.75 + 0.25 * Math.cos(5 * Math.atan2(c, Math.abs(a) - B / 2)))) return P.b.palm2;
          if (Math.abs(c - 3 * Math.sin(Math.PI * a / (B / 2))) < 0.6) return P.b.vine;
          if ((Math.abs(a) + Math.abs(c) * 3) % 7 === 0 && Math.abs(c) < 4) return P.b.leaf;
          return P.b.ground;
        }

        function flowers(fx, fy, S) {
          var hx = Math.floor(fx / FP) * FP + FP / 2, hy = Math.floor(fy / FP) * FP + FP / 2;
          var dr = Math.hypot(fx - hx, fy - hy), pr = Math.atan2(fy - hy, fx - hx);
          if (dr < 0.8) return S.core;
          if (dr < 1.9 * (0.7 + 0.3 * Math.cos(5 * pr))) return S.flower;
          var cx = Math.round(fx / FP) * FP, cy = Math.round(fy / FP) * FP;
          if (Math.hypot(fx - cx, fy - cy) < 1.1) return S.bud;
          var my = ((fy % FP) + FP) % FP - FP / 2;
          if (Math.abs(my - A * Math.sin(2 * Math.PI * fx / FP)) < 0.5) return S.stem;
          return S.ground;
        }

        function field(u, v) {
          var fx = Math.abs(u), fy = Math.abs(v), th = Math.atan2(v, u);

          // Star medallion
          var rr = Math.hypot(u, v * 0.86);
          var star = MR * (0.6 + 0.4 * Math.pow(Math.abs(Math.cos(points / 2 * th)), 1.3));
          if (rr < star + 1.1) {
            if (rr >= star) return P.m.edge;
            if (rr < 1.2) return P.m.core;
            if (rr < 2.6) return P.m.ring;
            if (rr < MR * 0.5) return (Math.round(fx) + Math.round(fy)) % 3 === 0 ? P.m.dot : P.m.inner;
            if (rr < MR * 0.58) return P.m.ring;
            return (Math.round(fx) * 3 + Math.round(fy)) % 5 === 0 ? P.m.dot : P.m.star;
          }
          // Pendants on the long axis
          var py = fy - (MR * 1.16 + 4), dp = Math.hypot(fx / 2.6, py / 2.2);
          if (dp < 1) return dp < 0.45 ? P.m.core : P.m.star;
          if (dp < 1.25) return P.m.edge;
          if (fx < 0.6 && fy > MR && fy < MR * 1.16 + 3) return P.m.edge;

          // Lobed field (the big shaped centre) and the surround outside it
          var q = Math.hypot(u / (HW + 2.5), v / (HH + 3.5));
          var lobe = 1 - 0.05 * Math.abs(Math.cos(scal / 2 * th));
          if (q < 0.95 * lobe) return flowers(fx, fy, P.c);
          if (q < 1.0 * lobe) return P.outline;
          // Corner quarter-medallions in the surround
          var dl = Math.hypot((HW - fx) / 9, (HH - fy) / 11);
          if (dl < 1) return dl > 0.86 ? P.outline : flowers(fx, fy, P.k);
          return flowers(fx + 3, fy + 3, P.s);
        }
      },
    };
  }

  var NAIN = medallion({
    dyes: { ivory: [241, 236, 222], teal: [32, 96, 106], deep: [21, 66, 76], silver: [178, 180, 172],
      navy: [38, 50, 78], sand: [200, 178, 132], rose: [170, 96, 92], dark: [30, 40, 44] },
    guardA: "teal", guardB: "ivory",
    b: { ground: "ivory", palm: "teal", palm2: "silver", core: "navy", vine: "teal", leaf: "sand" },
    outline: "silver",
    c: { ground: "teal", flower: "ivory", bud: "silver", core: "rose", stem: "deep" },
    s: { ground: "ivory", flower: "teal", bud: "silver", core: "navy", stem: "silver" },
    k: { ground: "teal", flower: "ivory", bud: "silver", core: "sand", stem: "deep" },
    m: { edge: "teal", star: "ivory", inner: "ivory", ring: "teal", dot: "navy", core: "rose" },
  });

  var CRIMSON = medallion({
    dyes: { red: [128, 26, 32], deep: [96, 18, 26], royal: [42, 72, 160], navy: [24, 34, 82],
      ivory: [238, 226, 200], sand: [205, 178, 124], sky: [120, 150, 205], dark: [36, 22, 24] },
    guardA: "ivory", guardB: "red",
    b: { ground: "royal", palm: "ivory", palm2: "red", core: "sand", vine: "sky", leaf: "sand" },
    outline: "ivory",
    c: { ground: "red", flower: "ivory", bud: "sky", core: "royal", stem: "sand" },
    s: { ground: "ivory", flower: "royal", bud: "red", core: "sand", stem: "sky" },
    k: { ground: "royal", flower: "ivory", bud: "sky", core: "red", stem: "navy" },
    m: { edge: "navy", star: "royal", inner: "sand", ring: "ivory", dot: "sky", core: "red" },
  });

  var STAR = medallion({
    dyes: { ivory: [240, 232, 210], sky: [70, 112, 196], navy: [26, 34, 72], ink: [28, 38, 30],
      olive: [128, 128, 82], rust: [150, 70, 46], pale: [168, 190, 222], dark: [22, 26, 34] },
    guardA: "navy", guardB: "ivory",
    b: { ground: "sky", palm: "ivory", palm2: "navy", core: "rust", vine: "pale", leaf: "olive" },
    outline: "navy",
    c: { ground: "ivory", flower: "sky", bud: "olive", core: "rust", stem: "pale" },
    s: { ground: "navy", flower: "ivory", bud: "sky", core: "rust", stem: "sky" },
    k: { ground: "sky", flower: "ivory", bud: "navy", core: "rust", stem: "navy" },
    m: { edge: "ink", star: "ink", inner: "sky", ring: "ivory", dot: "olive", core: "rust" },
  });

  var STYLES = { isfahan: ISFAHAN, tribal: TRIBAL, nain: NAIN, crimson: CRIMSON, star: STAR };

  function grid(cols, rows, f) {
    var g = [];
    for (var y = 0; y < rows; y++) { var row = []; for (var x = 0; x < cols; x++) row.push(f(x, y)); g.push(row); }
    return g;
  }

  // ── Fringe: the warp left long ──────────────────────────────────
  // Neighbouring threads are tied in a small knot near the edge; below it the loose
  // cotton ends fan out, each with its own lean, curl and length.
  var COTTON = ["#F7EFDD", "#EADDC2", "#DCCAA6", "#CDB88F", "#F1E6CF"];
  function fringe(canvas, w, h, gap, up, seed) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), r = rng(seed), pad = gap;
    canvas.style.width = w + pad * 2 + "px"; canvas.style.height = h + "px";
    canvas.width = Math.round((w + pad * 2) * dpr); canvas.height = Math.round(h * dpr);
    var c = canvas.getContext("2d");
    c.scale(dpr, dpr);
    if (up) { c.translate(0, h); c.scale(1, -1); }
    c.translate(pad, 0);
    c.lineCap = "round";
    var n = Math.max(1, Math.round(w / gap)), step = w / n;
    for (var i = 0; i < n; i++) {
      var mid = (i + 0.5) * step, kx = mid + (r() - 0.5) * step * 0.22, ky = h * (0.2 + r() * 0.07);
      var lean = (r() - 0.5) * step * 0.5, strands = 6 + Math.floor(r() * 3), s, t;
      // From the edge, threads gather into the knot
      for (s = 0; s < 4; s++) {
        t = (s / 3 - 0.5) * step * 0.8;
        c.strokeStyle = COTTON[1 + (s + i) % 3]; c.lineWidth = gap * 0.11;
        c.beginPath(); c.moveTo(mid + t, 0); c.quadraticCurveTo(mid + t * 0.8, ky * 0.6, kx, ky); c.stroke();
      }
      // Below it they splay. Each strand is drawn over its own shadow so the fan reads clearly
      for (s = 0; s < strands; s++) {
        t = (s / (strands - 1) - 0.5) + (r() - 0.5) * 0.14;
        var len = h * (0.97 - Math.abs(t) * 0.22 - r() * 0.17), ex = kx + lean + t * step * 1.12;
        var c1x = kx + t * step * 0.28, c2x = ex + (r() - 0.5) * step * 0.42;
        for (var pass = 0; pass < 2; pass++) {
          c.strokeStyle = pass ? COTTON[Math.floor(r() * COTTON.length)] : "rgba(92, 66, 40, .34)";
          c.lineWidth = gap * (pass ? 0.105 : 0.17);
          var o = pass ? 0 : gap * 0.05;
          c.beginPath(); c.moveTo(kx + o, ky);
          c.bezierCurveTo(c1x + o, ky + (len - ky) * 0.35, c2x + o, ky + (len - ky) * 0.7, ex + o, len);
          c.stroke();
        }
      }
      // The knot itself
      c.fillStyle = "rgba(92, 66, 40, .5)";
      c.beginPath(); c.ellipse(kx + gap * 0.04, ky + gap * 0.06, gap * 0.21, gap * 0.18, 0, 0, 7); c.fill();
      c.fillStyle = COTTON[i % 2];
      c.beginPath(); c.ellipse(kx, ky, gap * 0.17, gap * 0.14, (r() - 0.5) * 0.8, 0, 7); c.fill();
    }
  }
  function fringeCanvas(parent) {
    var f = document.createElement("canvas");
    f.className = "fringe"; f.setAttribute("aria-hidden", "true");
    parent.appendChild(f);
    return f;
  }

  // The same fringe hangs from the line above the footer
  var footer = document.querySelector(".site-footer");
  if (footer) {
    var hem = fringeCanvas(footer), hemW = 0;
    var drawHem = function () {
      if (footer.clientWidth === hemW) return;
      hemW = footer.clientWidth;
      fringe(hem, hemW, 26, 11, false, 41);
      hem.style.left = "-11px";
    };
    if (window.ResizeObserver) new ResizeObserver(drawHem).observe(footer); else window.addEventListener("resize", drawHem);
    drawHem();
  }

  // ── One rug on the page ─────────────────────────────────────────
  function Rug(host) {
    // An unnamed rug follows the page's theme (html data-theme), if it has one
    var S = STYLES[host.getAttribute("data-rug") || document.documentElement.getAttribute("data-theme")] || ISFAHAN;
    var COLS = S.cols, ROWS = S.rows;
    var canvas = host.querySelector("canvas");
    var ctx = canvas.getContext("2d");
    var ends = [fringeCanvas(host), fringeCanvas(host)];
    var named = host.getAttribute("data-seed");
    var seed = named ? Array.prototype.reduce.call(named, function (h, ch) { return (h * 31 + ch.charCodeAt(0)) | 0; }, 7)
      : 1407;
    var g, shade, jitter = new Float32Array(COLS * ROWS);
    var brush = new Float32Array(COLS * ROWS);   // how "lifted" each knot's pile is (0..1)
    var woven = ROWS, knot = 3, K = 3, raf = 0, last = 0, pile = null, started = false;
    var knots = document.createElement("canvas"); // one pixel per knot, scaled up crisply
    knots.width = COLS; knots.height = ROWS;
    var kctx = knots.getContext("2d");
    var img = kctx.createImageData(COLS, ROWS);

    function make() {
      g = S.design(seed);
      // Abrash: hand-dyed wool drifts in shade from one batch to the next, in bands
      var r = rng(seed * 7 + 3), v = 0, next = 0; shade = [];
      for (var y = 0; y < ROWS; y++) {
        if (y >= next) { v = (r() - 0.5) * 0.1; next = y + Math.round(ROWS / 10) + Math.floor(r() * ROWS / 7); }
        shade.push(v);
      }
      var rj = rng(seed + 99);
      for (var i = 0; i < jitter.length; i++) jitter[i] = (rj() - 0.5) * 0.065;
      brush.fill(0);
    }

    function size() {
      knot = Math.max(2, Math.floor(host.clientWidth / COLS));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      K = Math.round(knot * dpr);
      canvas.style.width = knot * COLS + "px";
      canvas.style.height = knot * ROWS + "px";
      canvas.width = K * COLS;
      canvas.height = K * ROWS;
      // Each knot gets a soft shadow on its lower-right, so the weave reads as pile, not pixels
      var tile = document.createElement("canvas");
      tile.width = tile.height = K;
      var t = tile.getContext("2d");
      t.fillStyle = "rgba(255,255,255,.07)"; t.fillRect(0, 0, K, Math.max(1, K / 4));
      t.fillStyle = "rgba(30,20,15," + S.line + ")"; t.fillRect(K - 1, 0, 1, K); t.fillRect(0, K - 1, K, 1);
      pile = ctx.createPattern(tile, "repeat");
      draw();
      var w = knot * COLS, gap = Math.max(6, Math.min(11, w / 30)), h = Math.round(gap * 2.7);
      ends.forEach(function (f, i) {
        fringe(f, w, h, gap, !i, 11 + i * 6);
        f.style.left = canvas.offsetLeft - gap + "px";
        f.style.top = (i ? canvas.offsetTop + knot * ROWS - 1 : canvas.offsetTop - h + 1) + "px";
      });
    }

    function draw() {
      var d = img.data, top = ROWS - woven;
      for (var y = 0; y < ROWS; y++) {
        for (var x = 0; x < COLS; x++) {
          var i = y * COLS + x, o = i * 4;
          if (y < top) { d[o + 3] = 0; continue; }
          var c = g[y][x], k = shade[y] + jitter[i] + brush[i] * 0.3;
          for (var ch = 0; ch < 3; ch++) d[o + ch] = k > 0 ? c[ch] + (255 - c[ch]) * k : c[ch] * (1 + k);
          d[o + 3] = 255;
        }
      }
      kctx.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (top > 0) {                                  // warp threads waiting for knots
        ctx.fillStyle = "rgba(201, 184, 156, .55)";
        for (var wx = 0; wx < COLS; wx++) ctx.fillRect(wx * K + K / 2 - 0.5, 0, 1, top * K);
      }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(knots, 0, 0, COLS * K, ROWS * K);
      if (pile && woven) { ctx.fillStyle = pile; ctx.fillRect(0, top * K, COLS * K, woven * K); }
    }

    function weave() {
      cancelAnimationFrame(raf);
      if (reduce.matches) { woven = ROWS; draw(); return; }
      woven = 0;
      var start = performance.now();
      (function step(now) {
        var p = Math.min(1, (now - start) / S.dur);
        woven = Math.round((1 - Math.pow(1 - p, 2)) * ROWS);
        draw();
        if (p < 1) raf = requestAnimationFrame(step); else { woven = ROWS; draw(); }
      })(start);
    }

    // Brushing the pile: knots near the pointer lighten, then settle back
    var settling = false;
    function settle(now) {
      var dt = Math.min(64, now - (last || now)); last = now;
      var any = false;
      for (var i = 0; i < brush.length; i++) {
        if (brush[i] > 0.001) { brush[i] *= Math.pow(0.5, dt / 260); any = true; } else brush[i] = 0;
      }
      draw();
      if (any) requestAnimationFrame(settle); else { settling = false; last = 0; }
    }
    host.addEventListener("pointermove", function (e) {
      if (reduce.matches || e.pointerType !== "mouse" || woven < ROWS) return;
      var rect = canvas.getBoundingClientRect(), R = S.brushR;
      var gx = (e.clientX - rect.left) / knot, gy = (e.clientY - rect.top) / knot;
      for (var y = Math.floor(gy - R); y <= gy + R; y++) {
        for (var x = Math.floor(gx - R); x <= gx + R; x++) {
          if (x < 0 || y < 0 || x >= COLS || y >= ROWS) continue;
          var v = Math.max(0, 1 - Math.hypot(x + 0.5 - gx, y + 0.5 - gy) / R);
          var i = y * COLS + x;
          if (v > brush[i]) brush[i] = v;
        }
      }
      if (!settling) { settling = true; requestAnimationFrame(settle); }
    });

    // A rug that follows the page's look moves the whole site to the next look when clicked
    var follows = !host.getAttribute("data-rug");
    host.addEventListener("click", function () {
      seed = Math.floor(Math.random() * 1e9);
      if (!follows || !window.siteLook) { make(); weave(); return; }
      window.siteLook.next(host, function (look) {
        S = STYLES[look] || ISFAHAN;
        make();
        size();                           // the new style may weave a finer or coarser pile
        weave();
      });
    });

    make();
    var ro = window.ResizeObserver ? new ResizeObserver(size) : null;
    if (ro) ro.observe(host); else window.addEventListener("resize", size);
    size();

    // A rug further down the page is woven when it scrolls into view, not before
    if (window.IntersectionObserver && !reduce.matches) {
      woven = 0; draw();
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && !started) { started = true; io.disconnect(); weave(); }
      }, { threshold: 0.35 });
      io.observe(host);
    } else weave();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-rug]"), Rug);
})();
