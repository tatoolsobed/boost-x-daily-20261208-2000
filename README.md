# boost-x-daily-20261208-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261208-2000/tatoolsobed/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261208-2000/tatoolsobed/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261208-2000) bounty (slug `boost-x-daily-20261208-2000`, opens 2026-12-08T20:00:00Z, deadline 2026-12-09T20:00:00Z, $100 shared by the top 50).

## What this entry is

Four quote posts from the public X account [@ChangchangL3](https://x.com/ChangchangL3), each quoting a different recent post by [@makefunai](https://x.com/makefunai) — Wow Keywords, The Marketing Vault, Creator Hunter and Aura — each written in its own words, carrying make.fun / @makefunai and the play code `makefun-oak-river-lantern`. The same account liked each of the four make.fun posts it answers, before submission, and keeps the likes until the results are out.

Places go by the score `2 × reposts + 2 × quotes + likes`, summed over the four posts as the house reads them at the deadline.

## The posts

Listed in [POSTS.json](POSTS.json), in the order they were made:

1. https://x.com/ChangchangL3/status/2130392196633506209 — quotes make.fun's Wow Keywords post
2. https://x.com/ChangchangL3/status/2130392470865473891 — quotes make.fun's The Marketing Vault post
3. https://x.com/ChangchangL3/status/2130392667679019330 — quotes make.fun's Creator Hunter post
4. https://x.com/ChangchangL3/status/2130392830837444777 — quotes make.fun's Aura post

## How the program works

`main.ts` (Node 22, standard library only, no network, no clock) reads `POSTS.json` from the bot directory (`MAKEFUN_BOT_DIR`, default `/bot`), checks that it is an object holding a `posts` array of 1–4 well-formed X post addresses, pulls the numeric status id out of each address and refuses the run if any id repeats, then writes the file byte-for-byte into the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). It exits 0 on success and non-zero with an error message on any bad input.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte-for-byte identical to this directory's `POSTS.json`, and the command exits 0.

## Files

- `main.ts` — the entry program described above
- `POSTS.json` — the four post addresses
- `README.md` — this file
- `LICENSE` — MIT

## About make.fun

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
