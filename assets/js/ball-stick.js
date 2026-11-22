/* Ball-and-stick renderer for the transition metal simulations, drawn in the
   same style as the VSEPR simulation (simulations/molecule-shapes-sim.html):
   atoms shaded from their own colour at the highlight towards the canvas
   background at the rim and with depth, bonds as shaded cylinders that stop
   at each atom's surface, and a paint order worked out from separating planes
   rather than a plain depth sort. The comments in that file explain the
   geometry; this is a general version of it, for bonds between any two atoms
   rather than only from a central one.

   BallStick.create(canvas) returns a view with:
     set(scene)   scene = { atoms:[{p, r, col, label}], bonds:[{a, b, col}],
                            dots:[{p, col}], mesh, axes, fit, bondW } in world
                  units, y up. bondW is the bond thickness (default 0.09, the
                  VSEPR simulation's, which suits bonds about 1.1 long).
                  col is a CSS custom property name ("--E-O") or a colour.
     draw()       redraw now.
     step(dt)     turn slowly until the user drags it; returns true if it moved.
   Dragging turns the model about the screen's own axes. */
(function(){
  "use strict";
  // The eye sits CAM_D from the centre for a model the size of a VSEPR molecule
  // (reach about 1.6), and proportionally further back for a larger one, so the
  // perspective looks the same whatever the size. EYE[2] is set at each draw.
  const CAM_D = 7, REF_REACH = 1.6, EYE = [0, 0, CAM_D], BOND_W = 0.09, CYL_SEGS = 24;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const len = a => Math.sqrt(dot(a, a));
  const norm = a => { const l = len(a) || 1; return scl(a, 1 / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  function hexToRgb(h){
    h = String(h).trim();
    const m = h.match(/^rgba?\(([^)]+)\)/);
    if (m) return m[1].split(",").slice(0, 3).map(Number);
    h = h.replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const isLight = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 150;

  function viewFrom(yaw, pitch){
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    return [[cy, 0, sy], [sp * sy, cp, -sp * cy], [-cp * sy, sp, cp * cy]];
  }

  // Closest points of segments p1-q1 and p2-q2 (Ericson, 5.1.9).
  function closestPoints(p1, q1, p2, q2){
    const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2);
    const a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r);
    let s = 0, t = 0;
    if (a < 1e-12 && e < 1e-12) return [p1, p2];
    if (a < 1e-12) t = clamp(f / e, 0, 1);
    else {
      const c = dot(d1, r);
      if (e < 1e-12) s = clamp(-c / a, 0, 1);
      else {
        const b = dot(d1, d2), den = a * e - b * b;
        s = den > 1e-12 ? clamp((b * f - c * e) / den, 0, 1) : 0;
        t = (b * s + f) / e;
        if (t < 0){ t = 0; s = clamp(-c / a, 0, 1); }
        else if (t > 1){ t = 1; s = clamp((b - c) / a, 0, 1); }
      }
    }
    return [add(p1, scl(d1, s)), add(p2, scl(d2, t))];
  }

  function inFront(A, B){
    if (A.kind === "cyl" && B.kind === "sph"){
      const end = A.ends.find(x => x.atom === B.key);
      if (end) return dot(sub(EYE, end.j), end.d) > 0;
    }
    if (B.kind === "cyl" && A.kind === "sph"){
      const end = B.ends.find(x => x.atom === A.key);
      if (end) return dot(sub(EYE, end.j), end.d) <= 0;
    }
    const [pa, pb] = closestPoints(A.a, A.b, B.a, B.b);
    const g = sub(pa, pb), D = len(g);
    if (D < 1e-6) return A.z > B.z;
    const n = scl(g, 1 / D);
    const m = add(pb, scl(n, B.r + (D - A.r - B.r) / 2));
    return dot(sub(EYE, m), n) > 0;
  }

  function paintOrder(objs){
    const n = objs.length, next = objs.map(() => []), wait = new Array(n).fill(0);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++){
      const a = objs[i].box, b = objs[j].box;
      if (a[0] > b[2] || b[0] > a[2] || a[1] > b[3] || b[1] > a[3]) continue;
      if (inFront(objs[i], objs[j])){ next[j].push(i); wait[i]++; }
      else { next[i].push(j); wait[j]++; }
    }
    const done = new Array(n).fill(false), out = [];
    while (out.length < n){
      let pick = -1;
      for (let i = 0; i < n; i++) if (!done[i] && wait[i] <= 0 && (pick < 0 || objs[i].z < objs[pick].z)) pick = i;
      if (pick < 0) for (let i = 0; i < n; i++) if (!done[i] && (pick < 0 || objs[i].z < objs[pick].z)) pick = i;
      done[pick] = true; out.push(objs[pick]);
      for (const k of next[pick]) wait[k]--;
    }
    return out;
  }

  function create(canvas){
    const ctx = canvas.getContext("2d");
    let ROT = viewFrom(0.62, 0.32), W = 0, H = 0, SCALE = 100, scene = null, ext = 1;
    let spin = !matchMedia("(prefers-reduced-motion: reduce)").matches, last = null;
    let COL = {};
    const cache = {};

    function readColours(){
      const cs = getComputedStyle(document.documentElement);
      COL = {
        bg: hexToRgb(cs.getPropertyValue("--raised").trim() || "#1c2430"),
        edge: cs.getPropertyValue("--atom-edge").trim() || "rgba(0,0,0,.4)",
        bond: cs.getPropertyValue("--muted-dim").trim() || "#6b7787",
        font: getComputedStyle(document.body).fontFamily
      };
      for (const k in cache) delete cache[k];
    }
    function rgbOf(col){
      if (cache[col]) return cache[col];
      const v = col.startsWith("--") ? getComputedStyle(document.documentElement).getPropertyValue(col).trim() || "#888" : col;
      return (cache[col] = hexToRgb(v));
    }
    const fade = (c, t) => { const f = clamp(t, 0, 1); return "rgb(" + c.map((q, i) => Math.round(q + (COL.bg[i] - q) * f)).join(",") + ")"; };
    const toCam = p => ROT.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);
    const projectCam = c => { const s = EYE[2] / (EYE[2] - c[2]); return { x: W / 2 + c[0] * s * SCALE, y: H / 2 - c[1] * s * SCALE, z: c[2], s }; };

    function turnView(a, b){
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      let [x, y, z] = ROT;
      [x, z] = [add(scl(x, ca), scl(z, sa)), sub(scl(z, ca), scl(x, sa))];
      [y, z] = [sub(scl(y, cb), scl(z, sb)), add(scl(y, sb), scl(z, cb))];
      x = norm(x); y = norm(sub(y, scl(x, dot(x, y))));
      ROT = [x, y, cross(x, y)];
    }

    function drawSphere(x, y, r, c, depth){
      if (r < 0.6) return;
      const g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.38, r * 0.06, x, y, r * 1.04);
      g.addColorStop(0, "rgb(" + c.join(",") + ")");
      g.addColorStop(0.55, fade(c, depth * 0.45));
      g.addColorStop(1, fade(c, 0.30 + depth * 0.35));
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = Math.min(r * 0.16, 1.4); ctx.strokeStyle = COL.edge; ctx.stroke();
    }
    function drawSymbol(x, y, r, c, sym){
      if (!sym || r < 9) return;
      ctx.font = "600 " + Math.min(r * 0.85, 17).toFixed(1) + "px " + COL.font;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = isLight(c) ? "rgba(15,20,26,.8)" : "rgba(240,244,248,.9)";
      ctx.fillText(sym, x, y);
    }

    // A cylinder from atom A to atom B, ending where it meets each surface.
    function cylinder(A, B, ka, kb, colour){
      const ca = toCam(A.p), cb = toCam(B.p), L = len(sub(cb, ca));
      if (L < 1e-6) return null;
      const u = scl(sub(cb, ca), 1 / L);
      let e1 = cross(u, sub(EYE, add(ca, scl(u, L / 2))));
      if (len(e1) < 1e-6) e1 = cross(u, Math.abs(u[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]);
      e1 = norm(e1);
      const e2 = cross(u, e1), rho = (scene.bondW || BOND_W) * 0.5;
      const p0 = [], p1 = [];
      let s0 = 0, s1 = 0;
      for (let i = 0; i < CYL_SEGS; i++){
        const th = 2 * Math.PI * i / CYL_SEGS;
        const nrm = add(scl(e1, Math.cos(th)), scl(e2, Math.sin(th))), rad = scl(nrm, rho), q2 = rho * rho;
        const t0 = Math.min(Math.sqrt(Math.max(A.r * A.r - q2, 1e-4)), L * 0.45);
        const t1 = Math.max(L - Math.sqrt(Math.max(B.r * B.r - q2, 1e-4)), L * 0.55);
        for (const [ring, t] of [[p0, t0], [p1, t1]]){
          const P = add(add(ca, scl(u, t)), rad);
          ring.push(Object.assign(projectCam(P), { f: dot(nrm, sub(EYE, P)) > 0 }));
        }
        s0 += t0; s1 += t1;
      }
      const a = add(ca, scl(u, s0 / CYL_SEGS)), b = add(ca, scl(u, s1 / CYL_SEGS)), pts = p0.concat(p1);
      const c = rgbOf(colour || "--bond-default");
      return { kind: "cyl", a, b, r: rho, z: (a[2] + b[2]) / 2,
               ends: [{ atom: ka, j: a, d: u }, { atom: kb, j: b, d: scl(u, -1) }],
               box: [Math.min(...pts.map(p => p.x)), Math.min(...pts.map(p => p.y)), Math.max(...pts.map(p => p.x)), Math.max(...pts.map(p => p.y))],
               draw: () => drawCylinder(p0, p1, projectCam(a), projectCam(b), clamp((ext - (a[2] + b[2]) / 2) / (2 * ext), 0, 1), c) };
    }

    function drawCylinder(p0, p1, A, B, depth, c){
      const n = p0.length, dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy);
      let nx = 0, ny = 1;
      if (l > 1e-3){ nx = -dy / l; ny = dx / l; }
      if (-0.34 * nx - 0.38 * ny < 0){ nx = -nx; ny = -ny; }
      const cx = (A.x + B.x) / 2, cy = (A.y + B.y) / 2, across = p => (p.x - cx) * nx + (p.y - cy) * ny;
      let lo = 0, hi = 0;
      for (let i = 1; i < n; i++){
        if (across(p0[i]) + across(p1[i]) < across(p0[lo]) + across(p1[lo])) lo = i;
        if (across(p0[i]) + across(p1[i]) > across(p0[hi]) + across(p1[hi])) hi = i;
      }
      const sLo = (across(p0[lo]) + across(p1[lo])) / 2, sHi = (across(p0[hi]) + across(p1[hi])) / 2, half = (sHi - sLo) / 2;
      if (half < 0.3) return;
      const sh = (sHi + sLo) / 2 + half * (-0.34 * nx - 0.38 * ny);
      const amount = s => {
        const v = Math.min(Math.abs(s - sh) / (half * 1.04), 1);
        return v <= 0.55 ? depth * 0.45 * v / 0.55 : depth * 0.45 + (0.30 + depth * 0.35 - depth * 0.45) * (v - 0.55) / 0.45;
      };
      const g = ctx.createLinearGradient(cx + nx * sLo, cy + ny * sLo, cx + nx * sHi, cy + ny * sHi);
      for (let k = 0; k <= 12; k++){ const t = k / 12; g.addColorStop(t, fade(c, amount(sLo + (sHi - sLo) * t))); }
      ctx.beginPath();
      for (let i = 0; i < n; i++){
        const j = (i + 1) % n, q = [p0[i], p1[i], p1[j], p0[j]];
        let area = 0;
        for (let k = 0; k < 4; k++){ const m = q[(k + 1) % 4]; area += q[k].x * m.y - m.x * q[k].y; }
        if (area < 0) q.reverse();
        ctx.moveTo(q[0].x, q[0].y); for (let k = 1; k < 4; k++) ctx.lineTo(q[k].x, q[k].y); ctx.closePath();
      }
      ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = Math.min(half * 0.16, 1.4); ctx.strokeStyle = COL.edge; ctx.beginPath();
      for (const i of [lo, hi]){ ctx.moveTo(p0[i].x, p0[i].y); ctx.lineTo(p1[i].x, p1[i].y); }
      for (const ring of [p0, p1]) for (let i = 0; i < n; i++){
        const a = ring[i], b = ring[(i + 1) % n];
        if (a.f || b.f){ ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
      }
      ctx.stroke();
    }

    // Surface shading, as the spheres are shaded: lit from the upper left,
    // with a soft highlight, and faded towards the background with depth.
    // The colour is worked out at each vertex from its own smooth normal, and
    // each triangle is filled with a linear gradient that passes through its
    // three vertex colours (Gouraud shading), so the lighting runs smoothly
    // across triangle edges instead of stepping at each one. Every triangle is
    // grown a fraction of a pixel about its centre to hide hairline cracks.
    const LIGHT = norm([-0.45, 0.5, 0.75]), HALF = norm(add(LIGHT, [0, 0, 1]));
    function meshBits(mesh, bits){
      const P = mesh.pos, N = mesh.nrm, I = mesh.idx, nv = P.length / 3, nt = I.length / 3;
      const cam = new Array(nv), scr = new Array(nv), ncam = new Array(nv), shade = new Array(nv);
      for (let v = 0; v < nv; v++){
        cam[v] = toCam([P[3 * v], P[3 * v + 1], P[3 * v + 2]]);
        ncam[v] = toCam([N[3 * v], N[3 * v + 1], N[3 * v + 2]]);
        scr[v] = projectCam(cam[v]);
      }
      const shadeOf = (v, rgb) => {
        const nn = ncam[v], diff = Math.max(0, dot(nn, LIGHT)), spec = Math.pow(Math.max(0, dot(nn, HALF)), 28);
        const depth = clamp((ext - cam[v][2]) / (2 * ext), 0, 1), k = 0.42 + 0.58 * diff;
        return rgb.map((c, j) => { let x = c * k; x += (255 - x) * spec * 0.45; return x + (COL.bg[j] - x) * depth * 0.4; });
      };
      const css = c => "rgb(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + ")";
      const lum = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
      for (let t = 0; t < nt; t++){
        const ia = I[3 * t], ib = I[3 * t + 1], ic = I[3 * t + 2];
        const g = scl(add(add(cam[ia], cam[ib]), cam[ic]), 1 / 3);
        const fn = add(add(ncam[ia], ncam[ib]), ncam[ic]);
        if (dot(fn, sub(EYE, g)) <= 0) continue;
        const side = mesh.side[t], rgb = rgbOf(mesh.cols[side]);
        const key = side * nv;
        const cv = [ia, ib, ic].map(v => shade[key + v] || (shade[key + v] = shadeOf(v, rgb)));
        const S = [scr[ia], scr[ib], scr[ic]];
        bits.push({ z: g[2], draw: () => {
          const gx = (S[0].x + S[1].x + S[2].x) / 3, gy = (S[0].y + S[1].y + S[2].y) / 3;
          const pts = S.map(p => { const dx = p.x - gx, dy = p.y - gy, l = Math.hypot(dx, dy) || 1; return [p.x + dx / l * .45, p.y + dy / l * .45]; });
          // Fit brightness as a linear function of screen position over the
          // triangle; its gradient gives the direction of the colour ramp.
          const L = cv.map(lum);
          const x1 = S[1].x - S[0].x, y1 = S[1].y - S[0].y, x2 = S[2].x - S[0].x, y2 = S[2].y - S[0].y;
          const det = x1 * y2 - x2 * y1, d1 = L[1] - L[0], d2 = L[2] - L[0];
          const lo = L.indexOf(Math.min(...L)), hi = L.indexOf(Math.max(...L)), span = L[hi] - L[lo];
          if (Math.abs(det) < 1e-6 || span < 1.5){
            ctx.fillStyle = css(cv[0].map((c, j) => (c + cv[1][j] + cv[2][j]) / 3));
          } else {
            const gxL = (d1 * y2 - d2 * y1) / det, gyL = (x1 * d2 - x2 * d1) / det, g2 = gxL * gxL + gyL * gyL;
            const sx = S[lo].x, sy = S[lo].y, k = span / g2;
            const grad = ctx.createLinearGradient(sx, sy, sx + gxL * k, sy + gyL * k);
            const mid = 3 - lo - hi;
            grad.addColorStop(0, css(cv[lo]));
            grad.addColorStop(clamp((L[mid] - L[lo]) / span, 0, 1), css(cv[mid]));
            grad.addColorStop(1, css(cv[hi]));
            ctx.fillStyle = grad;
          }
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath(); ctx.fill();
        } });
      }
    }

    function resize(){
      const w = canvas.clientWidth; if (!w) return false;
      const h = w * (canvas.dataset.aspect ? +canvas.dataset.aspect : .82);
      const dpr = Math.min(window.devicePixelRatio || 1, window.__simDprCap || 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)){ canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      W = w; H = h;
      return true;
    }

    function draw(){
      if (!scene || !resize()) return;
      ctx.clearRect(0, 0, W, H);
      ext = 0.5;
      for (const a of scene.atoms) ext = Math.max(ext, len(a.p) + a.r);
      for (const d of scene.dots || []) ext = Math.max(ext, len(d.p));
      SCALE = Math.min(W * 0.46, H * 0.46) / (scene.fit || ext);
      EYE[2] = CAM_D * Math.max(1, (scene.fit || ext) / REF_REACH);
      // axes, faint, behind everything
      if (scene.axes){
        ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(" + COL.bg.map(v => isLight(COL.bg) ? 0 : 255).join(",") + ",.18)";
        ctx.fillStyle = "rgba(" + COL.bg.map(v => isLight(COL.bg) ? 40 : 220).join(",") + ",.7)";
        ctx.font = "italic 13px " + COL.font; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        for (const ax of scene.axes){
          const A = projectCam(toCam(scl(ax.d, -ax.len))), B = projectCam(toCam(scl(ax.d, ax.len)));
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
          ctx.fillText(ax.label, B.x + (B.x - W / 2) * .06, B.y + (B.y - H / 2) * .06);
        }
        ctx.setLineDash([]);
      }
      const objs = [];
      scene.atoms.forEach((a, i) => {
        const c = toCam(a.p), pr = projectCam(c), rad = a.r * SCALE * pr.s, rgb = rgbOf(a.col);
        const depth = clamp((ext - c[2]) / (2 * ext), 0, 1);
        objs.push({ kind: "sph", key: i, a: c, b: c, r: a.r, z: c[2], box: [pr.x - rad, pr.y - rad, pr.x + rad, pr.y + rad],
                    draw: () => { drawSphere(pr.x, pr.y, rad, rgb, depth); drawSymbol(pr.x, pr.y, rad, rgb, a.label); } });
      });
      for (const b of scene.bonds){ const o = cylinder(scene.atoms[b.a], scene.atoms[b.b], b.a, b.b, b.col || COL.bond); if (o) objs.push(o); }
      // Surface triangles and dots are far too many to order exactly against
      // the atoms and bonds, so they are sorted by depth among themselves and
      // each solid is painted over whatever lies behind its centre.
      const bits = [];
      for (const d of scene.dots || []){
        const c = toCam(d.p), P = projectCam(c), rgb = rgbOf(d.col);
        bits.push({ z: c[2], draw: () => { const r = 1.15 * P.s; ctx.fillStyle = fade(rgb, clamp((ext - c[2]) / (2 * ext), 0, 1) * .55); ctx.fillRect(P.x - r, P.y - r, 2 * r, 2 * r); } });
      }
      // An isosurface goes to the GPU where WebGL is available, together with
      // the central atom (atom 0) and the bonds, which pass through it and so
      // have to be clipped against it pixel by pixel; the depth buffer does
      // that. The result is one layer: outer atoms behind the centre are
      // painted first, the layer over them, and outer atoms in front on top.
      // That is exact for them as long as each lies outside the surface, as
      // the ligands do.
      const order = paintOrder(objs);
      if (scene.mesh && glLayer()){
        const outer = o => o.kind === "sph" && o.key !== 0;
        for (const o of order) if (outer(o) && o.z <= 0) o.draw();
        const solids = [];
        const a0 = scene.atoms[0];
        solids.push({ kind: "sphere", c: a0.p, r: a0.r, col: rgbOf(a0.col) });
        for (const b of scene.bonds){
          const A = scene.atoms[b.a], B = scene.atoms[b.b], d = sub(B.p, A.p), L = len(d), u = scl(d, 1 / L);
          const rho = (scene.bondW || BOND_W) * 0.5;
          // from the centre of A to where the bond meets B's surface
          const end = Math.max(0, L - Math.sqrt(Math.max(B.r * B.r - rho * rho, 0)));
          solids.push({ kind: "cyl", a: A.p, u, len: end, rho, col: rgbOf(b.col || COL.bond) });
        }
        glDraw(scene.mesh, solids);
        ctx.drawImage(gl.canvas, 0, 0, W, H);
        for (const o of order) if (outer(o) && o.z > 0) o.draw();
        return;
      }
      if (scene.mesh) meshBits(scene.mesh, bits);
      bits.sort((x, y) => x.z - y.z);
      let bi = 0;
      const bitsTo = z => { for (; bi < bits.length && bits[bi].z < z; bi++) bits[bi].draw(); };
      for (const o of order){ bitsTo(o.z); o.draw(); }
      bitsTo(Infinity);
    }

    // ---------- WebGL layer ----------
    // The surface: the base colour scaled by 0.42 + 0.58 x (diffuse), a
    // highlight towards white, and a fade towards the canvas background with
    // depth. Solid atoms and bonds (uSolid = 1) are shaded as drawSphere and
    // drawCylinder shade them: full colour at a highlight up and to the left,
    // fading towards the background across the rim and with depth. The
    // projection matches projectCam. Each object is placed by uModel (its
    // shape and size), uNmat (the rotation for its normals) and uOff.
    let gl = null, glFailed = false, prog = null, glMesh = null, glBufs = null, glGeo = null;
    const VS = `
      attribute vec3 aPos; attribute vec3 aNrm; attribute float aSide;
      uniform mat3 uRot, uModel, uNmat; uniform vec3 uOff; uniform float uEye, uSx, uSy;
      varying vec3 vN; varying float vZ; varying float vSide;
      void main(){
        vec3 c = uRot * (uModel * aPos + uOff);
        float s = uEye / (uEye - c.z);
        gl_Position = vec4(c.x * s * uSx, c.y * s * uSy, -c.z / (uEye * 2.0), 1.0);
        vN = uRot * (uNmat * aNrm); vZ = c.z; vSide = aSide;
      }`;
    const FS = `
      precision mediump float;
      varying vec3 vN; varying float vZ; varying float vSide;
      uniform vec3 uPos, uNeg, uBg, uLight, uHalf, uSolidCol; uniform float uExt, uSolid, uDepthAt;
      void main(){
        vec3 n = normalize(vN);
        if (uSolid > 0.5){
          float depth = clamp((uExt - uDepthAt) / (2.0 * uExt), 0.0, 1.0);
          float u = min(length(n.xy - vec2(-0.34, 0.38)) / 1.04, 1.0);
          float amt = u <= 0.55 ? depth * 0.45 * u / 0.55
                                : depth * 0.45 + (0.30 + depth * 0.35 - depth * 0.45) * (u - 0.55) / 0.45;
          gl_FragColor = vec4(mix(uSolidCol, uBg, amt), 1.0);
          return;
        }
        float diff = max(0.0, dot(n, uLight));
        float spec = pow(max(0.0, dot(n, uHalf)), 28.0);
        vec3 base = vSide > 0.5 ? uNeg : uPos;
        vec3 col = base * (0.42 + 0.58 * diff);
        col += (1.0 - col) * spec * 0.45;
        float depth = clamp((uExt - vZ) / (2.0 * uExt), 0.0, 1.0);
        col = mix(col, uBg, depth * 0.4);
        gl_FragColor = vec4(col, 1.0);
      }`;
    // unit sphere and unit cylinder (radius 1, from z = 0 to z = 1, no ends:
    // both ends are buried in atoms)
    function glGeometry(){
      if (glGeo) return glGeo;
      const mk = (pos, nrm, idx) => {
        const buf = (t, d) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
        return { pos: buf(gl.ARRAY_BUFFER, new Float32Array(pos)), nrm: buf(gl.ARRAY_BUFFER, new Float32Array(nrm)),
                 side: buf(gl.ARRAY_BUFFER, new Float32Array(pos.length / 3)), idx: buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx)), n: idx.length, type: gl.UNSIGNED_SHORT };
      };
      const sp = [], si = [], NS = 40, NT = 24;
      for (let i = 0; i <= NT; i++) for (let j = 0; j <= NS; j++){
        const th = Math.PI * i / NT, ph = 2 * Math.PI * j / NS;
        sp.push(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph));
      }
      for (let i = 0; i < NT; i++) for (let j = 0; j < NS; j++){ const a = i * (NS + 1) + j, b = a + NS + 1; si.push(a, b, a + 1, a + 1, b, b + 1); }
      const cp = [], cn = [], ci = [], NC = 32;
      for (let j = 0; j <= NC; j++){ const ph = 2 * Math.PI * j / NC, x = Math.cos(ph), y = Math.sin(ph); cp.push(x, y, 0, x, y, 1); cn.push(x, y, 0, x, y, 0); }
      for (let j = 0; j < NC; j++){ const a = 2 * j; ci.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      return (glGeo = { sphere: mk(sp, sp, si), cyl: mk(cp, cn, ci) });
    }
    function glLayer(){
      if (gl) return true;
      if (glFailed) return false;
      try {
        const c = document.createElement("canvas");
        gl = c.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
        if (!gl) throw 0;
        const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
        prog = gl.createProgram();
        gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw gl.getProgramInfoLog(prog);
        gl.getExtension("OES_element_index_uint");
        return true;
      } catch (e){ gl = null; glFailed = true; return false; }
    }
    function glUpload(mesh){
      if (glMesh === mesh) return;
      const nv = mesh.pos.length / 3, vside = new Float32Array(nv);
      for (let t = 0; t < mesh.side.length; t++) for (let k = 0; k < 3; k++) vside[mesh.idx[3 * t + k]] = mesh.side[t];
      const buf = (target, data) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b; };
      if (glBufs) for (const b of Object.values(glBufs)) if (b instanceof WebGLBuffer) gl.deleteBuffer(b);
      const big = nv > 65535;
      glBufs = { pos: buf(gl.ARRAY_BUFFER, mesh.pos), nrm: buf(gl.ARRAY_BUFFER, mesh.nrm), side: buf(gl.ARRAY_BUFFER, vside),
                 idx: buf(gl.ELEMENT_ARRAY_BUFFER, big ? mesh.idx : new Uint16Array(mesh.idx)), n: mesh.idx.length, type: big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
      glMesh = mesh;
    }
    function glDraw(mesh, solids){
      const c = gl.canvas;
      if (c.width !== canvas.width || c.height !== canvas.height){ c.width = canvas.width; c.height = canvas.height; }
      gl.viewport(0, 0, c.width, c.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(prog); glUpload(mesh);
      const at = (name, b, size) => { const l = gl.getAttribLocation(prog, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); };
      at("aPos", glBufs.pos, 3); at("aNrm", glBufs.nrm, 3); at("aSide", glBufs.side, 1);
      const u = n => gl.getUniformLocation(prog, n);
      // uRot maps world to camera; WebGL matrices are column-major, so the rows of ROT go in as columns of its transpose
      gl.uniformMatrix3fv(u("uRot"), false, new Float32Array([ROT[0][0], ROT[1][0], ROT[2][0], ROT[0][1], ROT[1][1], ROT[2][1], ROT[0][2], ROT[1][2], ROT[2][2]]));
      gl.uniform1f(u("uEye"), EYE[2]); gl.uniform1f(u("uSx"), 2 * SCALE / W); gl.uniform1f(u("uSy"), 2 * SCALE / H);
      const c3 = rgb => rgb.map(v => v / 255);
      gl.uniform3fv(u("uPos"), c3(rgbOf(mesh.cols[0]))); gl.uniform3fv(u("uNeg"), c3(rgbOf(mesh.cols[1]))); gl.uniform3fv(u("uBg"), c3(COL.bg));
      gl.uniform3fv(u("uLight"), LIGHT); gl.uniform3fv(u("uHalf"), HALF); gl.uniform1f(u("uExt"), ext);
      const I3 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
      gl.uniformMatrix3fv(u("uModel"), false, I3); gl.uniformMatrix3fv(u("uNmat"), false, I3);
      gl.uniform3fv(u("uOff"), [0, 0, 0]); gl.uniform1f(u("uSolid"), 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, glBufs.idx);
      gl.drawElements(gl.TRIANGLES, glBufs.n, glBufs.type, 0);

      // the central atom and the bonds, clipped against the surface by depth
      const G = glGeometry();
      gl.uniform1f(u("uSolid"), 1);
      for (const s of solids || []){
        const geo = s.kind === "sphere" ? G.sphere : G.cyl;
        at("aPos", geo.pos, 3); at("aNrm", geo.nrm, 3); at("aSide", geo.side, 1);
        let model, nmat, off, mid;
        if (s.kind === "sphere"){
          model = [s.r, 0, 0, 0, s.r, 0, 0, 0, s.r]; nmat = I3; off = s.c; mid = s.c;
        } else {
          // columns: two directions across the bond, then along it
          const e1 = norm(cross(s.u, Math.abs(s.u[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0])), e2 = cross(s.u, e1);
          model = [...scl(e1, s.rho), ...scl(e2, s.rho), ...scl(s.u, s.len)];
          nmat = [...e1, ...e2, ...s.u]; off = s.a; mid = add(s.a, scl(s.u, s.len / 2));
        }
        gl.uniformMatrix3fv(u("uModel"), false, new Float32Array(model));
        gl.uniformMatrix3fv(u("uNmat"), false, new Float32Array(nmat));
        gl.uniform3fv(u("uOff"), off);
        gl.uniform1f(u("uDepthAt"), toCam(mid)[2]);
        gl.uniform3fv(u("uSolidCol"), c3(s.col));
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, geo.idx);
        gl.drawElements(gl.TRIANGLES, geo.n, geo.type, 0);
      }
    }

    canvas.style.touchAction = "pan-y";
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", e => { last = { x: e.clientX, y: e.clientY }; spin = false; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; });
    canvas.addEventListener("pointermove", e => {
      if (!last) return;
      turnView((e.clientX - last.x) * 0.010, (e.clientY - last.y) * 0.010);
      last = { x: e.clientX, y: e.clientY };
      // several pointer events can arrive per frame; draw once per frame
      if (!pending){ pending = true; requestAnimationFrame(() => { pending = false; draw(); }); }
    });
    let pending = false;
    const up = () => { last = null; canvas.style.cursor = "grab"; };
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    readColours();
    new MutationObserver(() => { readColours(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return {
      set(s){ scene = s; draw(); },
      draw,
      step(dt){
        if (!spin || last) return false;
        const a = dt * 0.3, ca = Math.cos(a), sa = Math.sin(a);
        // turn about the world's vertical axis, so the model spins upright
        ROT = ROT.map(r => [r[0] * ca - r[2] * sa, r[1], r[0] * sa + r[2] * ca]);
        return true;
      }
    };
  }

  // The surfaces f = +iso and f = -iso of a function of position, by
  // marching tetrahedra over an n x n x n grid spanning -range to +range.
  //
  // Marching tetrahedra leaves many thin, uneven triangles, which show as
  // facets however finely they are shaded. So the triangles share their
  // vertices (each lies on one grid edge, which identifies it), the mesh is
  // relaxed a few times by moving each vertex towards the average of its
  // neighbours, and every vertex is then pulled back onto the true surface by
  // Newton steps along the gradient. That evens out the triangles without
  // changing the shape. Each vertex gets the exact outward normal from the
  // gradient of f (f falls outwards on the positive surface, rises on the
  // negative one), which the renderer shades smoothly.
  //
  // Returns { pos, nrm: Float32Array of 3 per vertex, idx: Uint32Array of 3
  // per triangle, side: per triangle, 0 for positive and 1 for negative }.
  const TETS = [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]];
  const CORNER = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  function isosurface(f, range, n, iso, opts){
    const relax = (opts && opts.relax) ?? 4;
    const h = 2 * range / (n - 1), V = new Float32Array(n * n * n);
    const pos = (i, j, k) => [-range + i * h, -range + j * h, -range + k * h];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) V[(i * n + j) * n + k] = f(pos(i, j, k));
    const e = h * 0.1;
    const grad = p => [(f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]])) / (2 * e),
                       (f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]])) / (2 * e),
                       (f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])) / (2 * e)];
    const verts = [], vsgn = [], key = new Map(), idx = [], side = [];
    const vertex = (ga, gb, pa, pb, Fa, Fb, sgn) => {
      const k = (ga < gb ? ga + "," + gb : gb + "," + ga) + (sgn > 0 ? "+" : "-");
      let v = key.get(k);
      if (v === undefined){
        const s = Fa / (Fa - Fb);
        v = verts.length; verts.push(add(pa, scl(sub(pb, pa), s))); vsgn.push(sgn); key.set(k, v);
      }
      return v;
    };
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) for (let k = 0; k < n - 1; k++){
      const gi = CORNER.map(c => ((i + c[0]) * n + j + c[1]) * n + k + c[2]);
      const cv = gi.map(g => V[g]);
      if (Math.max(...cv) < iso && Math.min(...cv) > -iso) continue;
      const cp = CORNER.map(c => pos(i + c[0], j + c[1], k + c[2]));
      for (const sgn of [1, -1]){
        const F = cv.map(v => sgn * v - iso);
        const cut = (a, b) => vertex(gi[a], gi[b], cp[a], cp[b], F[a], F[b], sgn);
        const tri = (a, b, c) => { if (a !== b && b !== c && a !== c){ idx.push(a, b, c); side.push(sgn > 0 ? 0 : 1); } };
        for (const t of TETS){
          const ins = t.filter(c => F[c] > 0), outs = t.filter(c => F[c] <= 0);
          if (!ins.length || !outs.length) continue;
          if (ins.length === 1) tri(...outs.map(o => cut(ins[0], o)));
          else if (ins.length === 3) tri(...ins.map(o => cut(outs[0], o)));
          else {
            const p1 = cut(ins[0], outs[0]), p2 = cut(ins[0], outs[1]), p3 = cut(ins[1], outs[1]), p4 = cut(ins[1], outs[0]);
            tri(p1, p2, p3); tri(p1, p3, p4);
          }
        }
      }
    }
    // neighbours of each vertex, from the triangles
    const nb = verts.map(() => new Set());
    for (let t = 0; t < idx.length; t += 3){
      const a = idx[t], b = idx[t + 1], c = idx[t + 2];
      nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b);
    }
    const project = (p, sgn) => {
      for (let s = 0; s < 3; s++){
        const F = sgn * f(p) - iso, g = scl(grad(p), sgn), g2 = dot(g, g);
        if (g2 < 1e-12) break;
        p = sub(p, scl(g, F / g2));
      }
      return p;
    };
    let P = verts;
    for (let r = 0; r < relax; r++){
      P = P.map((p, v) => {
        if (!nb[v].size) return p;
        let m = [0, 0, 0];
        for (const u of nb[v]) m = add(m, P[u]);
        m = scl(m, 1 / nb[v].size);
        return project(add(p, scl(sub(m, p), 0.5)), vsgn[v]);
      });
    }
    const posA = new Float32Array(P.length * 3), nrmA = new Float32Array(P.length * 3);
    P.forEach((p, v) => {
      const nn = norm(scl(grad(p), -vsgn[v]));
      posA.set(p, 3 * v); nrmA.set(nn, 3 * v);
    });
    return { pos: posA, nrm: nrmA, idx: new Uint32Array(idx), side };
  }

  window.BallStick = { create, isosurface };
})();
