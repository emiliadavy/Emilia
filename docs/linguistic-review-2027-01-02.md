# Linguistic review — pass 1 (2027-01-02)

Baseline: main commit `7779d38282229ffd88bd161c6aa049b362723462` (25.4.9).
This is a targeted author review, not independent linguistic certification.

## Corpus inventory

The live course builder was evaluated for all 11 languages (en, it, ru, es,
fr, de, pt, zh, ar, hi, ja), all 110 directions and A1–C1, with masculine
speaker preference. The baseline produced 243,281 card occurrences. The first
pass produces 243,285 occurrences in 22,330 topics across 550 combinations.
The increase of four is from previously collapsed pairs becoming distinct.
The post-edit inventory contains 3,622 unique aligned text rows after
sorting language keys: 2,093 with all 11 languages and 1,529 specialized rows
with fewer than 11 translations; this is a content-parity gap, not missing
translations inside the currently supported pair. 115 canonical-prompt
collision signatures were detected before the pass and 105 after it.
A collision can be a correct synonym, homograph, or genuine teaching
ambiguity; do not treat all collisions as mistranslations.

Reproduce the inventory using `node tests/semantic-inventory.cjs --output /tmp/semantic-inventory.json`.
Use `--speaker=f` for female variants. Inventory records IDs, levels, topics,
existing translations, usages and ambiguous prompts so subsequent passes can
review unique material rather than recounting repeated occurrences.

## Corrections in this pass

17 stable card IDs, 44 changed language fields:
- A1: distinguish paternal and maternal grandparent terms consistently, and
  make the specific cousin relationship explicit in all translations.
- A1: improve a casual German/Russian greeting; preserve degree in Portuguese
  (+ feminine counterpart); distinguish Spanish/German morning from tomorrow.
- A1: clarify Hindi short (length) versus small; preserve Japanese possessive
  meaning in two phrases; distinguish Italian/French general and pet-food bowls.
- A2: natural Portuguese rental deposit and Russian clothing-fit expression.
- B1: contextual Russian and Hindi terms for a meeting action point.
- B2: more idiomatic Hindi independent-learning phrase.
- C1: natural Italian oversight phrase and Russian values/decision question.

45 new broad pronunciation hints for the revised wording (including a
Portuguese feminine variant); remain marked approximate. Accepted alternatives
for valid shorter translations are not incorrect distractors; the definitions
practice remains available for the precise grandparent terms.

## Validation

- Syntax, focused family and answer acceptance, placement and study-tip Node
  tests passed.
- Pronunciation regression: 110 directions, 550 level combinations,
  243,285 card occurrences, zero missing readings or base-dependent display;
  1,870 explicit corrected-card checks (17 × 110). 239,830 readings remain
  approximate; no claim that these are independently correct.
- Local browser regression was blocked: the chromium wrapper exists but the
  actual /usr/lib/chromium/chromium executable is absent. Browser/real-device
  validation and independent linguistic review remain pending.

## Follow-up priorities

1. Review the 105 remaining collision signatures; separate valid synonyms,
   real ambiguity and distinctions (including register and punctuation).
2. Review exact relationship and gender in other family phrases, e.g.
   “I have two cousins” and context-specific forms across languages.
3. Review the 1,529 specialized incomplete-language rows for functional and
   content parity; do not remove existing material.
4. Work through the inventory and the grammar, stories, listening and placement
   banks by language and level. Record reviewed IDs, corrections and evidence.
5. Verify pronunciation, dialect choice, and actual audio with qualified
   speakers/references; then run the full browser/device regression.
