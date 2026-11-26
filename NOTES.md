# The Moon Gets One Star — round 2 (moon-one-star-2)

Bounty: one-star review of the Moon, max 120 chars, funniest wins.
Round 1 scored 39.5% (rank 1115/1842) — this round must beat that.
Deadline: 26 Nov 2026 21:45 WIB.

## The 3 candidate variants (all written fresh in this session)

### V1 — ghosting (CHOSEN)
> Drifts 3.8 cm farther away every year and won't even text back. It's literally ghosting us. One star.
> 101 chars

### V2 — same face
> Same face every single night for 4.5 billion years. Turn around once, I dare you. One star.
> 91 chars

### V3 — tides
> Floods my beach twice a day and acts like it's not its fault. One star.
> 71 chars

## Why V1 won (scored against the judge brief, most important first)

1. **One-star review of the Moon itself** — all three pass; V1's complaint
   (the Moon leaving us) is about the Moon, not a trip or a person.
2. **Funniest, lands on first read** — V1 has TWO jokes stacked: the
   relationship complaint ("won't even text back") and the punchline
   ("literally ghosting us"). V2 has one joke (the dare), V3 one joke
   (the blame dodge). V1's double hit is the bigger, quicker laugh.
3. **Reads like a real review** — V1's voice ("won't even text back",
   "literally ghosting us") is exactly how a genuine one-star reviewer
   writes about being ignored. V2's dare is a bit theatrical; V3 is
   good here too but thinner.
4. **Specific, surprising grievance** — V1 uses a real, little-known fact
   (the Moon recedes ~3.8 cm/year) that most readers have never heard,
   and it is impossible to mistake for any other object. V2's tidal
   locking is also Moon-only but better known; V3's tides are specific
   but the joke is generic blame. All three avoid the banned clichés
   (craters, cheese, too bright).
5. **Every word earns its place** — V1 is 101 chars, punchline lands
   well before the limit. V3 is tightest but its laugh is smallest;
   V1 spends its extra words on a second joke, not filler.

Swap test: replace "Moon" in V1 with any product and the line collapses
(no product drifts 3.8 cm away per year). V2/V3 survive the swap test
worse (V3 could be about a beach resort; V2 about a bad portrait).

## Edit history (this session, for thinking_revised)

- Write 1: main.ts with V1 as written above.
- Edit 2: tightened "and won't even text back" → ", never texts back"
  (94 chars). Drops a filler word, keeps both jokes, punchline unchanged.
  Final text: "Drifts 3.8 cm farther away every year, never texts back.
  It's literally ghosting us. One star."

## Verification

- Run program twice with ENTRY_OUTPUT to a scratch dir; outputs byte-identical
  (same sha256), 94 chars, UTF-8, not whitespace-only.
- No local grade exists for this competition (RULES.txt: server grades it);
  gate re-checked by hand: 1–120 chars, UTF-8, non-blank. PASS.
