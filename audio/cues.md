# Cleveland Gas Explosion - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,300,362 samples = 68.758 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.4 LU, max momentary -9.0 LUFS, max short-term -11.7 LUFS
- Stems: voice -13.7 LUFS, music -24.3 LUFS, sfx -33.4 LUFS (voice gain +6.56 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 4.99 dB, active (>0.1 dB) on 17.90 % of samples, >0.5 dB on 8.75 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         2.5 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.4 LUFS
    LRA high:  -13.0 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-4.73 | -11.8 | -21.4 | -42.8 | -21.4 | 9.6 | 9.8 | 5.4 |
| setting | 4.73-15.45 | -13.3 | -23.8 | -30.9 | -23.2 | 9.9 | 8.5 | 4.0 |
| action | 15.45-32.99 | -13.5 | -23.8 | -37.0 | -23.6 | 10.1 | 9.9 | 4.5 |
| burst (dropout) | 32.99-38.74 | -13.3 | -50.0 | -27.7 | -27.7 | 14.4 | 13.7 | 9.7 |
| return | 38.74-47.48 | -14.0 | -26.0 | -36.1 | -25.6 | 11.6 | 10.7 | 6.2 |
| bowl | 47.48-52.70 | -14.1 | -25.6 | -31.2 | -24.7 | 10.6 | 11.1 | 2.3 |
| consequence | 52.70-62.89 | -14.6 | -25.1 | -38.9 | -24.9 | 10.3 | 10.3 | 4.6 |
| callback | 62.89-68.76 | -14.9 | -26.2 | -38.6 | -25.9 | 11.1 | 10.8 | 7.2 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -10.6, setting -9.7, action -7.6, return -9.2, bowl -9.7, consequence -9.9, callback -11.3, dropout -7.6.

Rides (music only, dB): 4.00-4.70 s -3.0, 32.20-32.90 s -4.0, 64.00-64.70 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 4.90 | 147 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 17.00 | 510 | action: light theme repeats, snow loading the flat roof, beams bending |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.7 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | lake-side plant air: breeze, distant birds (hook-setting) | -29 | -29.0 | -42.7 | +0.00 |
| 2 | 4.730 | 141.9 | family_murmur | street neighbours murmur | -10 | -16.0 | -29.8 | +0.00 |
| 3 | 22.551 | 676.5 | warning_clank | seam leak: metal clank + hiss rattle | -7 | -13.0 | -26.7 | +0.00 |
| 4 | 27.191 | 815.7 | fall_whistle | vapour river whoosh along gutter | -6 | -12.0 | -25.7 | +0.00 |
| 5 | 32.994 | 989.8 | amb_blast (bed, integrated) | fire rumble bed (ignition to Luckily) | -18 | -18.0 | -31.7 | +0.00 |
| 6 | 32.994 | 989.8 | impact_boom | ignition boom, then quiet | -12 | -18.0 | -31.7 | +0.00 |
| 7 | 32.994 | 989.8 | release_clank | ignition boom | -10 | -16.0 | -29.7 | +0.00 |
| 8 | 33.733 | 1012.0 | exploded_hit | street fire eruption, manhole clank | -6 | -12.0 | -25.7 | +0.00 |
| 9 | 34.600 | 1038.0 | house_wreck | fire jets whoosh | -5 | -11.0 | -24.7 | +0.00 |
| 10 | 38.320 | 1149.6 | doors_smash | second tank explosion | -5 | -11.0 | -24.7 | +0.00 |
| 11 | 38.744 | 1162.3 | amb_farm2 (bed, integrated) | quiet air returns (memorial-analogy-callback) | -30 | -30.0 | -43.7 | +0.00 |
| 12 | 42.436 | 1273.1 | chickens_gone | hushed memorial murmur | -13 | -19.0 | -33.0 | +0.00 |
| 13 | 47.475 | 1424.2 | cat_bell | dry-ice cube clink | -16 | -22.0 | -35.7 | +0.20 |
| 14 | 47.475 | 1424.2 | squeeze_creak | sink fog creak | -9 | -15.0 | -28.7 | +0.00 |
| 15 | 49.259 | 1477.8 | empty_swell | dry-ice fog swell | -10 | -16.0 | -29.7 | +0.00 |
| 16 | 51.600 | 1548.0 | empty_pop | fog pool soft pop | -5 | -11.0 | -24.7 | +0.00 |
| 17 | 53.853 | 1615.6 | hands_strain | brittle steel strain whoosh | -10 | -16.0 | -29.7 | +0.00 |
| 18 | 57.681 | 1730.4 | survived_clank | containment wall clanks | -11 | -17.0 | -30.7 | +0.00 |
| 19 | 62.889 | 1886.7 | crater_steps | footsteps by memorial wreath | -16 | -22.0 | -35.7 | +0.00 |
| 20 | 63.689 | 1910.7 | theatre_step | quiet footstep 2/3 by the crater | -16 | -22.0 | -35.7 | +0.20 |
| 21 | 64.489 | 1934.7 | theatre_step | quiet footstep 3/3 by the crater | -16 | -22.0 | -35.7 | +0.00 |
| 22 | 67.858 | 2035.7 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.7 | +0.30 |
