// Cleveland East Ohio Gas explosion, 20 Oct 1944. Timed to voice/words.json (240 words, 68.758 s). Sensitive: no people in fire.
export const FPS = 30;
export const TOTAL = 2063;
export const D0 = 0.0;
export const PARK: V3 = [70, D0, -75];
export const POND_AT: V3 = [70, D0, -75];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const EXPLODE = 32.994; // "ignited" (kick)
export const PATCH = 60.49; // containment walls
export const KETTLE = 47.475; // dry-ice sink analogy
export type Light = "day" | "golden";
export type Crowd = "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 142, light: "golden", crowd: "none", tau: (t) => t },
  { id: 2, a: 142, b: 295, light: "day", crowd: "none", tau: (t) => t },
  { id: 3, a: 295, b: 464, light: "day", crowd: "none", tau: (t) => t },
  { id: 4, a: 464, b: 620, light: "day", crowd: "none", tau: (t) => t },
  { id: 5, a: 620, b: 816, light: "day", crowd: "none", tau: (t) => t },
  { id: 6, a: 816, b: 1162, light: "day", crowd: "none", tau: (t) => t },
  { id: 7, a: 1162, b: 1424, light: "golden", crowd: "none", tau: (t) => t },
  { id: 8, a: 1424, b: 1581, light: "day", crowd: "none", tau: (t) => t },
  { id: 9, a: 1581, b: 1730, light: "day", crowd: "none", tau: (t) => t },
  { id: 10, a: 1730, b: TOTAL, light: "golden", crowd: "none", tau: (t) => t },
];
export const XFADE: Record<number, number> = { 2: 8, 7: 10, 8: 8, 10: 10 };
export const FLASH_AT = 142;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera (bridge grammar: glides 18-40 f, creeping holds, rolls) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });


const S1a=(f:number)=>dolly([15,10,28],[0,6,-14],pushK(f,0,0.002),{fov:47});
const S1b=(f:number)=>dolly([-13,9,26],[0,5.5,-14],pushK(f,70,0.0018,0.004,28),{fov:45,roll:-0.04});
const S2a=(f:number)=>dolly([21,15,36],[0,7,-18],pushK(f,142,0.0018),{fov:47});
const S2b=(f:number)=>dolly([-18,13,34],[0,6.5,-18],pushK(f,220,0.0018),{fov:45,roll:0.035});
const S3a=(f:number)=>dolly([13,10,8],[2,7,-20],pushK(f,295,0.0018),{fov:46});
const S3b=(f:number)=>dolly([-9,9,6],[2,7,-20],pushK(f,390,0.002),{fov:44,roll:-0.04});
const S4a=(f:number)=>dolly([14,8.5,7],[3,5.5,-20],pushK(f,464,0.0018),{fov:45});
const S4b=(f:number)=>dolly([11,7.5,5],[4,5,-20],pushK(f,550,0.002),{fov:43,roll:0.035});
const S5a=(f:number)=>dolly([-14,6,24],[1,2.5,-8],pushK(f,620,0.0018),{fov:46});
const S5b=(f:number)=>dolly([13,5,22],[-2,2,-5],pushK(f,725,0.002),{fov:44,roll:-0.04});
const S6a=(f:number)=>dolly([17,12,34],[0,6,-12],pushK(f,816,0.0016),{fov:47});
const S6b=(f:number)=>dolly([-15,11,32],[0,6,-14],pushK(f,990,0.0018),{fov:45,roll:0.04});
const S7a=(f:number)=>dolly([-10,6,25],[0,3.5,-9],pushK(f,1162,0.0016),{fov:45});
const S7b=(f:number)=>dolly([8,5.5,23],[0,3,-8],pushK(f,1300,0.0016),{fov:43,roll:-0.035});
const S8a=(f:number)=>dolly([9,7,21],[0,2.8,-6],pushK(f,1424,0.0018),{fov:44});
const S8b=(f:number)=>dolly([-8,6.5,20],[0,2.8,-6],pushK(f,1505,0.0018),{fov:42,roll:0.035});
const S9a=(f:number)=>dolly([9.5,6.5,18],[0,3.2,-10],pushK(f,1581,0.0018),{fov:45});
const S9b=(f:number)=>dolly([-9,6,17],[0,3.2,-10],pushK(f,1660,0.0018),{fov:43,roll:-0.035});
const S10a=(f:number)=>zoom([19,14,38],[0,6.5,-16],47,pushK(f,1730,0.0015));
const S10b=(f:number)=>dolly([11,10,31],[0,5.5,-14],pushK(f,1910,0.0015),{fov:44,roll:-0.035});
const CAMS: Record<number, Key[]> = {
 1:[{f:0,s:S1a},{f:70,dur:28,s:S1b}],2:[{f:142,s:S2a},{f:220,dur:28,s:S2b}],
 3:[{f:295,s:S3a},{f:390,dur:28,s:S3b}],4:[{f:464,s:S4a},{f:550,dur:26,s:S4b}],
 5:[{f:620,s:S5a},{f:725,dur:28,s:S5b}],6:[{f:816,s:S6a},{f:990,dur:28,s:S6b}],
 7:[{f:1162,s:S7a},{f:1300,dur:26,s:S7b}],8:[{f:1424,s:S8a},{f:1505,dur:24,s:S8b}],
 9:[{f:1581,s:S9a},{f:1660,dur:24,s:S9b}],10:[{f:1730,s:S10a},{f:1910,dur:28,s:S10b}],
};

const KICKS: [number, number][] = [[EXPLODE, 1.0], [38.32, 0.8]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
 {f:0,cInf:0},{f:142,cInf:4,focus:()=>[0,6,-16]},{f:295,cInf:7,focus:()=>[2,7,-20]},
 {f:464,cInf:8,focus:()=>[3,5.5,-20]},{f:620,cInf:6,focus:()=>[0,2.5,-8]},
 {f:816,cInf:3,focus:()=>[0,6,-12]},{f:1162,cInf:7,focus:()=>[0,3,-9]},
 {f:1424,cInf:8,focus:()=>[0,3.2,-6]},{f:1581,cInf:7,focus:()=>[0,3.8,-10]},
 {f:1730,cInf:0},
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
