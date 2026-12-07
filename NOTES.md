# Cleveland Gas Explosion 1944 — build notes
Queue-3 #6, build-ahead. Platform assigned later (next free).
Platform-agnostic: GitHub workflow prepared locally at
~/workspace/cleveland-gas-workflow-render.yml (20 chunks 0-2062,
env-mode CHUNK_START/CHUNK_END/SCALE, jpeg frames %05d.jpeg,
stitch image2 -framerate 30 before -i, explicit maps, no -shortest)
+ modal/ folder (adapted from london-beer-flood-short/modal pattern
via knickerbocker-short, volume cleveland-gas-frames, 2063 frames,
42x50 chunks). Repo has NO .github/workflows (workflow added by
parent at launch). Env-mode render-frames.mjs: jpeg .jpeg names.
- Facts verified 2026-12-07 (Wikipedia, WRHS, Cleveland Police Museum,
  POSCO LNG history): 20 Oct 1944, East Ohio Gas Co near Lake Erie,
  Tank No.4 LNG seam leak ~2:30pm, vapour heavier than air flowed via
  gutters/catch basins into sewers, ignited ~2:40pm, street/sewer fire,
  manhole covers skyward, second tank ~20 min later, 130 died (some
  sources 131), 79 homes destroyed, brittle 3.5% nickel wartime steel
  suspected, no adequate dike, lessons: tougher cryogenic steel,
  containment, setback distance.
- SENSITIVE: no death jokes, no bodies, no people in vapour/fire
  shots (1/5/6), firefighters distant + memorial wreath, music
  dropout ignition->Luckily (32.994-38.744).
- Script 240 words 18 sentences, voice avocado_v2:vdc_3756
  speed135, 68.758s, 2063 frames, words scale 0.9471.
  Mix -14.0 LUFS, true peak -1.2 dBTP, music +3 / SFX -6.
- Shots: 0-142 hook vapour+sewer fire golden, 142-295 plant/lake,
  295-464 LNG shrink balloon, 464-620 Tank Four crack, 620-816
  vapour gutter flow, 816-1162 ignite/second tank, 1162-1424
  firefighters/memorial, 1424-1581 dry-ice sink, 1581-1730
  investigators/dike model, 1730-2063 dike rises/memorial golden.
- World: 3 sphere tanks + cylinder Tank Four, factory, houses,
  street/manholes/catch basins, vapour river, HDR flames, flying
  covers, smoke, sink fog, cracked plate, containment dike ring.
  Stills inspected with fix rounds (tree sightline, crack on surface,
  frost size, vapour contrast, sink rim/scale, plate facing, wreath).
- tsc clean. On finish verify exactly 2063 frames, 1440x2560,
  30fps, ending, blackdetect; numbered delivery + Drive
  "3D 2k shorts" + title/hashtags (parent assigns number/platform).
