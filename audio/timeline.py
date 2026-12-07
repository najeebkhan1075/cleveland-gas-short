# Cleveland Gas picture/sound timeline. DUR is the measured
# voice.wav duration; every beat is anchored to words.json (sentence-by-sentence
# estimated timings) and sentences.json (exact sentence starts).
import json
import os
import wave

FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")


def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()


DUR = _voice_dur()                       # 67.599 s (measured)
TOTAL = int(round(DUR * FPS))
fr = lambda f: f / FPS

WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))


def word_start(word, occurrence=0):
    """start time of the n-th occurrence of a word in words.json"""
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])


def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])


# sentence starts (exact, from sentences.json) -- the reliable anchors
SENT = {0: 0.0, 1: 4.73, 2: 9.825, 3: 15.454, 4: 20.661, 5: 23.736, 6: 26.221, 7: 27.191, 8: 31.697, 9: 33.481, 10: 38.744, 11: 42.436, 12: 47.475, 13: 49.259, 14: 52.699, 15: 57.681, 16: 62.889, 17: 64.757}

# ---- anchors from the narration (words.json / sentences.json) ----
# Legacy names kept so music.py / sfx.py / mix.py need no structural changes.
HOOK_END = SENT[1]                       # 5.729 hook -> setting
SETTING_END = SENT[3]                    # 14.004 dangerous secret
HOOP = SENT[3]
SLIP = 22.551                           # nobody tested
BURST_SENT = SENT[8]                     # roll sentence (dropout)
BURST = 32.994                             # final list begins
NOWARN = SENT[5]
BLAST = 33.733                             # capsize completes
WALL = 34.6
GALLONS = 38.32
WAVE = SENT[7]
TEA = SENT[12]
WAKE = SENT[11]
SNAP = 32.994
DIED2 = SENT[11]
LUCKILY = SENT[10]
UNLUCKY = SENT[11]
VAT = SENT[12]
HOOPS = SENT[10]
STRAIN = 53.853
BALLOON = SENT[13]
POP = 51.6                              # bookcase tips
AFTER = SENT[14]
CENTURY = SENT[14]
THEATRE = SENT[16]
STILL = SENT[16]
END = DUR

# music dropout: silent from ignition through fire/second tank, returns at Luckily
QUAKE = BURST
DROPOUT_START = QUAKE
RETURN = LUCKILY
CRASH = SNAP
BOWL_ANALOGY = SENT[12]
LAKE = THEATRE

# music sections (name, start, end) — also the mix level-automation sections.
# "action" is the 2 s build into the burst (snare roll into the dead stop);
# the burst itself is the dropout.
SECTIONS = [
    ("hook", 0.0, HOOK_END),
    ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE),
    ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY),
    ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE),
    ("callback", LAKE, DUR),
]


def words(path):
    return json.load(open(path, encoding="utf-8"))
