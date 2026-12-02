// La roue 3D en studio de l'accueil (pneu, jante, disque, étrier orange du logo) : vue éclatée sur les services,
// flotte de roues, route, lettrage du flanc à l'arrêt sur le guide des pneus. Code de la maquette, avec Three.js r128
// comme elle (paquet three-r128) : même rendu. Ajouts : la police Saira du site (next/font), la grandeur qui vient du
// guide (setTaille), et detruire() pour quitter la page proprement.
import * as T from 'three-r128'

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ sections: HTMLElement[], etiquettes: HTMLElement[], police: string, taille: string }} o
 *   sections : les 8 sections qui guident la caméra ; etiquettes : Pneu, Jante, Mécanique ; police : famille CSS de Saira
 * @returns {{ setTaille: (code: string) => void, detruire: () => void } | null} null sans WebGL
 */
export function monterRoue(canvas, { sections: secs, etiquettes: tagEls, police, taille }) {
  let gl = null
  try {
    gl = canvas.getContext('webgl2', { antialias: true }) || canvas.getContext('webgl', { antialias: true })
  } catch {
    gl = null
  }
  if (!gl) return null
  const SAIRA = `${police}, "Arial Narrow", Arial, sans-serif`

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, big = innerWidth > 900
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, big ? 2 : 1.5)); renderer.outputEncoding = T.sRGBEncoding
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap
  const BG = '#070707', scene = new T.Scene(); scene.background = new T.Color(BG); scene.fog = new T.Fog(BG, 10, 27)
  const cam = new T.PerspectiveCamera(30, 1, 0.1, 100)

  // environnement de studio (boîtes à lumière) pour les reflets
  {
    const es = new T.Scene(); es.add(new T.Mesh(new T.BoxGeometry(40, 30, 40), new T.MeshBasicMaterial({ color: 0x0b0b0b, side: T.BackSide })))
    const box = (w, h, x, y, z, i, c) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c || '#ffffff').multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m) }
    box(12, 5, 0, 10, 3, 10); box(3.5, 10, -10, 2, 5, 7); box(2.5, 10, 10, 3, -1, 5); box(11, 4.5, 0, 3, 12, 2.4); box(7, 1, 6, -2.5, 7, 3, '#ff7a30'); box(10, 3, 0, 4, -12, 2)
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.02).texture; pm.dispose()
    es.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose() })
  }

  scene.add(new T.HemisphereLight('#dfe6f0', BG, 0.12))
  const key = new T.SpotLight('#ffffff', 1.5, 40, 0.5, 0.85, 1); key.position.set(3.5, 7, 5.5); key.castShadow = true; key.shadow.mapSize.set(big ? 2048 : 1024, big ? 2048 : 1024); // ombre plus légère au cellulaire key.shadow.bias = -0.0003; key.shadow.radius = 5; key.shadow.camera.near = 1; key.shadow.camera.far = 30; scene.add(key, key.target)
  const rimL = new T.DirectionalLight('#ffffff', 1.1); rimL.position.set(5, 4.5, -6); scene.add(rimL); const rimO = new T.DirectionalLight('#ff8c4d', 0.16); rimO.position.set(-6, 1.5, -4); scene.add(rimO)

  const floorM = new T.MeshStandardMaterial({ color: big ? '#0a0a0a' : '#070707', roughness: 0.95, metalness: 0, envMapIntensity: 0.06, transparent: big, opacity: big ? 0.86 : 1 })
  const floor = new T.Mesh(new T.PlaneGeometry(120, 120), floorM); floor.rotation.x = -Math.PI / 2; floor.position.y = -1; floor.receiveShadow = true; scene.add(floor)

  // ----- texture du pneu : sculptures + lettrage du flanc -----
  const TW = 2048, TH = 512, NP = 43, vS = 12 / (NP - 1), vT0 = 16 / (NP - 1), vT1 = 26 / (NP - 1), Y = (v) => (1 - v) * TH
  const tc = document.createElement('canvas'); tc.width = TW; tc.height = TH; const tx = tc.getContext('2d')
  const tireT = new T.CanvasTexture(tc); tireT.encoding = T.sRGBEncoding; tireT.wrapS = T.RepeatWrapping; tireT.anisotropy = renderer.capabilities.getMaxAnisotropy()
  let curSize = taille || '225/65R17', hot = false
  const drawTire = () => {
    const g = tx; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1c1c1d'; g.fillRect(0, 0, TW, TH)
    const ya = Y(vT1), yb = Y(vT0), hh = yb - ya // bande de roulement
    g.strokeStyle = '#050505'; g.lineCap = 'butt'
    ;[0.27, 0.5, 0.73].forEach((f) => { g.lineWidth = 6; g.beginPath(); g.moveTo(0, ya + hh * f); g.lineTo(TW, ya + hh * f); g.stroke() })
    for (let x = 0; x < TW; x += 32) {
      g.lineWidth = 5; g.beginPath(); g.moveTo(x, ya - 52); g.lineTo(x, ya); g.lineTo(x + 16, ya + hh / 2); g.lineTo(x, yb); g.lineTo(x, yb + 52); g.stroke()
      g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 16, ya + 2); g.lineTo(x + 30, ya + hh / 2); g.lineTo(x + 16, yb - 2); g.stroke()
    }
    g.strokeStyle = '#2c2c2e'; g.lineWidth = 2; [Y(vS) + 7, Y(0.02), Y(1 - vS) - 7, Y(0.98)].forEach((y) => { g.beginPath(); g.moveTo(0, y); g.lineTo(TW, y); g.stroke() })
    const yc = Y(vS * 0.52), slot = TW / 3; g.textBaseline = 'middle' // lettrage (miroir horizontal)
    for (let k = 0; k < 3; k++) {
      g.setTransform(-1, 0, 0, 1, (k + 1) * slot, 0)
      g.font = `700 66px ${SAIRA}`; const w1 = g.measureText(curSize).width
      g.font = `italic 700 34px ${SAIRA}`; const w2 = g.measureText('MECANO EXPRESS').width
      const x0 = (slot - (w1 + 44 + w2)) / 2; g.font = `700 66px ${SAIRA}`; g.fillStyle = hot ? '#f1f1ee' : '#2c2c2e'; g.fillText(curSize, x0, yc); g.fillStyle = '#2c2c2e'
      g.font = `italic 700 34px ${SAIRA}`; g.fillText('MECANO EXPRESS', x0 + w1 + 44, yc + 4)
    }
    g.setTransform(1, 0, 0, 1, 0, 0); tireT.needsUpdate = true
  }
  drawTire()
  const setTaille = (s) => { curSize = s; drawTire() }
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load(`700 66px ${police}`), document.fonts.load(`italic 700 34px ${police}`)]).then(drawTire).catch(() => {})

  // ----- géométries -----
  const bz = (a, b, c, t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]]
  const F = []; for (let k = 0; k <= 12; k++) F.push(bz([0.62, 0.25], [0.72, 0.385], [0.93, 0.305], k / 12))
  for (let k = 1; k <= 4; k++) F.push(bz([0.93, 0.305], [0.99, 0.29], [0.992, 0.225], k / 4))
  const TP = [...F]; for (let k = 1; k <= 9; k++) { const y = 0.225 * (1 - (2 * k) / 10); TP.push([1 - 0.008 * (y / 0.225) ** 2, y]) }
  for (let k = 16; k >= 0; k--) TP.push([F[k][0], -F[k][1]])
  const lathe = (pts, n) => { const g = new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), n); g.rotateX(Math.PI / 2); return g }
  const tireGeo = lathe(TP, 144)
  const barrelGeo = lathe([[0.662, 0.262], [0.668, 0.298], [0.64, 0.312], [0.605, 0.3], [0.588, 0.25], [0.565, 0.2], [0.553, -0.2], [0.6, -0.262], [0.645, -0.3], [0.665, -0.29]], 144)
  // face de la jante : moyeu + 5 paires de rayons + couronne, fusionnés, légèrement concaves
  const RF = 0.592, HUB = 0.175, ext = { depth: 0.05, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 2, curveSegments: 56 }
  const drop = (r) => 0.2 - 0.11 * Math.pow(Math.max(0, 1 - Math.max(r, HUB) / RF), 1.1)
  const parts = []
  { const s = new T.Shape(); s.absarc(0, 0, HUB, 0, Math.PI * 2, false); parts.push(new T.ExtrudeGeometry(s, ext)) }
  { const s = new T.Shape(); s.absarc(0, 0, RF, 0, Math.PI * 2, false); const hh = new T.Path(); hh.absarc(0, 0, 0.552, 0, Math.PI * 2, true); s.holes.push(hh); parts.push(new T.ExtrudeGeometry(s, ext)) }
  for (let i = 0; i < 5; i++) for (const sg of [-1, 1]) {
    const a = (i / 5) * 2 * Math.PI + Math.PI / 2, ai = a + sg * 0.2, ao = a + sg * 0.285, p0 = [0.1 * Math.cos(ai), 0.1 * Math.sin(ai)], p1 = [0.575 * Math.cos(ao), 0.575 * Math.sin(ao)]
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, wi = 0.036, wo = 0.024, s = new T.Shape()
    s.moveTo(p0[0] + nx * wi, p0[1] + ny * wi); s.lineTo(p1[0] + nx * wo, p1[1] + ny * wo); s.lineTo(p1[0] - nx * wo, p1[1] - ny * wo); s.lineTo(p0[0] - nx * wi, p0[1] - ny * wi); s.closePath(); parts.push(new T.ExtrudeGeometry(s, ext))
  }
  let nv = 0; parts.forEach((g) => (nv += g.attributes.position.count))
  const fp = new Float32Array(nv * 3); { let o = 0; parts.forEach((g) => { fp.set(g.attributes.position.array, o); o += g.attributes.position.count * 3; g.dispose() }) }
  for (let i = 0; i < nv; i++) fp[i * 3 + 2] += drop(Math.hypot(fp[i * 3], fp[i * 3 + 1]))
  const faceGeo = new T.BufferGeometry(); faceGeo.setAttribute('position', new T.BufferAttribute(fp, 3)); faceGeo.computeVertexNormals()
  const ZC = drop(0) + 0.064 // devant du moyeu
  const capGeo = new T.CylinderGeometry(0.07, 0.082, 0.035, 40); capGeo.rotateX(Math.PI / 2)
  const nutGeo = new T.CylinderGeometry(0.023, 0.026, 0.05, 6); nutGeo.rotateX(Math.PI / 2)
  const ds = new T.Shape(); ds.absarc(0, 0, 0.47, 0, Math.PI * 2, false); { const h = new T.Path(); h.absarc(0, 0, 0.16, 0, Math.PI * 2, true); ds.holes.push(h) }
  for (let i = 0; i < 40; i++) { const a = (i / 40) * 2 * Math.PI, r = i % 2 ? 0.345 : 0.41, h = new T.Path(); for (let k = 0; k < 8; k++) { const t = (k / 8) * 2 * Math.PI, x = r * Math.cos(a) + 0.011 * Math.cos(t), y = r * Math.sin(a) + 0.011 * Math.sin(t); if (k) h.lineTo(x, y); else h.moveTo(x, y) } h.closePath(); ds.holes.push(h) }
  const discGeo = new T.ExtrudeGeometry(ds, { depth: 0.045, bevelEnabled: false, curveSegments: 96 }); discGeo.translate(0, 0, -0.0225)
  const hatGeo = new T.CylinderGeometry(0.185, 0.2, 0.11, 48); hatGeo.rotateX(Math.PI / 2); hatGeo.translate(0, 0, 0.035)
  const A0 = -0.12, A1 = 0.92, cs = new T.Shape(); cs.absarc(0, 0, 0.505, A0, A1, false); cs.absarc(0, 0, 0.3, A1, A0, true); cs.closePath()
  const calGeo = new T.ExtrudeGeometry(cs, { depth: 0.15, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 3, curveSegments: 40 }); calGeo.translate(0, 0, -0.075)
  const dc = document.createElement('canvas'); dc.width = 256; dc.height = 64
  const dessinerDecal = () => { const g = dc.getContext('2d'); g.clearRect(0, 0, 256, 64); g.fillStyle = '#0d0d0d'; g.font = `italic 800 44px ${SAIRA}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MECANO', 128, 34) }
  dessinerDecal()
  const decT = new T.CanvasTexture(dc); decT.encoding = T.sRGBEncoding
  if (document.fonts && document.fonts.load) document.fonts.load(`italic 800 44px ${police}`).then(() => { dessinerDecal(); decT.needsUpdate = true }).catch(() => {})

  // ----- matériaux -----
  const tireM = new T.MeshStandardMaterial({ map: tireT, bumpMap: tireT, bumpScale: 0.018, roughness: 0.8, metalness: 0, envMapIntensity: 0.85, side: T.DoubleSide })
  const alloyM = new T.MeshStandardMaterial({ color: '#c3c6cb', metalness: 1, roughness: 0.3, envMapIntensity: 1, side: T.DoubleSide })
  const discM = new T.MeshStandardMaterial({ color: '#84878c', metalness: 1, roughness: 0.42, envMapIntensity: 0.9 })
  const ironM = new T.MeshStandardMaterial({ color: '#2e3033', metalness: 0.85, roughness: 0.5 })
  const chromeM = new T.MeshStandardMaterial({ color: '#b9bcc0', metalness: 1, roughness: 0.12 })
  const capM = new T.MeshStandardMaterial({ color: '#101011', metalness: 0.6, roughness: 0.25 })
  const calM = new T.MeshStandardMaterial({ color: '#b24c13', metalness: 0, roughness: 0.5, envMapIntensity: 0.2, emissive: '#e0641f', emissiveIntensity: 0.1, toneMapped: false })
  const decM = new T.MeshBasicMaterial({ map: decT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })

  const makeWheel = (shadow) => {
    const g = new T.Group(), spin = new T.Group(), tireG = new T.Group(), rimG = new T.Group(), nutG = new T.Group(), discG = new T.Group(), calG = new T.Group()
    const add = (p, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = shadow; p.add(o); return o }
    add(tireG, tireGeo, tireM); add(rimG, barrelGeo, alloyM); add(rimG, faceGeo, alloyM)
    add(nutG, capGeo, capM, 0, 0, ZC + 0.012); for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * Math.PI + Math.PI / 2 + Math.PI / 5; add(nutG, nutGeo, chromeM, 0.118 * Math.cos(a), 0.118 * Math.sin(a), ZC + 0.01) }
    add(discG, discGeo, discM); add(discG, hatGeo, ironM)
    add(calG, calGeo, calM); const am = (A0 + A1) / 2, d = new T.Mesh(new T.PlaneGeometry(0.23, 0.058), decM); d.position.set(0.405 * Math.cos(am), 0.405 * Math.sin(am), 0.0895); d.rotation.z = am - Math.PI / 2; calG.add(d)
    spin.add(tireG, rimG, nutG, discG); g.add(spin, calG); return { g, spin, tireG, rimG, nutG, discG, calG }
  }
  const pose = (w, th, e) => { w.spin.rotation.z = th; w.rimG.position.z = 0.85 * e; w.nutG.position.z = 1.3 * e; w.discG.position.z = -0.8 * e; w.calG.position.z = -1.35 * e }
  const rigs = []
  const makeRig = (x, z, ph) => {
    const root = new T.Group(); root.position.set(x, 0, z); scene.add(root); const a = makeWheel(true); root.add(a.g); const rparts = [a]
    if (big) { const b = makeWheel(false), m = new T.Group(); m.scale.y = -1; m.position.y = -2; m.add(b.g); root.add(m); rparts.push(b) }
    const r = { root, parts: rparts, x, ph }; rigs.push(r); return r
  }
  makeRig(0, 0, 0); for (let i = 1; i <= 3; i++) makeRig(1.55 * i, -2.75 * i, i * 0.7)

  // ----- caméra pilotée par le défilement -----
  // yaw, pitch (degrés), distance, cible x y z, e=vue éclatée, f=flotte, r=route, h=lettrage à l'arrêt
  const K = [
    { yaw: 34, pit: 7, d: 5.9, x: 0, y: -0.05, z: 0, e: 0, f: 0, r: 0, h: 0 },
    { yaw: 66, pit: 11, d: 8.2, x: 0, y: 0.02, z: 0.05, e: 1, f: 0, r: 0, h: 0 },
    { yaw: -26, pit: 5, d: 5.6, x: 0, y: -0.05, z: 0, e: 0, f: 0, r: 0, h: 0 },
    { yaw: 7, pit: 9, d: 10.4, x: 0.35, y: 0.05, z: -0.5, e: 0, f: 1, r: 0, h: 0 },
    { yaw: 20, pit: 3, d: 5.8, x: 0, y: -0.22, z: 0, e: 0, f: 0, r: 1, h: 0 },
    { yaw: 2, pit: 9, d: 2.5, x: -0.3, y: 0.8, z: 0.28, e: 0, f: 0, r: 0, h: 1 },
    { yaw: -52, pit: 15, d: 7.2, x: 0, y: 0, z: 0, e: 0, f: 0, r: 0, h: 0 },
    { yaw: 30, pit: 22, d: 7.6, x: 0, y: 0, z: 0, e: 0, f: 0, r: 0, h: 0 },
  ]
  const KEYS = Object.keys(K[0]), c = Object.assign({}, K[0]), want = {}
  const ease = (x) => x * x * (3 - 2 * x), ctr = (s) => s.offsetTop + s.offsetHeight / 2
  const progress = () => {
    if (!secs.length) return 0
    const y = scrollY + innerHeight * 0.5; if (y <= ctr(secs[0])) return 0; let i = 0; while (i < secs.length - 1 && ctr(secs[i + 1]) <= y) i++; if (i >= secs.length - 1) return secs.length - 1
    const a = ctr(secs[i]), b = ctr(secs[i + 1]); return i + Math.min(1, Math.max(0, (y - a) / Math.max(1, b - a)))
  }
  const target = () => { const f = Math.min(progress(), K.length - 1), i = Math.min(Math.floor(f), K.length - 2), u = ease(f - i); KEYS.forEach((k) => { want[k] = K[i][k] + (K[i + 1][k] - K[i][k]) * u }) }
  let mx = 0, my = 0
  const surPointeur = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
  addEventListener('pointermove', surPointeur, { passive: true })
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false) }; resize(); addEventListener('resize', resize)
  const pv = new T.Vector3()
  const proj = (x, y, z) => { pv.set(x, y, z).project(cam); return [(pv.x * 0.5 + 0.5) * innerWidth, (-pv.y * 0.5 + 0.5) * innerHeight] }
  let theta = 0, last = performance.now(), run = true, shown = false, detruite = false, image = 0
  const surVisibilite = () => { run = !document.hidden && !detruite; if (run) { last = performance.now(); image = requestAnimationFrame(loop) } }
  document.addEventListener('visibilitychange', surVisibilite)
  function loop(now) {
    if (!run) return
    const dt = Math.min(0.05, (now - last) / 1000); last = now; const k = reduce ? 1 : 1 - Math.pow(0.002, dt); target()
    KEYS.forEach((q) => { c[q] += (want[q] - c[q]) * k })
    const w = innerWidth, h = innerHeight, wide = w > 900, yaw = ((c.yaw + mx * 5) * Math.PI) / 180, pit = ((c.pit - my * 3) * Math.PI) / 180
    const dd = c.d * (wide ? 1 : 1.7), cx = wide ? c.x : c.x * 0.3; cam.fov = wide ? 30 : 38; scene.fog.near = wide ? 10 : 19; scene.fog.far = wide ? 27 : 44
    cam.position.set(cx + dd * Math.sin(yaw) * Math.cos(pit), Math.max(-0.8, c.y + dd * Math.sin(pit)), c.z + dd * Math.cos(yaw) * Math.cos(pit)); cam.lookAt(cx, c.y, c.z)
    if (wide) { const s = w * 0.46; cam.aspect = (w + s) / h; cam.setViewOffset(w + s, h, 0, 0, w, h) } else { const s = Math.max(0, 0.56 * h - 250); cam.aspect = w / (h + s); cam.setViewOffset(w, h + s, 0, s, w, h) }
    if (!reduce) { if (c.h > 0.5) { const st = (2 * Math.PI) / 3, tg = Math.round(theta / st) * st; theta += (tg - theta) * Math.min(1, dt * 5) } else theta += dt * (0.28 + c.r * 5) * (1 - c.h) }
    if (c.h > 0.5 !== hot) { hot = c.h > 0.5; drawTire() }
    rigs.forEach((r, i) => { if (i) { r.root.visible = c.f > 0.02; r.root.position.x = r.x + Math.pow(1 - c.f, 2) * 14 } r.parts.forEach((p) => pose(p, theta + r.ph, i ? 0 : c.e)) })
    renderer.render(scene, cam)
    if (!shown) { shown = true; canvas.classList.add('on') }
    if (wide) {
      const o = Math.max(0, Math.min(1, (c.e - 0.55) / 0.4)), top = Math.max(118, proj(0, 1.02, 0)[1] - 128)
      ;[[0, 1, 0], [0, 0.668, 0.3 + 0.85 * c.e], [0.3, 0.5, -1.35 * c.e]].forEach((a, i) => {
        const el = tagEls[i]; if (!el) return; el.style.opacity = o; if (o <= 0) return; const p = proj(a[0], a[1], a[2]), hh = el.offsetHeight
        el.style.transform = `translate(${p[0].toFixed(1)}px,${top.toFixed(1)}px)`; el.lastElementChild.style.height = Math.max(0, p[1] - top - hh - 12) + 'px'
      })
    } else tagEls.forEach((el) => { if (el) el.style.opacity = 0 })
    image = requestAnimationFrame(loop)
  }
  image = requestAnimationFrame(loop)

  const detruire = () => {
    detruite = true; run = false; cancelAnimationFrame(image)
    removeEventListener('pointermove', surPointeur); removeEventListener('resize', resize); document.removeEventListener('visibilitychange', surVisibilite)
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); [o.material].flat().forEach((m) => m && m.dispose()) })
    ;[tireT, decT].forEach((t) => t.dispose()); if (scene.environment) scene.environment.dispose()
    renderer.dispose()
  }
  return { setTaille, detruire }
}
