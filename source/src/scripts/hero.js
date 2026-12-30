// Hero film: macro shots in the dark. A mouse wheel flicks design tools into the air, an eye opens,
// a lens ring turns, a colour panel is graded, and it starts again. Everything is drawn here, no footage.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { HERO_TOOLS } from "./toolicons.js";
import { strong } from "../lib/gpu.js";
import { calm, $, clamp, mix, ease, small, isLight, watch } from "./core.js";

const box = $("hero"), canvas = $("film"), onScreen = watch(box);
const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 80), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener("pointermove", (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = 1 - (e.clientY / innerHeight) * 2; }, { passive: true });
let push = 0, lastY = scrollY; // the visitor's own scrolling turns the wheel too
addEventListener("scroll", () => { push += clamp((scrollY - lastY) / 260, -1.2, 1.2); lastY = scrollY; }, { passive: true });

const paper = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

let gl = null;
if (strong) gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
else box.classList.add("no-film"); // a still picture instead, see reel.css

const film = gl && (() => {
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  /* a dark studio with a few softboxes, seen only in reflections */
  const studio = (light) => {
    const s = new THREE.Scene(); s.background = new THREE.Color(light ? 0xb9a6e6 : 0x07050d);
    const lamp = (x, y, z, w, h, col, power) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(power), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    lamp(1, 9, -2, 9, 3, 0xffffff, light ? 9 : 5); lamp(-9, 3, 3, 1.6, 7, 0xd8b4fe, light ? 6 : 4); lamp(7, 2, -8, 3, 6, 0x8b5cf6, 7); lamp(-6, 6, -9, 3, 2, 0xffffff, light ? 6 : 3);
    const p = new THREE.PMREMGenerator(gl), r = p.fromScene(s, 0.03).texture; p.dispose(); return r;
  };
  const env = [studio(false), studio(true)];
  const stageOf = () => { const s = new THREE.Scene(); s.fog = new THREE.Fog(0, 8, 22); s.background = new THREE.Color(); return s; };

  /* ---------- shot 1: the mouse ---------- */
  const desk = stageOf(), HL = 2.1;
  const bell = (t, c, w) => Math.exp(-(((t - c) / w) ** 2)), cap = (t, p) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * t - 1), p)), 1 / p);
  const high = (t) => 1.24 * cap(t, 3) * (0.6 + 0.4 * bell(t, 0.62, 0.34)), wide = (t) => 1.04 * cap(t, 3.4) * (1 - 0.12 * bell(t, 0.48, 0.2));
  const shell = new THREE.BufferGeometry(); {
    const U = 160, V = 90, pos = [], uv = [], idx = [];
    for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) {
      const t = (1 - Math.cos((Math.PI * i) / U)) / 2, a = (Math.PI * j) / V, c = Math.cos(a);
      pos.push(wide(t) * Math.sign(c) * Math.abs(c) ** 0.72, high(t) * Math.sin(a) ** 0.85 + 0.05, mix(-HL, HL, t)); uv.push(t, 1 - j / V);
      if (i < U && j < V) { const k = i * (V + 1) + j; idx.push(k, k + 1, k + V + 1, k + 1, k + V + 2, k + V + 1); }
    }
    shell.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); shell.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); shell.setIndex(idx); shell.computeVertexNormals();
  }
  const WT = 0.23, seams = (g, W, H, ink, name) => { // panel gaps, wheel slot, thumb buttons, name
    g.strokeStyle = g.fillStyle = ink; g.lineWidth = 7; g.lineCap = "round";
    g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W * 0.5, H / 2); g.stroke();
    [1, -1].forEach((s) => { g.beginPath(); g.moveTo(0, H * (0.5 + s * 0.3)); g.lineTo(W * 0.42, H * (0.5 + s * 0.3)); g.quadraticCurveTo(W * 0.5, H * (0.5 + s * 0.3), W * 0.5, H * (0.5 + s * 0.2)); g.lineTo(W * 0.5, H / 2); g.stroke(); });
    g.beginPath(); g.ellipse(W * WT, H / 2, W * 0.115, H * 0.062, 0, 0, 7); g.fill();
    g.lineWidth = 5; [[0.4, 0.13], [0.545, 0.12]].forEach(([x, w]) => { g.beginPath(); g.roundRect(W * x, H * 0.845, W * w, H * 0.05, 24); g.stroke(); });
    if (name) { g.fillStyle = "#8f83ad"; g.font = "800 58px Archivo, sans-serif"; g.fillText("imran", W * 0.72, H * 0.79); }
  };
  const skin = tex(paper(2048, 1024, (g, W, H) => { g.fillStyle = "#e6e1f0"; g.fillRect(0, 0, W, H); seams(g, W, H, "#08060e", true); }));
  const relief = tex(paper(2048, 1024, (g, W, H) => { g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.filter = "blur(2px)"; seams(g, W, H, "#000"); }), false);
  const body = new THREE.Mesh(shell, new THREE.MeshPhysicalMaterial({ map: skin, bumpMap: relief, bumpScale: 3, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, side: THREE.DoubleSide }));
  desk.add(body);
  const wheel = new THREE.Group(), WR = 0.47; wheel.position.set(0, high(WT) - 0.12, mix(-HL, HL, WT)); desk.add(wheel);
  {
    const outline = new THREE.Shape(), teeth = 46;
    for (let i = 0; i <= teeth * 8; i++) { const a = (i / (teeth * 8)) * Math.PI * 2, r = WR + 0.017 * Math.tanh(2.6 * Math.sin(a * teeth)); outline[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
    const tyre = new THREE.ExtrudeGeometry(outline, { depth: 0.16, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.045, bevelSegments: 4, curveSegments: 4 }); tyre.translate(0, 0, -0.08); tyre.rotateY(Math.PI / 2);
    wheel.add(new THREE.Mesh(tyre, new THREE.MeshStandardMaterial({ color: 0x1b1626, roughness: 0.62 })));
    const rim = new THREE.CylinderGeometry(WR * 0.8, WR * 0.8, 0.27, 64); rim.rotateZ(Math.PI / 2); wheel.add(new THREE.Mesh(rim, new THREE.MeshStandardMaterial({ color: 0xa77bfa, metalness: 1, roughness: 0.24 })));
    const hub = new THREE.CylinderGeometry(WR * 0.62, WR * 0.62, 0.29, 64); hub.rotateZ(Math.PI / 2); wheel.add(new THREE.Mesh(hub, new THREE.MeshStandardMaterial({ color: 0x120e1c, roughness: 0.5 })));
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1 })); floor.rotation.x = -Math.PI / 2; desk.add(floor);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 7.4), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(paper(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 30, 128, 128, 128); r.addColorStop(0, "rgba(6,3,16,.95)"); r.addColorStop(0.45, "rgba(6,3,16,.6)"); r.addColorStop(1, "rgba(6,3,16,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); })) })); shade.rotation.x = -Math.PI / 2; shade.position.y = 0.012; desk.add(shade);
  // out-of-focus lights far behind
  const orb = tex(paper(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,.75)"); r.addColorStop(0.72, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }));
  const orbs = [[9, 2.6, -5, 1.6, 0x8b5cf6], [10, 4.4, -1, 2.4, 0x6d3beb], [9, 1.6, 1.5, 1.1, 0xd8b4fe], [11, 3.4, 5, 2, 0x8b5cf6], [10, 5.2, -8, 1.8, 0xa77bfa], [9, 3.2, 3.4, 0.9, 0xe9d5ff]].map(([x, y, z, s, color]) => { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: orb, color, transparent: true, opacity: 0.2, fog: false, depthWrite: false })); o.position.set(x, y, z); o.scale.setScalar(s); desk.add(o); return o; });
  const key = new THREE.SpotLight(0xffffff, 120, 0, 0.5, 0.9); key.position.set(-3.5, 6.5, -5); key.target.position.set(0, 0.9, -0.8); desk.add(key, key.target);
  const edge = new THREE.PointLight(0x8b5cf6, 60); edge.position.set(3.4, 2.4, -2.6); desk.add(edge);
  const redraw = []; // painted once now, and again when the web fonts have arrived
  const live = (w, h, draw) => { const c = paper(w, h, draw), t = tex(c); redraw.push(() => { const g = c.getContext("2d"); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; }); return t; };
  const tiles = HERO_TOOLS.map(({ name, bg, edge: rim, draw }) => {
    const m = new THREE.Group(), front = (w, h, y, map) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, map })); o.position.set(0, y, 0.062); m.add(o); };
    m.add(new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.5, 0.12, 5, 0.055), new THREE.MeshStandardMaterial({ color: 0x1a1130, roughness: 0.35 })));
    front(0.5, 0.5, 0, live(256, 256, (g) => { g.beginPath(); g.roundRect(5, 5, 246, 246, 54); g.save(); g.clip(); g.fillStyle = typeof bg === "function" ? bg(g) : bg; g.fillRect(0, 0, 256, 256); draw(g); g.restore(); g.beginPath(); g.roundRect(5, 5, 246, 246, 54); g.strokeStyle = rim; g.lineWidth = 9; g.stroke(); }));
    front(0.88, 0.165, -0.36, live(512, 96, (g) => { // its name on a small tag
      g.font = "700 44px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; const w = Math.min(504, g.measureText(name).width + 52);
      g.fillStyle = "#F8F7FF"; g.beginPath(); g.roundRect(256 - w / 2, 10, w, 76, 38); g.fill(); g.fillStyle = "#21143A"; g.fillText(name, 256, 50, w - 40);
    }));
    desk.add(m); return m;
  });
  let spin = 0, flick = 0;
  function mouseShot(t, dt, s) {
    flick += push * 0.5; push = 0;
    const beat = (s % 1.15) / 1.15, stroke = calm ? 0 : 5.2 * Math.max(0, Math.sin(clamp(beat / 0.62) * Math.PI)); // a finger pulls, lifts, pulls again
    const go = (stroke + flick * 14) * dt; flick *= Math.exp(-dt * 5); spin += go; wheel.rotation.x = -spin;
    const n = tiles.length;
    tiles.forEach((m, i) => { // rise out of the wheel, travel over it, drop back in
      const u = (((spin * 0.12 + 0.93 - i / 3) % (n / 3)) + n / 3) % (n / 3), k = clamp(u); // three in the air, the rest wait their turn m.visible = u < 1; if (!m.visible) return;
      const a = mix(0.5, 3.0, k), swell = Math.sin(k * Math.PI), r = mix(0.35, 1.12, Math.min(1, swell * 1.5));
      m.position.set(-0.2 * swell, wheel.position.y + Math.sin(a) * r, wheel.position.z + Math.cos(a) * r * 1.12);
      m.quaternion.copy(cam.quaternion); m.rotateZ(mix(-0.5, 0.5, k) + Math.sin(spin * 0.6 + i) * 0.06); m.rotateY(0.25);
      m.scale.setScalar(ease(clamp((swell - 0.18) / 0.4)) * 0.94 + 0.001);
    });
    orbs.forEach((o, i) => (o.position.y += Math.sin(t * 0.4 + i) * 0.0012));
    const m = small(), d = m ? 13.6 : 9.4 - ease(clamp(s / 8)) * 0.7;
    aim([-0.86 * d, 0.2 * d + 0.3, -0.42 * d], [0, 1.02, wheel.position.z], m ? [0.02, 0.17] : [0.13, 0.1]);
    return [desk, cam];
  }

  /* ---------- shot 2: the eye ---------- */
  const eyeMat = new THREE.ShaderMaterial({ depthTest: false, toneMapped: false, uniforms: { r: { value: new THREE.Vector2() }, c: { value: new THREE.Vector2() }, look: { value: new THREE.Vector2() }, t: { value: 0 }, open: { value: 0 }, l: { value: 0 }, z: { value: 1 } },
    vertexShader: "void main(){ gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: `uniform vec2 r, c, look; uniform float t, open, l, z;
    float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
    void main(){
      vec2 p = (gl_FragCoord.xy - r*c)/min(r.y, r.x*1.15)/z;
      float w = 1. - pow(abs(p.x+.02)/.74, 2.1), up = open*.37*w + .02*sin(p.x*3.), lo = -open*.25*w*(1.+.25*p.x) - .035*(1.-open);
      up = mix(lo, up, smoothstep(0., .08, w));
      vec2 q = p - look; float R = .262, d = length(q), a = atan(q.y, q.x), pr = .083 + .006*sin(t*1.7) + .02*(1.-open);
      float k = clamp((d-pr)/(R-pr), 0., 1.);
      // iris: fibres run outwards, a gold collar sits round the pupil
      vec2 dir = q/max(d,1e-4); float fib = fbm(vec2(dir.x*9., dir.y*9.) + k*1.1 + 20.), fine = n(dir*46. + k*2.2 + 40.), web = fbm(dir*22. + vec2(k*3., 9.));
      vec3 iris = mix(vec3(.30,.13,.72), vec3(.80,.62,1.), smoothstep(.25,.8,fib)*.8 + fine*.25);
      iris = mix(iris, vec3(.98,.76,.50), smoothstep(.42,.02,k + (web-.5)*.55)*.85);
      iris *= .55 + .75*fine*web*1.9; iris *= 1. - .82*smoothstep(.72,1.02,k + (fib-.5)*.12); iris *= smoothstep(-.02,.1,k);
      iris *= .75 + .65*smoothstep(.25,-.3,q.y + q.x*.4);
      vec3 white = mix(vec3(.80,.74,.86), vec3(.42,.32,.55), smoothstep(.2,.68,abs(p.x))) * (.86 + .1*fbm(p*9.));
      white = mix(white, vec3(.72,.36,.52), smoothstep(.55,.75,fbm(vec2(p.x*5., p.y*26. + fbm(p*8.)*3.)))*.28*smoothstep(.26,.6,abs(p.x)));
      vec3 ball = mix(iris, white, smoothstep(R-.008, R+.012, d));
      ball *= mix(.22, 1., smoothstep(0., .13, up-p.y)); ball *= mix(.7, 1., smoothstep(0., .05, p.y-lo));
      vec2 g = q - vec2(.085,.095); float win = smoothstep(.012,0.,max(abs(g.x + g.y*.2)-.026, abs(g.y - g.x*.1)-.05));
      ball += win*.95 + .10*smoothstep(.09,0.,length(q+vec2(.1,.11)));
      ball += vec3(1.,.9,1.)*.5*smoothstep(.007,0.,abs(p.y-lo-.012))*smoothstep(.45,.7,n(vec2(p.x*14.,2.)))*open;
      // skin, lit from one side
      float out1 = max(p.y-up, lo-p.y), pores = fbm(p*46.)*.5 + n(p*130.)*.25 + fbm(p*vec2(9.,16.))*.45;
      float lit = smoothstep(.95,-.55, p.x + p.y*.55)*.75 + .25*smoothstep(-.1,-.5,p.y);
      vec3 dark = mix(vec3(.045,.022,.085), vec3(.66,.38,.60), lit*.95), day = mix(vec3(.62,.46,.78), vec3(.98,.85,.95), lit);
      vec3 sk = mix(dark, day, l) * (.68 + .5*pores);
      float crease = p.y - (.09 + open*.40*max(w,0.) + .02*sin(p.x*4.));
      sk *= 1. - .55*smoothstep(.035,0.,abs(crease))*smoothstep(-.2,.4,w); sk *= 1. - .6*smoothstep(.11,0.,out1); sk += vec3(.75,.34,.48)*.24*smoothstep(.03,0.,abs(lo-p.y-.012))*smoothstep(0.,.3,w);
      vec3 col = mix(ball, sk, smoothstep(-.003,.005,out1));
      // lashes
      float du = p.y-up, bend = p.x*(1.+du*1.4) - du*.12, hair = 0.;
      for (int i=0;i<2;i++){ float f = float(i), x = bend*(34.+f*9.)+f*.4, id = floor(x), len = (.15 + .1*h(vec2(id,f+3.)))*smoothstep(0.,.35,w), y = (du + .012 + .02*open)/len;
        float off = (h(vec2(id,f))-.5)*.5*y; hair = max(hair, smoothstep(.17*(1.-y)+.02, 0., abs(fract(x)-.5+off))*step(0.,y)*step(y,1.)); }
      col = mix(col, mix(vec3(.02,.01,.04), vec3(.14,.07,.24), l), hair*.94);
      float far = length(p*vec2(.75,1.)); vec3 bg = mix(vec3(.022,.012,.045), vec3(.905,.865,.99), l);
      col = mix(col, bg, smoothstep(.55,1.15,far)); col += (h(gl_FragCoord.xy+fract(t))-.5)*.03;
      gl_FragColor = vec4(col,1.);
    }` });
  const eye = new THREE.Scene(); eye.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), eyeMat));
  function eyeShot(t, dt, s) {
    const u = eyeMat.uniforms, m = small(), jump = Math.floor(t / 1.3), dart = (k) => (Math.sin(jump * 12.9 + k * 78.2) * 43758.5) % 1;
    gl.getDrawingBufferSize(u.r.value); u.c.value.set(m ? 0.5 : 0.66, m ? 0.62 : 0.56); u.t.value = t; u.l.value = +isLight(); u.z.value = (m ? 0.72 : 1) * (1.05 + s * 0.025);
    u.look.value.x += (clamp(pointer.sx * 0.07 + dart(1) * 0.015, -0.1, 0.1) - u.look.value.x) * Math.min(1, dt * 14); u.look.value.y += (clamp(pointer.sy * 0.035 + dart(2) * 0.01, -0.05, 0.05) - u.look.value.y) * Math.min(1, dt * 14);
    u.open.value = ease(clamp((s - 0.35) / 0.45)) * (1 - ease(clamp((s - 2.55) / 0.09)) + ease(clamp((s - 2.68) / 0.16)));
    return [eye, flat];
  }

  /* ---------- shot 3: the lens ring ---------- */
  const kit = stageOf(), lens = new THREE.Group(), grip = new THREE.Group(); lens.add(grip); kit.add(lens);
  const ink = new THREE.MeshStandardMaterial({ color: 0x14101d, roughness: 0.42, metalness: 0.35 });
  const tube = (r, x, w, mat = ink, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, w, 128, 1); g.rotateZ(-Math.PI / 2); const o = new THREE.Mesh(g, mat); o.position.x = x; lens.add(o); return o; };
  tube(1.5, -2.6, 2); const numbers = [["#14101d", "#cfc6e2", "#D8B4FE"], ["#ece7f7", "#21143A", "#6D3BEB"]].map(([bg, fg, hot]) => tex(paper(4096, 256, (g, W, H) => { // aperture numbers engraved round the barrel
    g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = "center"; g.font = "700 92px Archivo, sans-serif";
    for (let k = 0; k < 24; k++) { const x = ((k + 0.5) / 24) * W; g.save(); g.translate(x, 128); g.rotate(-Math.PI / 2); g.fillStyle = k % 6 === 2 ? hot : fg; g.fillText(["1.4", "2", "2.8", "4", "5.6", "8"][k % 6], 0, 32); g.restore(); g.fillStyle = fg; g.fillRect(x - 3, 226, 6, 30); }
  }))), scale = tube(1.56, -1.25, 0.8, new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.3 }));
  tube(1.62, -0.78, 0.1, new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 1, roughness: 0.25 }));
  const coreMat = new THREE.MeshStandardMaterial({ roughness: 0.8 }), ribMat = new THREE.MeshStandardMaterial({ roughness: 0.5 });
  { const core = new THREE.CylinderGeometry(1.6, 1.6, 1.3, 128); core.rotateZ(Math.PI / 2); grip.add(new THREE.Mesh(core, coreMat));
    const N = 110, ribs = new THREE.InstancedMesh(new RoundedBoxGeometry(1.2, 0.11, 0.055, 3, 0.02), ribMat, N), o = new THREE.Object3D();
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; o.position.set(0, Math.cos(a) * 1.63, Math.sin(a) * 1.63); o.rotation.x = a; o.updateMatrix(); ribs.setMatrixAt(i, o.matrix); } grip.add(ribs); }
  tube(1.62, 0.95, 0.6); tube(1.66, 1.32, 0.16, new THREE.MeshStandardMaterial({ color: 0x2a2438, metalness: 0.9, roughness: 0.3 }));
  { const face = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.62, 96), ink); face.rotation.y = Math.PI / 2; face.position.x = 1.41; lens.add(face);
    const g = new THREE.SphereGeometry(2.1, 64, 32, 0, Math.PI * 2, 0, 0.56); g.rotateZ(-Math.PI / 2); const glass = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0x1b0b3d, roughness: 0.04, metalness: 0.2, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.8, envMapIntensity: 1.8 })); glass.position.x = -0.46; lens.add(glass); }
  const lamp1 = new THREE.PointLight(0xffffff, 60), lamp2 = new THREE.PointLight(0x8b5cf6, 90); lamp1.position.set(-1.5, 4.5, 3); lamp2.position.set(4, -1.5, 3); kit.add(lamp1, lamp2);
  let ring = 0;
  function lensShot(t, dt, s) {
    ring += push * 0.5; push = 0;
    const go = calm ? 0 : Math.sin(clamp((s - 0.3) / 1.2) * Math.PI) * 1.1 - Math.sin(clamp((s - 1.8) / 1) * Math.PI) * 0.8; ring += go * dt;
    grip.rotation.x = ring; scale.rotation.x = ring * 0.35 + 0.2; lens.rotation.set(0, -0.5, 0.2);
    const m = small(), d = m ? 16 : 7.4 - s * 0.16; aim([0.4, 0.9, d], [0, 0, 0], m ? [0, 0.15] : [0.17, 0.06]);
    return [kit, cam];
  }

  /* ---------- shot 4: colour panel ---------- */
  const room = stageOf(), pc = document.createElement("canvas"); pc.width = 1536; pc.height = 768; const pg = pc.getContext("2d"), pt = tex(pc);
  const panel = new THREE.Mesh(new RoundedBoxGeometry(6, 3, 0.1, 4, 0.05), new THREE.MeshStandardMaterial({ color: 0x0d0916, roughness: 0.5 })), glass = new THREE.Mesh(new THREE.PlaneGeometry(5.86, 2.93), new THREE.MeshBasicMaterial({ map: pt, toneMapped: false, fog: false })); glass.position.z = 0.056; panel.add(glass); room.add(panel, new THREE.PointLight(0x8b5cf6, 30));
  const hue = pg.createConicGradient(-Math.PI / 2, 0, 0); ["#C084FC", "#F0649B", "#F9A24B", "#E6DE62", "#5BD98C", "#52B8F5", "#7C5CF8", "#C084FC"].forEach((c, i, a) => hue.addColorStop(i / (a.length - 1), c));
  function panelShot(t, dt, s) {
    pg.fillStyle = "#0f0a1a"; pg.fillRect(0, 0, 1536, 768); pg.textAlign = "center";
    ["Lift", "Gamma", "Gain"].forEach((name, i) => {
      const on = i === 1, k = ease(clamp((s - 0.4 - i * 0.15) / 1.6)), px = Math.sin(s * 1.1 + i * 2.1) * 52 * k, py = Math.cos(s * 0.9 + i * 1.7) * 46 * k;
      pg.save(); pg.translate(268 + i * 500, 372);
      pg.fillStyle = "#f8f7ff"; pg.font = "700 44px Archivo, sans-serif"; pg.fillText(name, 0, -230);
      pg.strokeStyle = hue; pg.lineWidth = 20; pg.beginPath(); pg.arc(0, 0, 172, 0, 7); pg.stroke();
      const f = pg.createRadialGradient(px, py, 0, 0, 0, 160); f.addColorStop(0, "rgba(167,123,250,.38)"); f.addColorStop(1, "rgba(167,123,250,.02)"); pg.fillStyle = f; pg.beginPath(); pg.arc(0, 0, 160, 0, 7); pg.fill();
      pg.strokeStyle = "rgba(248,247,255,.35)"; pg.lineWidth = 2; pg.beginPath(); pg.moveTo(-160, 0); pg.lineTo(160, 0); pg.moveTo(0, -160); pg.lineTo(0, 160); pg.stroke();
      pg.fillStyle = "#fff"; pg.beginPath(); pg.arc(px, py, on ? 15 : 11, 0, 7); pg.fill(); if (on) { pg.fillStyle = "#fff"; pg.strokeStyle = "#0f0a1a"; pg.lineWidth = 4; pg.beginPath(); pg.moveTo(px, py); pg.lineTo(px + 14, py + 52); pg.lineTo(px + 26, py + 34); pg.lineTo(px + 48, py + 34); pg.closePath(); pg.fill(); pg.stroke(); }
      [px, -py, px * 0.4 + py].forEach((v, j) => { const x = (j - 1) * 130; pg.fillStyle = "#1e1530"; pg.beginPath(); pg.roundRect(x - 56, 226, 112, 62, 12); pg.fill(); pg.fillStyle = "#f8f7ff"; pg.font = "600 30px 'JetBrains Mono', monospace"; pg.fillText((v / 400).toFixed(2), x, 267); pg.fillStyle = ["#F0649B", "#5BD98C", "#7C5CF8"][j]; pg.fillRect(x - 56, 300, 112, 7); });
      pg.restore();
    });
    pt.needsUpdate = true; panel.rotation.set(-0.12, -0.52 + s * 0.03, 0.05);
    const m = small(); aim([0, 0.2, (m ? 17 : 12.4) - s * 0.25], [0, 0, 0], m ? [0, 0.17] : [0.21, 0.17]);
    return [room, cam];
  }

  /* ---------- camera and theme ---------- */
  function aim(from, to, [ox, oy]) { // ox, oy: how far the subject sits from the middle, as a part of the screen
    cam.position.set(from[0], from[1] + pointer.sy * 0.25, from[2]); cam.lookAt(...to); cam.translateX(pointer.sx * 0.3); cam.lookAt(...to);
    const w = canvas.clientWidth, h = canvas.clientHeight; cam.setViewOffset(w, h, -ox * w, oy * h, w, h);
  }
  function paint() {
    const l = isLight();
    [desk, kit, room].forEach((s) => { s.background.set(l ? 0xe4d8fb : 0x090612); s.fog.color.copy(s.background); s.environment = env[+l]; });
    ink.color.set(l ? 0xe4dcf5 : 0x14101d); coreMat.color.set(l ? 0x9a86cc : 0x0c0912); ribMat.color.set(l ? 0xd9cdf2 : 0x1d1828); scale.material.map = numbers[+l]; scale.material.needsUpdate = true;
    gl.toneMappingExposure = l ? 0.95 : 1.05; floor.material.color.set(l ? 0xcdb9f5 : 0x0f0a1b); shade.material.opacity = l ? 0.4 : 1; key.intensity = l ? 60 : 120; orbs.forEach((o) => (o.material.opacity = l ? 0.45 : 0.2));
  }
  addEventListener("themechange", paint); paint();
  let sharp = Math.min(devicePixelRatio, small() ? 1.5 : 1.75), slowFor = 0;
  const fit = () => { if (!canvas.clientWidth) return; gl.setPixelRatio(sharp); gl.setSize(canvas.clientWidth, canvas.clientHeight, false); cam.aspect = canvas.clientWidth / canvas.clientHeight; cam.updateProjectionMatrix(); };
  new ResizeObserver(fit).observe(canvas); fit();
  Promise.all(["800 90px Archivo", "700 44px Inter", "italic 700 90px 'Playfair Display'"].map((f) => document.fonts.load(f))).then(() => redraw.forEach((f) => f())).catch(() => {});

  const SHOTS = [[mouseShot, 12], [eyeShot, 3.6], [lensShot, 3.4], [panelShot, 3.6]];
  let shot = 0, s = 0; const want = /[?&]shot=(\d)/.exec(location.search); if (want) shot = +want[1] % 4;
  return (t, dt) => {
    if (!onScreen()) return;
    slowFor = Math.max(0, slowFor + (dt > 0.021 && dt < 0.05 ? dt : -dt)); if (slowFor > 0.8 && sharp > 0.8) { sharp = Math.max(0.8, sharp * 0.8); slowFor = 0; fit(); } // slow device: fewer pixels, same film
    s += dt; const len = SHOTS[shot][1];
    if (s > len && !calm && !want) { shot = (shot + 1) % SHOTS.length; s = 0; push = 0; }
    pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 5); pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 5);
    const hide = calm || want ? 0 : Math.max(1 - clamp(s / 0.45), clamp((s - len + 0.25) / 0.25)); // each cut goes out of focus and back
    canvas.style.filter = hide > 0.01 ? `blur(${(hide * 22).toFixed(1)}px)` : ""; canvas.style.opacity = (1 - hide * 0.9).toFixed(2);
    gl.render(...SHOTS[shot][0](t, dt, s));
  };
})();
export const drawFilm = film || (() => {});
