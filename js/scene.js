(function () {
  var cv = document.getElementById('world'); if (!cv || !window.THREE) return;
  var T = THREE, renderer;
  try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { return; }
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.NoToneMapping;
  var BG = 0xeef2f5, SP = 130, N = 5;
  var C = { w: 0xf5f7fa, g: 0xe1e6ec, g2: 0xcfd6df, br: 0x0a2a82, bl: 0x1f6fe0, dk: 0x232d3b, teal: 0x3fb7a8, grn: 0x7cc4a4, wood: 0xc79a68, wood2: 0xb78555, red: 0xc2402b, glass: 0x9fd8ee, yel: 0xf0b43c, org: 0xe8872b };
  var CONT = [0x1f5fa8, 0xc2402b, 0xdfe5ec, 0x2a8a6a, 0xd9a21c, 0x7b8794, 0x144a7a, 0xe8872b];
  var scene = new T.Scene(), bgc = new T.Color(BG).convertSRGBToLinear(); scene.background = bgc; scene.fog = new T.Fog(bgc, 420, 950);
  var cam = new T.PerspectiveCamera(22, 1, 10, 2500);
  scene.add(new T.HemisphereLight(0xffffff, 0x9fb0c4, .22));
  var sun = new T.DirectionalLight(0xfff4e6, .95); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  var sc = sun.shadow.camera; sc.left = -120; sc.right = 120; sc.top = 120; sc.bottom = -120; sc.near = 1; sc.far = 700; sun.shadow.bias = -.0004; sun.shadow.normalBias = .9; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  (function () { var pm = new T.PMREMGenerator(renderer), es = new T.Scene(), sg = new T.SphereGeometry(60, 32, 16), pa = sg.attributes.position, cols = [], c = new T.Color();
    for (var i = 0; i < pa.count; i++) { var t = Math.max(0, Math.min(1, (pa.getY(i) / 60 + .25) / 1.25)); t = t * t * (3 - 2 * t); c.setRGB(.30 + .5 * t, .34 + .52 * t, .40 + .58 * t); cols.push(c.r, c.g, c.b); }
    sg.setAttribute('color', new T.Float32BufferAttribute(cols, 3)); es.add(new T.Mesh(sg, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    var bx = new T.Mesh(new T.PlaneGeometry(50, 26), new T.MeshBasicMaterial({ color: new T.Color(5, 5, 5), side: T.DoubleSide })); bx.position.set(-28, 38, 30); bx.lookAt(0, 0, 0); es.add(bx);
    scene.environment = pm.fromScene(es, .03).texture; })();

  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var mats = {}, UB = new T.BoxGeometry(1, 1, 1), UC = new T.ConeGeometry(1, 1, 7), UY = new T.CylinderGeometry(1, 1, 1, 18), US = new T.SphereGeometry(1, 14, 10), UI = new T.IcosahedronGeometry(1, 1);
  var PAINT = { roughness: .42, metalness: .2, clearcoat: .55, clearcoatRoughness: .28, envMapIntensity: .9 }, GLASS = { roughness: .04, metalness: .92, envMapIntensity: 2.4 }, CHROME = { roughness: .18, metalness: .95, envMapIntensity: 1.5 }, LAMP = { emissive: 0xfff2c0, roughness: .2 };
  function M(c, o) { var k = c + (o ? JSON.stringify(o) : ''); if (!mats[k]) { var p = Object.assign({ roughness: .8, metalness: 0 }, o || {}); p.color = new T.Color(c).convertSRGBToLinear(); if (p.emissive) p.emissive = new T.Color(p.emissive).convertSRGBToLinear(); mats[k] = p.clearcoat !== undefined ? new T.MeshPhysicalMaterial(p) : new T.MeshStandardMaterial(p); } return mats[k]; }
  function mesh(g, geo, m, x, y, z, sx, sy, sz) { var o = new T.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function B(g, w, h, d, c, x, y, z, o) { return mesh(g, UB, M(c, o), x, y + h / 2, z, w, h, d); }
  function Y(g, r, h, c, x, y, z, ax, mo) { var o = mesh(g, UY, M(c, mo), x, y, z, r, h, r); if (ax === 'z') o.rotation.x = Math.PI / 2; if (ax === 'x') o.rotation.z = Math.PI / 2; return o; }
  function sph(g, r, c, x, y, z, sy) { return mesh(g, US, M(c), x, y, z, r, r * (sy || 1), r); }
  function tree(g, x, y, z, s) { s = s || 1; var r = rnd(), c = r > .5 ? C.teal : C.grn;
    if (r < .3) { mesh(g, UY, M(0x7a5a3a), x, y + 1.2 * s, z, .3 * s, 2.4 * s, .3 * s); mesh(g, UI, M(0x6fbf86), x, y + 3.6 * s, z, 2.1 * s, 1.9 * s, 2.1 * s); mesh(g, UI, M(0x86cf9a), x + .6 * s, y + 4.3 * s, z + .3 * s, 1.3 * s, 1.2 * s, 1.3 * s); return; }
    mesh(g, UY, M(0x7a5a3a), x, y + .6 * s, z, .35 * s, 1.2 * s, .35 * s); mesh(g, UC, M(c), x, y + 2.6 * s, z, 2.2 * s, 3.6 * s, 2.2 * s); mesh(g, UC, M(c), x, y + 4.4 * s, z, 1.7 * s, 3.2 * s, 1.7 * s); mesh(g, UC, M(c), x, y + 6 * s, z, 1.1 * s, 2.6 * s, 1.1 * s); }
  function sign(g, txt, w, h, x, y, z, bg) { var c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); var q = c.getContext('2d');
    q.fillStyle = bg || '#002078'; q.fillRect(0, 0, c.width, c.height); q.fillStyle = '#fff'; q.font = '700 ' + (c.height * .5) + 'px "Space Grotesk",Arial,sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(txt, c.width / 2, c.height / 2 + 4);
    var tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 8;
    onLogo(function () { q.fillStyle = '#fff'; q.fillRect(0, 0, c.width, c.height); var lh = c.height * .84, lw = lh * LOGOIMG.width / LOGOIMG.height; q.drawImage(LOGOIMG, (c.width - lw) / 2, (c.height - lh) / 2, lw, lh); tx.needsUpdate = true; });
    var p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx, toneMapped: false })); p.position.set(x, y, z); g.add(p); }
  var anim = [], ROADCURVE;
  var LOGOIMG = new Image(), LOGOREADY = false, LOGOCB = [];
  LOGOIMG.onload = function () { LOGOREADY = true; LOGOCB.forEach(function (f) { try { f(); } catch (e) {} }); };
  LOGOIMG.src = 'img/logo-ma.png';
  function onLogo(f) { if (LOGOREADY) { try { f(); } catch (e) {} } else LOGOCB.push(f); }
  function rrect(q, x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); }

  // ---------- procedural textures ----------
  function noiseTex(base, spk, grid) { var c = document.createElement('canvas'); c.width = c.height = 256; var q = c.getContext('2d'); q.fillStyle = base; q.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 6000; i++) { q.fillStyle = spk[(rnd() * spk.length) | 0]; q.globalAlpha = .25 + rnd() * .35; q.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 2, 1 + rnd() * 2); } q.globalAlpha = 1;
    if (grid) { q.strokeStyle = 'rgba(0,0,0,.2)'; q.lineWidth = 2; q.strokeRect(0, 0, 256, 256); q.beginPath(); q.moveTo(128, 0); q.lineTo(128, 256); q.moveTo(0, 128); q.lineTo(256, 128); q.stroke(); }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }
  var TEX = { asph: noiseTex('#58616d', ['#7b8591', '#434b55', '#6a7480']), conc: noiseTex('#c4ccd5', ['#d9dfe6', '#aab3bd'], true), gravel: noiseTex('#8f8c86', ['#b0aca4', '#6d6a65', '#a39f97']), grass: noiseTex('#a6c9a4', ['#93b891', '#b9d8b5', '#86ad84']) };
  function slab(g, w, h, d, x, y, z, type, tile) { var tx = TEX[type].clone(); tx.needsUpdate = true; tx.repeat.set(w / (tile || 20), d / (tile || 20));
    var top = new T.MeshStandardMaterial({ map: tx, roughness: .92 }), side = M(type === 'asph' ? 0x4a525c : type === 'grass' ? 0x7ab083 : 0xaab3bd), m = new T.Mesh(UB, [side, side, top, side, side, side]);
    m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); m.receiveShadow = true; g.add(m); return m; }
  var ribBase = (function () { var c = document.createElement('canvas'); c.width = 128; c.height = 32; var q = c.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, 128, 32);
    for (var x = 0; x < 128; x += 8) { q.fillStyle = 'rgba(0,0,0,.3)'; q.fillRect(x, 0, 3, 32); q.fillStyle = 'rgba(255,255,255,.5)'; q.fillRect(x + 3, 0, 2, 32); }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; })();
  var ribs = {}; function ribTex(len) { if (!ribs[len]) { var t = ribBase.clone(); t.needsUpdate = true; t.repeat.set(len / 8, 1); ribs[len] = t; } return ribs[len]; }
  var cm = {}, CT = {}, BRANDS = ['ATIKA LINE', 'KARACHI SEA', 'GLOBAL CARGO', 'PAK FREIGHT', 'INDUS LOGISTICS', 'MA CARGO'];
  function contTex(c, len, v) { var k = c + '_' + len + '_' + v; if (CT[k]) return CT[k]; var W2 = len > 9 ? 768 : 384, H2 = 164, c2 = document.createElement('canvas'); c2.width = W2; c2.height = H2; var q = c2.getContext('2d'), col = new T.Color(c);
    q.fillStyle = '#' + col.getHexString(); q.fillRect(0, 0, W2, H2);
    for (var x = 6; x < W2 - 6; x += 9) { q.fillStyle = 'rgba(0,0,0,.2)'; q.fillRect(x, 10, 3, H2 - 20); q.fillStyle = 'rgba(255,255,255,.14)'; q.fillRect(x + 3, 10, 2, H2 - 20); }
    q.fillStyle = 'rgba(0,0,0,.35)'; q.fillRect(0, 0, W2, 10); q.fillRect(0, H2 - 10, W2, 10); q.fillRect(0, 0, 12, H2); q.fillRect(W2 - 12, 0, 12, H2);
    var lum = col.r * .3 + col.g * .59 + col.b * .11; q.fillStyle = lum > .55 ? '#002078' : '#ffffff'; q.textAlign = 'center'; q.font = '700 ' + (len > 9 ? 40 : 30) + 'px Arial,sans-serif'; q.fillText(BRANDS[(v * 2 + (c % 5)) % 6], W2 / 2, H2 / 2 + 6);
    q.textAlign = 'left'; q.font = '600 12px monospace'; q.fillText('MATU ' + (100000 + ((c + v * 7919) % 899999)) + ' 7', 20, 32); q.fillText('22G1', 20, H2 - 22);
    for (var i = 0; i < 14; i++) { q.fillStyle = 'rgba(' + (120 + rnd() * 40 | 0) + ',70,30,' + (.08 + rnd() * .14) + ')'; q.fillRect(14 + rnd() * (W2 - 30), 10, 2 + rnd() * 5, 20 + rnd() * (H2 - 40)); }
    for (i = 0; i < 160; i++) { q.fillStyle = 'rgba(0,0,0,' + rnd() * .1 + ')'; q.fillRect(rnd() * W2, rnd() * H2, 1 + rnd() * 3, 1 + rnd() * 3); }
    var t = new T.CanvasTexture(c2); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return (CT[k] = t); }
  function contMat(c, len, v) { var k = c + '_' + len + '_' + v; if (!cm[k]) { var side = new T.MeshStandardMaterial({ map: contTex(c, len, v), roughness: .62, metalness: .25, envMapIntensity: .7 }), end = M(c, { roughness: .65, metalness: .2 }); cm[k] = [end, end, end, end, side, side]; } return cm[k]; }
  function container(g, x, y, z, c, len, ry) { len = len || 6.2; var v = Math.abs((x * 3 + y * 7 + z * 5) | 0) % 2, o = mesh(g, UB, contMat(c, len, v), x, y + 1.3, z, len, 2.6, 2.5); if (ry) o.rotation.y = ry; return o; }
  var VEH = [], GID = 0;
  function reg(o, pts, grp) { VEH.push({ o: o, pts: pts, grp: grp || ++GID }); }
  function merge(g) { var bk = {}, list = []; g.children.slice().forEach(function (c) { if (c.isMesh && !c.isInstancedMesh && !Array.isArray(c.material) && !c.material.vertexColors && !c.geometry.attributes.color && c.geometry.attributes.uv && c.geometry.attributes.normal) { c.updateMatrix(); var ge = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); ge.applyMatrix4(c.matrix); var k = c.material.uuid; (bk[k] = bk[k] || { m: c.material, g: [] }).g.push(ge); list.push(c); } });
    list.forEach(function (c) { g.remove(c); });
    Object.keys(bk).forEach(function (k) { var b = bk[k], n = 0, i; b.g.forEach(function (ge) { n += ge.attributes.position.count; }); var P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), o = 0;
      b.g.forEach(function (ge) { P.set(ge.attributes.position.array, o * 3); N.set(ge.attributes.normal.array, o * 3); U.set(ge.attributes.uv.array, o * 2); o += ge.attributes.position.count; });
      var mg = new T.BufferGeometry(); mg.setAttribute('position', new T.BufferAttribute(P, 3)); mg.setAttribute('normal', new T.BufferAttribute(N, 3)); mg.setAttribute('uv', new T.BufferAttribute(U, 2));
      var m = new T.Mesh(mg, b.m); m.castShadow = m.receiveShadow = true; g.add(m); }); }
  var RM = {}; function ribM(c, len) { var k = c + '_r_' + len; return RM[k] || (RM[k] = new T.MeshStandardMaterial({ color: new T.Color(c).convertSRGBToLinear(), map: ribTex(len), roughness: .7 })); }
  function ribbed(g, w, h, d, x, y, z, c) { var mx = ribM(c, d), mz = ribM(c, w), p = M(c), o = new T.Mesh(UB, [mx, mx, p, p, mz, mz]); o.scale.set(w, h, d); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function waterNormal() { var n = 256, c = document.createElement('canvas'); c.width = c.height = n; var q = c.getContext('2d'), im = q.createImageData(n, n),
      h = function (x, y) { var a = x / n * Math.PI * 2, b = y / n * Math.PI * 2; return Math.sin(a * 3 + Math.sin(b * 2) * 1.5) + Math.sin(b * 4 + a) * .7 + Math.sin((a + b) * 6) * .35 + Math.sin((a - b * 2) * 9) * .15; };
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var dx = h(x + 1, y) - h(x - 1, y), dy = h(x, y + 1) - h(x, y - 1), l = Math.sqrt(dx * dx * .6 + dy * dy * .6 + 1), i = (y * n + x) * 4;
        im.data[i] = (-dx * .8 / l * .5 + .5) * 255; im.data[i + 1] = (-dy * .8 / l * .5 + .5) * 255; im.data[i + 2] = (1 / l * .5 + .5) * 255; im.data[i + 3] = 255; }
    q.putImageData(im, 0, 0); var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(9, 9); return t; }
  function planeTex(w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }

  // ---------- small props ----------
  function person(g, x, z, vest, mv) { var p = new T.Group(); Y(p, .34, 1.5, 0x2b3442, 0, .75, 0); Y(p, .38, 1.0, vest, 0, 1.9, 0); sph(p, .3, 0xe0b48f, 0, 2.7, 0); Y(p, .34, .18, C.w, 0, 2.9, 0); p.scale.set(.8, .8, .8); p.position.set(x, 0, z); g.add(p);
    if (mv) anim.push(function (t) { var s = Math.sin(t * mv[1] + mv[2]); p.position.x = x + s * mv[0]; p.rotation.y = Math.cos(t * mv[1] + mv[2]) > 0 ? Math.PI / 2 : -Math.PI / 2; }); return p; }
  function car(g, x, y, z, col, ry) { var c = new T.Group(); B(c, 4.4, .85, 1.9, col, 0, .35, 0, PAINT); B(c, 2.3, .8, 1.7, 0x1b2430, -.2, 1.2, 0, GLASS); B(c, 2.4, .12, 1.8, col, -.2, 2.0, 0, PAINT); B(c, .1, .3, .5, 0xfff6d6, 2.2, .7, .6, LAMP); B(c, .1, .3, .5, 0xfff6d6, 2.2, .7, -.6, LAMP);
    [[1.4, .95], [1.4, -.95], [-1.4, .95], [-1.4, -.95]].forEach(function (w) { Y(c, .45, .3, 0x15191f, w[0], .45, w[1], 'z'); }); c.position.set(x, y, z); c.rotation.y = ry || 0; g.add(c); return c; }
  function lamp(g, x, z, rot) { Y(g, .12, 7, 0x59636f, x, 3.5, z); var h = B(g, 1.8, .25, .6, 0x59636f, x + .8, 6.9, z); B(g, .6, .1, .4, 0xfff2c0, x + 1.4, 6.8, z, LAMP); }
  function dashes(g, x0, x1, z, y, step, len) { for (var x = x0; x < x1; x += step) B(g, len, .04, .35, C.w, x, y, z); }
  function forklift(col) { var f = new T.Group(); B(f, 3.2, 1.3, 1.9, col, -.6, .5, 0, PAINT); B(f, 1.1, 1.4, 1.9, C.dk, -2.4, .5, 0); B(f, 1.6, .2, 1.6, C.dk, -.3, 2.8, 0);
    [[.4, .8], [.4, -.8], [-1.2, .8], [-1.2, -.8]].forEach(function (p) { B(f, .12, 1.0, .12, C.dk, p[0], 1.8, p[1]); }); B(f, .4, 4.3, 1.5, C.dk, 1.5, .4, 0); B(f, 2.0, .18, .35, C.dk, 2.6, .55, .55); B(f, 2.0, .18, .35, C.dk, 2.6, .55, -.55);
    B(f, 1.6, 1.3, 1.3, C.wood, 2.6, .75, 0); B(f, .8, .6, .8, 0x1b2430, -.4, 1.8, 0); [[.4, .9], [.4, -.9], [-1.8, .9], [-1.8, -.9]].forEach(function (p) { Y(f, .5, .4, 0x15191f, p[0], .5, p[1], 'z'); }); return f; }

  // ---------- vehicles ----------
  var TXS = {};
  function sideTex(body, ink) { var k = body + ink; if (TXS[k]) return TXS[k]; var c = document.createElement('canvas'); c.width = 1024; c.height = 256; var q = c.getContext('2d');
    q.fillStyle = body; q.fillRect(0, 0, 1024, 256);
    for (var x = 0; x < 1024; x += 16) { q.fillStyle = 'rgba(0,0,0,.13)'; q.fillRect(x, 0, 4, 256); q.fillStyle = 'rgba(255,255,255,.16)'; q.fillRect(x + 4, 0, 2, 256); }
    q.fillStyle = ink; q.textAlign = 'center'; q.font = '700 84px "Space Grotesk",Arial,sans-serif'; q.fillText('MARYAM ATIKA & CO', 512, 118); q.font = '600 34px "Space Grotesk",Arial,sans-serif'; q.fillText('FREIGHT FORWARDING  |  KARACHI', 512, 176);
    q.fillRect(60, 206, 904, 6);
    var gr = q.createLinearGradient(0, 150, 0, 256); gr.addColorStop(0, 'rgba(70,55,40,0)'); gr.addColorStop(1, 'rgba(70,55,40,.42)'); q.fillStyle = gr; q.fillRect(0, 150, 1024, 106);
    for (var i = 0; i < 40; i++) { q.fillStyle = 'rgba(60,50,40,' + (.04 + rnd() * .09) + ')'; q.fillRect(rnd() * 1024, 0, 2 + rnd() * 6, 60 + rnd() * 190); }
    for (i = 0; i < 400; i++) { q.fillStyle = 'rgba(0,0,0,' + rnd() * .1 + ')'; q.fillRect(rnd() * 1024, rnd() * 256, 1 + rnd() * 3, 1 + rnd() * 3); }
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    onLogo(function () { q.fillStyle = '#f7f9fc'; rrect(q, 36, 22, 952, 212, 20); q.fill(); q.strokeStyle = 'rgba(0,0,0,.12)'; q.lineWidth = 3; q.stroke(); var lh = 190, lw = lh * LOGOIMG.width / LOGOIMG.height; q.drawImage(LOGOIMG, (1024 - lw) / 2, 33, lw, lh); t.needsUpdate = true; });
    return (TXS[k] = t); }
  var RBC = {};
  function rbGeo(w, h, d, b) { var k = [w, h, d, b].join('|'); if (RBC[k]) return RBC[k]; var iw = w - 2 * b, ih = h - 2 * b, r = Math.min(iw, ih) * .12, s = new T.Shape();
    s.moveTo(-iw / 2 + r, -ih / 2); s.lineTo(iw / 2 - r, -ih / 2); s.quadraticCurveTo(iw / 2, -ih / 2, iw / 2, -ih / 2 + r); s.lineTo(iw / 2, ih / 2 - r); s.quadraticCurveTo(iw / 2, ih / 2, iw / 2 - r, ih / 2); s.lineTo(-iw / 2 + r, ih / 2); s.quadraticCurveTo(-iw / 2, ih / 2, -iw / 2, ih / 2 - r); s.lineTo(-iw / 2, -ih / 2 + r); s.quadraticCurveTo(-iw / 2, -ih / 2, -iw / 2 + r, -ih / 2);
    var ge = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 }); ge.translate(0, 0, -(d - 2 * b) / 2); return (RBC[k] = ge); }
  function RBx(g, w, h, d, c, x, y, z, o, b) { var m = new T.Mesh(rbGeo(w, h, d, b || .12), M(c, o)); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
  function profGeo(pts, depth, b) { var s = new T.Shape(); pts.forEach(function (p, i) { i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]); }); s.closePath();
    var ge = new T.ExtrudeGeometry(s, { depth: depth - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3 }); ge.translate(0, 0, -(depth - 2 * b) / 2); return ge; }
  var BLOBT = (function () { var c = document.createElement('canvas'); c.width = c.height = 64; var q = c.getContext('2d'), gr = q.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  function blob(g, x, y, z, w, d, op) { var m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: BLOBT, transparent: true, opacity: op || .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); }
  function wheel(p, x, z, rad) { rad = rad || .82; Y(p, rad, .6, 0x16191e, x, rad, z, 'z', { roughness: .95 }); Y(p, rad * .62, .62, 0xcfd6df, x, rad, z, 'z', { roughness: .3, metalness: .85, envMapIntensity: 1 }); Y(p, rad * .22, .66, C.dk, x, rad, z, 'z'); }
  function truck(col, trail) { var g = new T.Group(), ta = new T.Group(), tl = new T.Group(), body = trail || C.w, dk = C.dk, hex = '#' + ('000000' + body.toString(16)).slice(-6), AMB = { emissive: 0xf0a030, roughness: .3 };
    g.add(ta, tl); g.tractor = ta; g.trailer = tl;
    B(ta, 7.8, .55, 1.9, dk, 2.4, .85, 0);
    var cab = new T.Mesh(profGeo([[1.45, 1.2], [5.25, 1.2], [5.25, 1.9], [5.1, 3.0], [4.6, 4.95], [2.4, 5.0], [1.6, 4.7], [1.45, 4.2]], 2.5, .16), M(col, PAINT)); cab.castShadow = cab.receiveShadow = true; ta.add(cab);
    var ws = new T.Group(), wp = new T.Mesh(new T.PlaneGeometry(2.2, 2.05), M(0x38506e, GLASS)); wp.rotation.y = Math.PI / 2; ws.add(wp); ws.position.set(5.08, 4.0, 0); ws.rotation.z = .25; ta.add(ws);
    [1, -1].forEach(function (sd) { B(ta, 2.3, 1.3, .06, 0x38506e, 3.4, 3.0, sd * 1.43, GLASS); B(ta, .04, 2.5, .04, dk, 2.85, 1.3, sd * 1.43); B(ta, .28, .08, .06, C.w, 3.75, 2.45, sd * 1.44, CHROME);
      B(ta, .14, .36, .6, 0xfff6d6, 5.4, 1.95, sd * .95, LAMP); B(ta, .12, .22, .25, 0xf0a030, 5.4, 1.95, sd * 1.2, AMB); B(ta, .08, .08, .5, dk, 4.5, 3.85, sd * 1.5); B(ta, .12, 1.0, .35, dk, 4.5, 3.35, sd * 1.75);
      Y(ta, .12, 3.4, 0xcfd6df, 1.15, 3.7, sd * 1.2, null, CHROME); Y(ta, .5, 2.8, 0xaeb8c4, 3.0, .95, sd * 1.5, 'x', { roughness: .3, metalness: .85, envMapIntensity: 1.1 }); B(ta, 3.4, .1, .8, dk, .9, 1.72, sd * 1.55); B(ta, 2.0, .14, .75, col, 4.0, 1.75, sd * 1.3, PAINT); });
    RBx(ta, 2.6, 1.15, 2.3, C.w, 2.7, 5.0, 0, PAINT, .15); B(ta, .6, .18, 2.6, dk, 4.85, 4.85, 0);
    B(ta, .1, 1.05, 1.85, 0x11161c, 5.5, 1.1, 0); for (var i = 0; i < 4; i++) B(ta, .12, .05, 1.8, C.w, 5.55, 1.28 + i * .22, 0, CHROME); B(ta, .12, .3, .3, C.w, 5.56, 2.3, 0, CHROME);
    B(ta, .5, .55, 2.7, 0x2a323d, 5.65, .7, 0); B(ta, .52, .1, 2.7, C.w, 5.66, 1.25, 0, CHROME); B(ta, .05, .4, 1.1, C.w, 5.92, .85, 0); B(ta, 1.7, .2, 1.7, dk, 0, 1.4, 0);
    [1.3, -1.3].forEach(function (z) { wheel(ta, 4.0, z); }); [1.25, -1.25, 1.9, -1.9].forEach(function (z) { wheel(ta, .9, z); wheel(ta, -.5, z); }); B(ta, .4, .4, 2.9, dk, 4.0, .6, 0); B(ta, .4, .4, 2.9, dk, .2, .6, 0);
    RBx(tl, 11, 3.2, 2.5, body, -4.5, 1.4, 0, PAINT, .12);
    var tx = sideTex(hex, body === C.w ? '#002078' : '#ffffff');
    [1, -1].forEach(function (sd) { var p = new T.Mesh(new T.PlaneGeometry(10.8, 2.7), new T.MeshStandardMaterial({ map: tx, roughness: .6, metalness: .15 })); p.position.set(-4.5, 3.0, sd * 1.27); p.rotation.y = sd > 0 ? 0 : Math.PI; p.receiveShadow = true; tl.add(p);
      B(tl, .06, 1.0, .5, 0xd02b2b, -10.05, 1.4, sd * 1.0, { emissive: 0xc01818, roughness: .3 }); B(tl, .05, .9, .8, dk, -8.5, .5, sd * 1.55); B(tl, .25, 1.0, .25, dk, -1.8, .4, sd * .8); B(tl, 3.0, .1, .8, dk, -6.9, 1.75, sd * 1.6); B(tl, 5, .5, .05, dk, -3.0, .9, sd * 1.3);
      for (var m = 0; m < 4; m++) B(tl, .2, .12, .06, 0xf0a030, -9 + m * 3, 1.6, sd * 1.27, AMB); });
    B(tl, .08, 3.0, 2.3, C.g2, -10.06, 1.5, 0); [-.9, -.3, .3, .9].forEach(function (z) { Y(tl, .05, 2.9, 0xcfd6df, -10.13, 3.0, z, null, CHROME); });
    B(tl, 10.2, .5, 1.9, dk, -4.9, .85, 0); B(tl, .15, .3, 2.4, dk, -10.3, .95, 0); [1.25, -1.25, 1.9, -1.9].forEach(function (z) { wheel(tl, -7.6, z); wheel(tl, -6.2, z); });
    blob(ta, 2.4, -.21, 0, 9, 4.4, .5); blob(tl, -4.5, -.21, 0, 13, 4.4, .5);
    g.parts = [[ta, [[3.8, 0, 2], [1, 0, 2]]], [tl, [[-2, 0, 2], [-5, 0, 2], [-8, 0, 2]]]]; return g; }
  function lane(g, z, dir, sp, list, L) { L = L || 150; var d = { transparent: true, opacity: .22, depthWrite: false }; B(g, SP, .02, .9, 0x1b2027, 0, .25, z + 1.25, d); B(g, SP, .02, .9, 0x1b2027, 0, .25, z - 1.25, d);
    list.forEach(function (o) { var t = truck(o[0], o[1]); t.position.set(0, .25, z); if (dir < 0) t.rotation.y = Math.PI; g.add(t); var id = ++GID; t.parts.forEach(function (p) { reg(t, p[1], id); });
      anim.push(function (tm) { var u = (tm * sp + o[2]) % L, x = (dir > 0 ? u : L - u) - L / 2; t.position.x = x; t.visible = Math.abs(x) < 66; }); }); }
  function van(col) { var v = new T.Group(); B(v, 8, 3.6, 3, col, -1.5, .7, 0, PAINT); B(v, 2.6, 2.6, 3, col, 3.7, .7, 0, PAINT); B(v, .1, 1.2, 2.6, C.dk, 5.0, 2.2, 0, GLASS); B(v, .1, .4, .5, 0xfff6d6, 5.0, 1.0, .9, LAMP); B(v, .1, .4, .5, 0xfff6d6, 5.0, 1.0, -.9, LAMP);
    [1, -1].forEach(function (sd) { B(v, 7.9, .7, .06, C.br, -1.5, 1.4, sd * 1.53); }); [[3.7, 1.55], [3.7, -1.55], [-4, 1.55], [-4, -1.55]].forEach(function (w) { Y(v, .75, .55, 0x15191f, w[0], .75, w[1], 'z'); Y(v, .4, .57, 0xcfd6df, w[0], .75, w[1], 'z'); }); blob(v, 0, .04, 0, 11, 4.4, .45); return v; }
  var FT = {}, UY32 = new T.CylinderGeometry(1, 1, 1, 32, 1, true);
  function fuseTex(col) { if (FT[col]) return FT[col]; var hex = '#' + ('000000' + col.toString(16)).slice(-6), t = planeTex(512, 1024, function (q, w, h) {
      var Vy = function (v) { return h * (1 - v); }; q.fillStyle = '#f2f4f7'; q.fillRect(0, 0, w, h);
      var gr = q.createLinearGradient(w * .55, 0, w * .95, 0); gr.addColorStop(0, 'rgba(120,130,145,0)'); gr.addColorStop(.5, 'rgba(120,130,145,.55)'); gr.addColorStop(1, 'rgba(120,130,145,0)'); q.fillStyle = gr; q.fillRect(w * .55, 0, w * .4, h);
      q.fillStyle = hex; [.965, .465].forEach(function (u) { q.fillRect(u * w - 11, Vy(.97), 22, Vy(.05) - Vy(.97)); });
      q.strokeStyle = 'rgba(0,0,0,.13)'; q.lineWidth = 1.4; for (var y = 60; y < h; y += 83) { q.beginPath(); q.moveTo(0, y); q.lineTo(w, y); q.stroke(); } for (var x = 40; x < w; x += 96) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, h); q.stroke(); }
      [.03, .53].forEach(function (u) { q.fillStyle = '#18202b'; for (var v = .17; v < .86; v += .042) q.fillRect(u * w - 10, Vy(v) - 12, 20, 24); q.fillRect(u * w - 12, Vy(.085), 24, 36);
        q.strokeStyle = 'rgba(0,0,0,.38)'; q.lineWidth = 2; q.strokeRect(u * w - 18, Vy(.155), 36, 46); q.strokeRect(u * w - 18, Vy(.815), 36, 46); });
      for (var i = 0; i < 30; i++) { q.fillStyle = 'rgba(40,40,40,' + (.03 + rnd() * .05) + ')'; q.fillRect(rnd() * w, h * .75 + rnd() * h * .2, 2 + rnd() * 4, 40 + rnd() * 120); } });
    return (FT[col] = t); }
  function plane(col) { var g = new T.Group(), W = C.w, steel = { roughness: .3, metalness: .85, envMapIntensity: 1.2 },
      fm = new T.MeshPhysicalMaterial({ map: fuseTex(col), roughness: .38, metalness: .3, clearcoat: .45, clearcoatRoughness: .3, envMapIntensity: .9 });
    var fu = new T.Mesh(UY32, fm); fu.scale.set(1.9, 22, 1.9); fu.rotation.z = Math.PI / 2; fu.position.set(0, 3.4, 0); fu.castShadow = fu.receiveShadow = true; g.add(fu);
    mesh(g, UC, M(0xdfe4ea, PAINT), 13.5, 3.4, 0, 1.9, 5, 1.9).rotation.z = -Math.PI / 2; mesh(g, UC, M(col, PAINT), -14.5, 3.9, 0, 1.9, 7, 1.9).rotation.z = Math.PI / 2; B(g, 1.6, .7, 2.2, C.dk, 12.1, 4.3, 0, GLASS);
    [1, -1].forEach(function (sd) { var wg = RBx(g, 4.6, .32, 14.2, 0xe9edf2, -.75, 2.6, sd * 7.95, PAINT, .1); wg.rotation.y = -sd * .4; var tp = RBx(g, 1.2, .5, 1.6, col, -4.3, 2.7, sd * 14.4, PAINT, .1); tp.rotation.y = -sd * .4; B(g, 1.0, .06, 12, 0x9aa5b2, -.2, 2.93, sd * 7.7).rotation.y = -sd * .4;
      var st = RBx(g, 2.4, .25, 5, 0xe9edf2, -13.2, 4.2, sd * 2.8, PAINT, .08); st.rotation.y = -sd * .5; B(g, .7, .5, 1.2, 0xc7ced7, 1.4, 2.2, sd * 5.3, PAINT);
      Y(g, 1.05, 3.8, 0xe9edf2, 1.4, 1.9, sd * 5.3, 'x', PAINT); Y(g, .82, .2, C.dk, 3.3, 1.9, sd * 5.3, 'x'); Y(g, .5, .22, 0x6d7885, 3.25, 1.9, sd * 5.3, 'x', steel); Y(g, 1.08, .4, col, .2, 1.9, sd * 5.3, 'x', PAINT); Y(g, .95, 1.6, 0x59636f, -1.2, 1.9, sd * 5.3, 'x', steel); });
    RBx(g, 5, 6.2, .45, col, -12, 4.5, 0, PAINT, .1); B(g, .1, 1.0, .1, C.w, -12.6, 10.7, 0);
    [[7, 0], [-1.5, 2.7], [-1.5, -2.7]].forEach(function (w) { Y(g, .55, .45, C.dk, w[0], .55, w[1], 'z', { roughness: .95 }); Y(g, .3, .47, 0xaab4c0, w[0], .55, w[1], 'z', steel); B(g, .2, 1.6, .2, 0xaab4c0, w[0], .9, w[1] * (w[1] ? .5 : 1), steel); });
    blob(g, 0, -.25, 0, 36, 22, .42); return g; }

  // ---------- ship (lofted hull) ----------
  function hullTex(base, red) { var c = document.createElement('canvas'); c.width = 1024; c.height = 192; var q = c.getContext('2d'), art = document.createElement('canvas'); art.width = 1024; art.height = 64; var a = art.getContext('2d');
    a.fillStyle = base; a.fillRect(0, 0, 1024, 64);
    for (var i = 0; i < 90; i++) { a.fillStyle = red ? 'rgba(' + (60 + rnd() * 40 | 0) + ',20,15,' + (.1 + rnd() * .15) + ')' : 'rgba(' + (110 + rnd() * 50 | 0) + ',60,30,' + (.08 + rnd() * .2) + ')'; a.fillRect(rnd() * 1024, 0, 2 + rnd() * 6, 8 + rnd() * 54); }
    for (i = 0; i < 700; i++) { a.fillStyle = 'rgba(' + (rnd() > .5 ? '255,255,255' : '0,0,0') + ',' + rnd() * .07 + ')'; a.fillRect(rnd() * 1024, rnd() * 64, 1 + rnd() * 4, 1 + rnd() * 3); }
    a.strokeStyle = 'rgba(0,0,0,.25)'; a.lineWidth = 2; for (var x = 0; x < 1024; x += 128) { a.beginPath(); a.moveTo(x, 0); a.lineTo(x, 64); a.stroke(); } a.beginPath(); a.moveTo(0, 20); a.lineTo(1024, 20); a.stroke();
    var gr = a.createLinearGradient(0, 40, 0, 64); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.35)'); a.fillStyle = gr; a.fillRect(0, 40, 1024, 24);
    q.fillStyle = base; q.fillRect(0, 0, 1024, 192); q.drawImage(art, 0, 0); q.save(); q.translate(0, 192); q.scale(1, -1); q.drawImage(art, 0, 0); q.restore();
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }
  function loft(L, Wd, y0, y1, tex, n) { var pos = [], uv = [], idx = [], i, k;
    function wAt(u, y) { var wt; if (u < .08) wt = Wd * (.82 + .18 * u / .08); else if (u < .62) wt = Wd; else { var t = (u - .62) / .38; wt = Wd * Math.pow(Math.max(0, 1 - Math.pow(t, 2.2)), .55); } var f = (y + 1.8) / 6.2; return wt * (.72 + .28 * Math.max(0, Math.min(1, f))); }
    for (i = 0; i <= n; i++) { var u = i / n, x = -L / 2 + L * u, a = wAt(u, y0), b = wAt(u, y1), sh = u > .75 ? (u - .75) * 5 : 0, yy1 = y1 + sh; pos.push(x, yy1, -b, x, y0, -a, x, y0, a, x, yy1, b); for (k = 0; k < 4; k++) uv.push(u, k / 3); }
    for (i = 0; i < n; i++) for (k = 0; k < 4; k++) { var a0 = i * 4 + k, a1 = i * 4 + (k + 1) % 4, b0 = a0 + 4, b1 = a1 + 4; idx.push(a0, a1, b1, a0, b1, b0); }
    idx.push(0, 1, 2, 0, 2, 3); var gm = new T.BufferGeometry(); gm.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); gm.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); gm.setIndex(idx); gm.computeVertexNormals();
    var m = new T.Mesh(gm, new T.MeshStandardMaterial({ map: tex, side: T.DoubleSide, roughness: .6, metalness: .25, envMapIntensity: .8 })); m.castShadow = m.receiveShadow = true; return m; }
  function ship() { var s = new T.Group(), L = 68, Wd = 8.4;
    s.add(loft(L, Wd, -1.8, .5, hullTex('#8a2f2a', true), 28)); s.add(loft(L, Wd, .5, 4.4, hullTex('#1a2d4c', false), 28));
    B(s, 52, .3, 15.2, 0x6b7785, -2, 4.3, 0); B(s, 62, .18, .5, 0xdfe5ec, -1, 4.35, 8.1); B(s, 62, .18, .5, 0xdfe5ec, -1, 4.35, -8.1);
    for (var bay = 0; bay < 3; bay++) for (var r = 0; r < 6; r++) { var h = 1 + ((bay + r) % 3) + (bay === 1 ? 1 : 0); for (var l = 0; l < h + 1; l++) container(s, -8 + bay * 12.6, 4.45 + l * 2.65, -6.4 + r * 2.55, CONT[(bay * 5 + r * 3 + l * 2) % 8], 12.2); }
    for (var q = 0; q < 6; q++) for (var l2 = 0; l2 < 2; l2++) container(s, 30, 4.45 + l2 * 2.65, -6.4 + q * 2.55, CONT[(q + l2) % 8], 6.2);
    RBx(s, 8, 12, 14, 0xe6eaef, -24, 4.4, 0, PAINT, .15); for (var f = 0; f < 4; f++) B(s, 8.1, 1.3, 13.2, C.dk, -24, 6.2 + f * 2.5, 0, GLASS); RBx(s, 9, 1.4, 17.5, 0xe6eaef, -24, 16.4, 0, PAINT, .12); B(s, 4, 1.8, 15, C.dk, -24, 17.8, 0, GLASS);
    RBx(s, 3.6, 5, 3.6, C.br, -30, 4.4, 0, PAINT, .12); B(s, 3.7, .6, 3.7, C.w, -30, 7.5, 0); Y(s, .12, 8, C.w, -22, 21, 0); B(s, 1.6, .3, .3, C.w, -22, 24.5, 0); B(s, 40, .08, .08, 0xdfe5ec, -4, 5.6, 8.1);
    B(s, 3, 1.6, 4, 0x59636f, 33, 4.4, 0); Y(s, .5, 1, 0x59636f, 36, 5, 2, null); Y(s, .5, 1, 0x59636f, 36, 5, -2, null);
    [-1, 1].forEach(function (sd) { for (var p = 0; p < 9; p++) B(s, .08, 1, .08, 0xdfe5ec, -28 + p * 7, 4.4, sd * 8.1); });
    return s; }

  // ---------- scenes ----------
  var S = [];
  function newScene(i) { var g = new T.Group(); g.position.x = i * SP; scene.add(g); S.push(g); return g; }

  // 0 warehouse + road
  (function () { var g = newScene(0), i;
    slab(g, SP, 1, SP, 0, -1, 0, 'conc', 24); slab(g, 64, .4, 42, 0, 0, -1, 'conc', 12);
    ribbed(g, 64, 11, 1, 0, .4, -22, 0xe9eef3); ribbed(g, 1, 11, 42, -32.5, .4, -1, 0xe9eef3); B(g, 64, 1.2, 1.6, C.br, 0, 11.4, -22); B(g, 1.6, 1.2, 42, C.br, -32.5, 11.4, -1); B(g, 22, .7, 12, C.br, -20, 12, -16);
    for (i = 0; i < 5; i++) B(g, .6, .6, 42, C.dk, -28 + i * 14, 12.6, -1);
    for (i = 0; i < 3; i++) B(g, 64, .6, .6, C.dk, 0, 12.6, -18 + i * 17);
    function rack(x0, z, len) { for (var i = 0; i <= len / 4; i++) { B(g, .35, 13, .35, C.bl, x0 + i * 4, .4, z + 1.4); B(g, .35, 13, .35, C.bl, x0 + i * 4, .4, z - 1.4); }
      for (var l = 0; l < 4; l++) { B(g, len + .4, .25, .25, C.org, x0 + len / 2, .9 + l * 3.1, z + 1.4); B(g, len + .4, .25, .25, C.org, x0 + len / 2, .9 + l * 3.1, z - 1.4); B(g, len, .08, 3, 0x59636f, x0 + len / 2, 1.1 + l * 3.1, z);
        for (var k = 0; k < len / 2.6; k++) if (rnd() > .15) { var t = rnd(); B(g, 1.7 + rnd() * .7, 1.2 + rnd() * .9, 2 + rnd() * .6, t > .72 ? 0xe9edf1 : t > .5 ? C.bl : t > .25 ? C.wood : C.wood2, x0 + 1.4 + k * 2.6, 1.2 + l * 3.1, z + (rnd() - .5) * .3); } } }
    [-15, -11.6, -3.4, 0].forEach(function (z) { rack(-27, z, 20); rack(2, z, 22); });
    for (i = 0; i < 3; i++) B(g, 64, .04, .35, C.yel, 0, .4, -7.5 + (i - 1) * 2.7 * 1);
    for (var p = 0; p < 12; p++) { var px = -24 + (p % 6) * 3.4, pz = 10 + Math.floor(p / 6) * 3.4; B(g, 2.6, .35, 2.6, C.wood2, px, .4, pz); B(g, 2.2, 1.7, 2.2, p % 3 ? C.wood : 0xe9edf1, px, .75, pz); }
    var fk1 = forklift(C.yel); fk1.position.set(0, .4, -7.5); g.add(fk1); reg(fk1, [[0, 0, 2]]); anim.push(function (t) { var u = (Math.sin(t * .3) + 1) / 2; fk1.position.x = -22 + u * 44; fk1.rotation.y = Math.cos(t * .3) > 0 ? 0 : Math.PI; });
    var fk2 = forklift(C.org); fk2.position.set(0, .4, 6); g.add(fk2); reg(fk2, [[0, 0, 2]]); anim.push(function (t) { var u = (Math.sin(t * .22 + 2) + 1) / 2; fk2.position.x = -26 + u * 40; fk2.rotation.y = Math.cos(t * .22 + 2) > 0 ? 0 : Math.PI; });
    person(g, -10, -7.5, C.org, [10, .4, 0]); person(g, 12, 9, C.yel, [8, .5, 1.4]); person(g, 20, -7.5, C.org, [6, .35, 3]); person(g, 4, 17, C.org, [12, .3, 2]);
    ribbed(g, 22, 13.4, 12, 56, 0, -24, 0xe9eef3); B(g, 22.2, 1.6, 12.2, C.br, 56, 13.4, -24);
    for (var r = 0; r < 3; r++) B(g, 18, 1.8, .2, C.glass, 56, 3 + r * 3.8, -17.95, GLASS);
    sign(g, 'MARYAM ATIKA & CO', 19, 3.2, 56, 12.4, -17.78);
    [[-6, C.br, C.w], [7, C.w, C.br]].forEach(function (d) { var t = truck(d[1], d[2]); t.position.set(41, .25, d[0]); g.add(t); });
    slab(g, SP, .25, 15, 0, 0, 40, 'asph', 16); dashes(g, -64, 64, 40, .25, 9, 4); B(g, SP, .04, .3, C.w, 0, .25, 32.9); B(g, SP, .04, .3, C.w, 0, .25, 47.1);
    lane(g, 37, 1, 9, [[C.br, C.w, 0], [C.w, C.br, 80]]); lane(g, 43, -1, 8, [[C.w, C.br, 25], [C.br, C.w, 105]]);
    for (i = 0; i < 7; i++) lamp(g, -60 + i * 20, 49);
    for (i = 0; i < 18; i++) container(g, -60 + (i % 3) * 12.8, Math.floor(i / 9) * 2.65, 12 + Math.floor((i % 9) / 3) * 3, CONT[(i * 3) % 8], 12.2);
    for (i = 0; i < 26; i++) tree(g, -60 + rnd() * 120, 0, 53 + rnd() * 10, .8 + rnd() * .5);
    for (i = 0; i < 10; i++) tree(g, -58 + i * 6, 0, -30 - rnd() * 8, .9 + rnd() * .5);
    for (i = 0; i < 6; i++) tree(g, 60 - rnd() * 4, 0, 0 + i * 7, 1);
  })();

  // 1 winding road over green terrain
  var hgt = function (x, z) { return (Math.sin(x * .05) + Math.cos(z * .06) + Math.sin((x + z) * .035)) * 1.4; };
  (function () { var g = newScene(1), i;
    var geo = new T.PlaneGeometry(SP, SP, 56, 56); geo.rotateX(-Math.PI / 2); var pa = geo.attributes.position, col = [], c1 = new T.Color(0xcfe9d6).convertSRGBToLinear(), c2 = new T.Color(0x5fa574).convertSRGBToLinear();
    for (i = 0; i < pa.count; i++) { var h = hgt(pa.getX(i), pa.getZ(i)); pa.setY(i, h); var m = c1.clone().lerp(c2, Math.max(0, Math.min(1, (h + 4) / 8 + rnd() * .18))); col.push(m.r, m.g, m.b); }
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
    var ter = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 })); ter.receiveShadow = true; g.add(ter);
    var pts = [[-66, -7.6], [-55, -18.7], [-44, -23.8], [-33, -21.8], [-22, -13.1], [-11, .2], [0, 14.9], [11, 27.4], [22, 34.8], [33, 35.3], [44, 28.8], [55, 16.8], [66, 2.2]].map(function (p) { return new T.Vector3(p[0], 0, p[1]); });
    var curve = new T.CatmullRomCurve3(pts, false, 'catmullrom', .5);
    function ribbon(w, dy, color, off, rough) { var pos = [], idx = [], n = 260; for (var i = 0; i <= n; i++) { var u = i / n, p = curve.getPointAt(u), t = curve.getTangentAt(u), nx = -t.z, nz = t.x, cx = p.x + nx * off, cz = p.z + nz * off, ax = cx + nx * w / 2, az = cz + nz * w / 2, bx = cx - nx * w / 2, bz = cz - nz * w / 2;
        pos.push(ax, hgt(ax, az) + dy, az, bx, hgt(bx, bz) + dy, bz); if (i < n) { var k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
      var bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); bg.setIndex(idx); bg.computeVertexNormals();
      var m = new T.Mesh(bg, new T.MeshStandardMaterial({ color: new T.Color(color).convertSRGBToLinear(), side: T.DoubleSide, roughness: rough || .9 })); m.receiveShadow = true; g.add(m); }
    ribbon(11.6, .1, 0x8f9aa6, 0); ribbon(10, .2, 0x4d5560, 0); ribbon(.35, .27, 0xf4f6f8, 4.5); ribbon(.35, .27, 0xf4f6f8, -4.5);
    for (i = 0; i < 70; i++) { var u = i / 70, p = curve.getPointAt(u), tg = curve.getTangentAt(u); var d = B(g, 3, .05, .3, C.yel, p.x, hgt(p.x, p.z) + .28, p.z); d.rotation.y = -Math.atan2(tg.z, tg.x); }
    var samples = []; for (i = 0; i < 130; i++) samples.push(curve.getPointAt(i / 129));
    function far(x, z, r) { for (var s = 0; s < samples.length; s++) { var dx = samples[s].x - x, dz = samples[s].z - z; if (dx * dx + dz * dz < r * r) return false; } return true; }
    for (i = 0; i < 190; i++) { var x = -62 + rnd() * 124, z = -62 + rnd() * 124; if (far(x, z, 11)) tree(g, x, hgt(x, z), z, .8 + rnd() * .9); }
    for (i = 0; i < 6; i++) { var hx = -52 + i * 20, hz = 56 - (i % 2) * 6; if (far(hx, hz, 12)) { var hy = hgt(hx, hz); B(g, 6, 3.4, 5, C.w, hx, hy, hz); B(g, 6.8, .5, 5.8, i % 2 ? C.red : C.br, hx, hy + 3.4, hz); B(g, 1.2, 1.8, .1, C.wood2, hx, hy, hz + 2.55); } }
    var lake = new T.Mesh(new T.CircleGeometry(9, 28), new T.MeshStandardMaterial({ color: new T.Color(0x4aa3d8).convertSRGBToLinear(), roughness: .1, metalness: .2 })); lake.rotation.x = -Math.PI / 2; lake.position.set(40, hgt(40, 30) + .35, 30); lake.scale.set(1.4, 1, 1); g.add(lake);
    ROADCURVE = curve; var CL = curve.getLength();
    function pt(u, off) { u = Math.max(0, Math.min(1, u)); var p = curve.getPointAt(u), tg = curve.getTangentAt(u); return { x: p.x - tg.z * off, z: p.z + tg.x * off, tx: tg.x, tz: tg.z }; }
    function drive(off, dir, spd, o0, col, trail) { var t = truck(col, trail); g.add(t); var id = ++GID; reg(t.tractor, t.parts[0][1], id); reg(t.trailer, t.parts[1][1], id);
      anim.push(function (tm) { var u = (tm * spd + o0) % 1; if (dir < 0) u = 1 - u; var K = pt(u, off), R = pt(u - dir * 9 / CL, off), ky = hgt(K.x, K.z) + .4;
        t.tractor.position.set(K.x, ky, K.z); t.tractor.rotation.y = -Math.atan2(K.tz * dir, K.tx * dir); t.trailer.position.set(K.x, ky, K.z); t.trailer.rotation.y = -Math.atan2(K.z - R.z, K.x - R.x); t.visible = u > .03 && u < .97; }); }
    drive(3, 1, .02, 0, C.br, C.w); drive(3, 1, .02, .5, C.w, C.br); drive(-3, -1, .02, .25, C.br, C.w); drive(-3, -1, .02, .75, C.w, C.br);
  })();

  // 2 port + ship
  (function () { var g = newScene(2), i;
    var wn = waterNormal(), wm = new T.MeshStandardMaterial({ color: new T.Color(0x2a7cb5).convertSRGBToLinear(), roughness: .14, metalness: .25, normalMap: wn, normalScale: new T.Vector2(.55, .55), envMapIntensity: 1.6 });
    var wp = new T.Mesh(new T.PlaneGeometry(SP, SP), wm); wp.rotation.x = -Math.PI / 2; wp.position.y = -.6; wp.receiveShadow = true; g.add(wp);
    anim.push(function (t) { wn.offset.set(t * .008, t * .005); });
    slab(g, SP, 2.4, 52, 0, -1, -39, 'conc', 20); B(g, SP, .05, .5, C.yel, 0, 1.4, -13.5); for (i = 0; i < 14; i++) Y(g, .5, .8, C.dk, -60 + i * 9, 1.8, -14.2);
    slab(g, SP, .2, 8, 0, 1.4, -26, 'asph', 16); dashes(g, -64, 64, -26, 1.6, 9, 4);
    var sh = ship(); sh.position.set(2, .2, -4.5); g.add(sh); anim.push(function (t) { sh.position.y = .2 + Math.sin(t * .8) * .25; sh.rotation.x = Math.sin(t * .55) * .004; });
    function crane(x) { [[-6.5, -15.5], [6.5, -15.5], [-6.5, -28.5], [6.5, -28.5]].forEach(function (p) { B(g, 1.2, 22, 1.2, C.br, x + p[0], 1.4, p[1]); });
      [-15.5, -28.5].forEach(function (z) { B(g, 14.2, 1.6, 1.6, C.br, x, 23.4, z); B(g, 14, .8, .8, C.bl, x, 12, z); }); B(g, 1.5, 1.5, 50, C.br, x - 5.5, 23.4, -12); B(g, 1.5, 1.5, 50, C.br, x + 5.5, 23.4, -12); B(g, 11, .6, .6, C.w, x, 24.9, 11); B(g, 5, 3.5, 6, 0xd8dee6, x, 25, -30, PAINT); B(g, 1.2, 9, 1.2, C.br, x, 24.9, 12);
      var tr = new T.Group(); B(tr, 4, .9, 3.6, C.dk, 0, 0, 0); B(tr, 2.2, 1.6, 2.2, C.w, 0, .9, 0, PAINT); B(tr, 2.6, .3, 5.6, C.dk, 0, -4.2, 0); B(tr, .12, 3.9, .12, C.dk, 1, -4, 1); B(tr, .12, 3.9, .12, C.dk, -1, -4, -1); container(tr, 0, -6.9, 0, CONT[(x | 0) % 8 > 0 ? 0 : 1], 12.2, Math.PI / 2); tr.position.set(x, 24.4, -12); g.add(tr);
      anim.push(function (t) { tr.position.z = -10 + Math.sin(t * .4 + x) * 12; tr.position.y = 24.4 + Math.sin(t * .8 + x) * .8; }); }
    crane(-2); crane(15);
    for (var b = 0; b < 8; b++) for (var r = 0; r < 3; r++) { var hh = 1 + ((b + r) % 3); for (var l = 0; l < hh + 1; l++) container(g, -56 + b * 15, 1.4 + l * 2.65, -40 - r * 3, CONT[(b * 3 + r + l) % 8], 12.2); }
    lane(g, -24.5, 1, 7, [[C.br, C.w, 0], [C.w, C.br, 90]]);
    var tug = new T.Group(); B(tug, 9, 2.2, 3.6, C.red, 0, -.6, 0, PAINT); B(tug, 4, 2.6, 3, C.w, -1, 1.6, 0, PAINT); B(tug, 1.2, 2.4, 1.2, C.dk, -2, 4.2, 0); tug.position.set(0, 0, 40); g.add(tug); reg(tug, [[0, 0, 4]]); anim.push(function (t) { tug.position.x = ((t * 6 + 40) % 140) - 70; tug.position.y = Math.sin(t * 1.2) * .2; });
    for (i = 0; i < 5; i++) person(g, -40 + i * 18, -20, C.org, [4, .5, i]);
  })();

  // 3 airport
  (function () { var g = newScene(3), i;
    slab(g, SP, 1, SP, 0, -1, 0, 'grass', 24); slab(g, 100, .3, 36, -14, 0, -5, 'conc', 20); slab(g, SP, .3, 18, 0, 0, 30, 'asph', 24); slab(g, 12, .3, 12, -40, 0, 15, 'asph', 12);
    dashes(g, -62, 64, 30, .3, 14, 8); B(g, SP, .04, .5, C.w, 0, .3, 21.8); B(g, SP, .04, .5, C.w, 0, .3, 38.2); for (i = 0; i < 8; i++) B(g, 7, .04, .9, C.w, -58, .3, 23 + i * 1.9); B(g, .5, .04, 12, C.yel, -40, .3, 15);
    for (i = 0; i < 12; i++) { B(g, .3, .5, .3, 0x2f6db5, -60 + i * 11, .3, 20.8, LAMP); B(g, .3, .5, .3, 0x2f6db5, -60 + i * 11, .3, 39.2, LAMP); }
    B(g, 52, 10, 18, 0xe6ebf1, -18, 0, -37, PAINT); B(g, 50, 5, .3, C.glass, -18, 2.2, -27.9, GLASS); B(g, 54, .8, 22, C.br, -18, 10, -37); for (i = 0; i < 9; i++) Y(g, .45, 10, C.w, -42 + i * 6, 5, -27);
    B(g, 5, 26, 5, C.w, 18, 0, -42, PAINT); B(g, 10, 5, 10, C.glass, 18, 26, -42, GLASS); B(g, 10.6, 1.2, 10.6, C.br, 18, 31, -42);
    B(g, 30, 12, 26, 0xdfe5ec, 54, 0, -34); B(g, 30.4, 1.2, 26.4, C.br, 54, 12, -34); B(g, 24, 9, .3, 0x8d99a8, 54, 0, -20.9);
    [[-42, C.br], [-14, C.bl], [14, C.red]].forEach(function (p) { var pl = plane(p[1]); pl.position.set(p[0], .3, -4); pl.rotation.y = Math.PI / 2; g.add(pl); B(g, 2.4, 2.8, 10, 0xd7dee6, p[0] + 3.2, 3, -23, PAINT); B(g, .5, .04, 12, C.yel, p[0], .3, -4); });
    var fly = plane(C.br); g.add(fly); anim.push(function (t) { var u = (t * .045) % 1, x = -85 + u * 180, up = Math.max(0, (x - 8) * .4); fly.position.set(x, .3 + up, 30); fly.rotation.z = x > 8 ? .2 : 0; });
    var tug = new T.Group(); B(tug, 3.4, 1.4, 2.2, C.yel, 0, .4, 0, PAINT); for (var c = 0; c < 3; c++) { B(tug, 3.2, .4, 2.2, C.dk, -4.4 - c * 4.2, .5, 0); B(tug, 2.4, 1.3, 1.8, c % 2 ? C.br : 0x59636f, -4.4 - c * 4.2, .9, 0); } tug.position.set(0, 0, 8); g.add(tug); reg(tug, [[0, 0, 2], [-4.4, 0, 2], [-8.6, 0, 2], [-12.8, 0, 2]]);
    anim.push(function (t) { tug.position.x = ((t * 4 + 40) % 100) - 55; });
    var fu = new T.Group(); B(fu, 4, 1.6, 2.4, C.w, -1, .7, 0, PAINT); Y(fu, 1.3, 7, C.w, -2.5, 2.6, 0, 'x', PAINT); Y(fu, 1.32, .4, C.red, -2.5, 2.6, 0, 'x'); B(fu, 2.2, 2.2, 2.4, C.red, 3.2, .7, 0, PAINT); fu.position.set(24, 0, 6); g.add(fu);
    for (i = 0; i < 4; i++) person(g, -36 + i * 24, -12, C.org, [3, .5, i]);
    for (i = 0; i < 24; i++) tree(g, -60 + rnd() * 120, 0, 46 + rnd() * 16, .8 + rnd() * .5);
    for (i = 0; i < 10; i++) tree(g, -60 + rnd() * 30, 0, -50 - rnd() * 8, .9);
  })();

  // 4 office + courier
  (function () { var g = newScene(4), i;
    slab(g, SP, 1, SP, 0, -1, 0, 'conc', 24);
    function tex(rows, cols) { return planeTex(256, 512, function (q) { q.fillStyle = '#2b3d57'; q.fillRect(0, 0, 256, 512); for (var r = 0; r < rows; r++) for (var k = 0; k < cols; k++) { var tt = rnd(); q.fillStyle = tt > .75 ? '#ffd98a' : tt > .3 ? '#8fb2d6' : '#5f7fa3'; q.fillRect(8 + k * (240 / cols), 8 + r * (496 / rows), 240 / cols - 8, 496 / rows - 10); } }); }
    function tower(w, h, d, x, z, cap) { var side = new T.MeshStandardMaterial({ map: tex(Math.round(h / 3.2), 6), roughness: .2, metalness: .55, envMapIntensity: 1.3 }), top = M(cap || C.br);
      var m = new T.Mesh(UB, [side, side, top, top, side, side]); m.scale.set(w, h, d); m.position.set(x, h / 2, z); m.castShadow = m.receiveShadow = true; g.add(m); B(g, w + .6, 1.6, d + .6, C.br, x, h, z); B(g, 4, 1.4, 4, C.g2, x + w / 4, h + 1.6, z - d / 4); Y(g, .2, 7, C.g2, x - w / 4, h + 5, z); }
    tower(24, 62, 24, 6, -18); tower(18, 38, 18, -30, -14); tower(16, 24, 16, 36, -10, C.bl);
    B(g, 34, 9, 22, C.w, -50, 0, 6, PAINT); B(g, 34.4, 1.2, 22.4, C.br, -50, 9, 6); B(g, 30, 7, 16, C.w, 54, 0, 12, PAINT); B(g, 30.4, 1.2, 16.4, C.br, 54, 7, 12);
    sign(g, 'MARYAM ATIKA', 20, 3.4, 6, 4.5, -5.8);
    slab(g, SP, .25, 15, 0, 0, 38, 'asph', 16); dashes(g, -64, 64, 38, .25, 9, 4); B(g, SP, .04, .3, C.w, 0, .25, 30.9); B(g, SP, .04, .3, C.w, 0, .25, 45.1);
    function vlane(z, dir, sp, list) { list.forEach(function (o) { var v = van(o[0]); v.position.set(0, .25, z); if (dir < 0) v.rotation.y = Math.PI; g.add(v); reg(v, [[-4, 0, 2], [0, 0, 2], [3.7, 0, 2]]); anim.push(function (t) { var u = (t * sp + o[1]) % 160; var vx = (dir > 0 ? u : 160 - u) - 80; v.position.x = vx; v.visible = Math.abs(vx) < 66; }); }); }
    vlane(35, 1, 9, [[C.br, 0], [C.w, 80]]); vlane(41, -1, 8, [[C.w, 40], [C.br, 120]]);
    for (i = 0; i < 7; i++) lamp(g, -60 + i * 20, 47);
    slab(g, 40, .15, 26, -42, 0, 26, 'asph', 14); for (i = 0; i < 8; i++) { B(g, .2, .04, 7, C.w, -58 + i * 5.2, .15, 20.5); B(g, .2, .04, 7, C.w, -58 + i * 5.2, .15, 31); }
    for (i = 0; i < 12; i++) if (rnd() > .25) car(g, -56 + (i % 6) * 5.2 + 2.2, .15, i < 6 ? 20.5 : 31, [C.br, C.w, 0x8d99a8, C.red, 0x2a8a6a, C.yel][(i * 5) % 6], Math.PI / 2);
    for (i = 0; i < 8; i++) person(g, -20 + i * 7, 22, [C.org, C.w, C.br, C.yel][i % 4], [4, .3 + i * .04, i]);
    for (i = 0; i < 24; i++) tree(g, -60 + rnd() * 120, 0, 50 + rnd() * 12, .9);
    for (i = 0; i < 12; i++) tree(g, -20 + i * 6, 0, 14 + rnd() * 3, .8);
  })();

  S.forEach(merge);

  // ---------- camera / scroll ----------
  var OFF = new T.Vector3(150, 128, 150), SUNO = new T.Vector3(-90, 210, 130), look = new T.Vector3(), curF = 0, K = 1, A = 0, OFFK = new T.Vector3(), YAX = new T.Vector3(0, 1, 0), shown = -1, vis = true, first = true;
  var PAGE = cv.getAttribute('data-scene') !== null ? +cv.getAttribute('data-scene') : -1, SHIFT = +(cv.getAttribute('data-shift') || 0); if (PAGE >= 0) curF = PAGE;
  var track = document.getElementById('track'), steps = document.getElementById('steps'), btn = steps ? steps.querySelectorAll('button') : [], card = document.getElementById('sceneCard'), hint = document.querySelector('.hero-scroll');
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var INFO = [
    ['Freight forwarding &amp; warehousing', 'We manage the entire import and export process, handling documentation, compliance and logistics.'],
    ['Road freight', 'Trucks move your goods door to door across short and medium distances, with flexible, direct delivery.'],
    ['Ocean freight', 'The cost-effective way to move large quantities of goods on international routes.'],
    ['Air freight', 'Our fastest option, built for time-sensitive and high-value shipments, domestic and international.'],
    ['Courier &amp; general trading', 'International and domestic courier with tracking, plus general trading across many product categories.']];
  function size() { var w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.zoom = Math.min(1, cam.aspect / 1.15);
    if (PAGE >= 0 && SHIFT && w > 820) cam.setViewOffset(w, h, -w * SHIFT, 0, w, h); else if (PAGE >= 0) cam.clearViewOffset();
    cam.updateProjectionMatrix(); }
  function target() { if (PAGE >= 0) return PAGE; var max = track.offsetHeight - innerHeight, p = max > 0 ? Math.max(0, Math.min(1, -track.getBoundingClientRect().top / max)) : 0;
    if (p >= 1) return N - 1; var s = p * (N - 1), i = Math.floor(s), u = Math.max(0, Math.min(1, (s - i - .2) / .6)); return i + u * u * (3 - 2 * u); }
  function ui() { if (PAGE >= 0) return; var n = Math.round(curF);
    if (n !== shown) { shown = n;
      if (window.MA_FX) window.dispatchEvent(new CustomEvent('ma:scene', { detail: { n: n, title: INFO[n][0], text: INFO[n][1] } }));
      else { card.classList.add('swap'); setTimeout(function () { card.querySelector('.scene-title').innerHTML = INFO[n][0]; card.querySelector('.scene-text').innerHTML = INFO[n][1]; card.classList.remove('swap'); }, 160); }
      btn.forEach(function (b, i) { b.setAttribute('aria-current', i === n ? 'true' : 'false'); }); }
    if (hint) hint.classList.toggle('gone', curF > .05); }
  function frame(ts) { requestAnimationFrame(frame); if (!vis) return; var t = ts / 1000, tg = target();
    curF += (tg - curF) * (reduce ? 1 : .09); if (Math.abs(tg - curF) < .0008) curF = tg;
    look.set(curF * SP, 0, 0); OFFK.copy(OFF).multiplyScalar(K).applyAxisAngle(YAX, PAGE >= 0 ? A + Math.sin(t * .16) * .2 : A); cam.position.copy(look).add(OFFK); cam.lookAt(look); if (window.MA_DEBUG) { cam.position.fromArray(MA_DEBUG.p); cam.lookAt(MA_DEBUG.l[0], MA_DEBUG.l[1], MA_DEBUG.l[2]); cam.zoom = MA_DEBUG.z || 1; cam.updateProjectionMatrix(); }
    sun.position.copy(look).add(SUNO); sun.target.position.copy(look);
    S.forEach(function (g, i) { g.visible = Math.abs(i - curF) < (PAGE >= 0 ? .55 : 1.45); });
    if (!reduce || first) anim.forEach(function (f) { f(t); }); first = false; ui(); renderer.render(scene, cam); }
  btn.forEach(function (b, i) { b.addEventListener('click', function () { var max = track.offsetHeight - innerHeight; scrollTo({ top: track.offsetTop + max * (i / (N - 1)) + 2, behavior: reduce ? 'auto' : 'smooth' }); }); });
  addEventListener('resize', size); size();
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(document.querySelector('.hero, .page-hero'));
  window.MA3D = { getF: function () { return curF; }, intro: function (k, a) { K = k; A = a; }, T: T, truck: truck, plane: plane, ship: ship, C: C, S: S, cam: cam, VEH: VEH, anim: anim, curve: ROADCURVE, scene: scene, hgt: hgt };
  requestAnimationFrame(frame);
})();
