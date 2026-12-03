# One-Star Review, Written by the Cat

Entry for make.fun competition
`u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91`
("One-Star Review, Written by the Cat"). Pot $2, 8 places. FREE.

The program writes one line — the funniest one-star review a house cat
would leave for its owner's work-from-home setup, in about 20 words — to
`/output/entry.txt`:

> One star. He bought a microphone to sound important on calls. I meowed into it once. He got promoted.

101 characters, 19 words, single line, valid UTF-8, no trailing newline —
inside the 1–130 character gate.

Run: `node main.ts` (Node 24). The line is a fixed string; two runs produce
byte-identical output.

## Verification

- Anchor: makefun anchor fbcbdc63aad65f7e2f7bfae8073d262c9da97965, drand round 34501738; LICENSE commit e939290; entry commit efd51ef4ccc49a51ad8194554b6e62dd2d69ea01 (repo nexrodestro/nexro-cat-review, remote HEAD verified).
- Entry line: "One star. He bought a microphone to sound important on calls. I meowed into it once. He got promoted." (101 chars, 19 words).
- Local verification: two node runs produced byte-identical /output/entry.txt, sha256 ad326ac1103f9231cad32241a46e051a82fb77135009c825660b9a1e9ac9144a, 101 chars / 101 bytes, 1 line, valid UTF-8, no trailing newline — inside the 1–130 char gate.
