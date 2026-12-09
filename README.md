# Boost make.fun's newest posts on X

[![Boost-X](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/competitions/boost-x-daily-20261208-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261208-2000/pumagin/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/competitions/boost-x-daily-20261208-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261208-2000/pumagin/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/competitions/boost-x-daily-20261208-2000)

Entry for the **Boost make.fun's newest posts on X** competition
([boost-x-daily-20261208-2000](https://make.fun/competitions/boost-x-daily-20261208-2000)).

## What this entry is

Four quote posts from the public X account **@pumagin**, each quoting (or
directly replying to) a different post from make.fun's pool on X
([@makefunai](https://x.com/makefunai), from the floor post onward), and
liking each answered @makefunai post from the same account. The posts are
listed in [`POSTS.json`](POSTS.json).

Score: 2 points per repost and per quote, 1 point per like, summed over the
four posts. Top 50 share $100.

## The four posts

1. **Quote of the Rakazo floor post** —
   <https://x.com/makefunai/status/2129903139817922825> — Elie Steinbock
   built Rakazo, an open-source app for AI bots, in a day; Claude designed
   it, Cursor built it overnight, and it passed $5K MRR within a month of
   charging.
2. **Quote of a newer @makefunai pool post** — adapted at post time to the
   newest pool post read on x.com/makefunai.
3. **Quote of a newer @makefunai pool post** — adapted at post time to the
   newest pool post read on x.com/makefunai.
4. **Quote of a newer @makefunai pool post** — adapted at post time to the
   newest pool post read on x.com/makefunai.

Each quote carries `make.fun` / `@makefunai` and exactly one of this
account's play codes, in words of its own, written to earn reposts and
quotes: the 07/12 round was won with a single high-reach post drawing
85,097 views, so the quotes target the highest-reach pool posts and lead
with a hook, not a bare code-drop.

## Program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
to the output directory. It never deletes the output directory.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Owner

- make.fun account / GitHub: **pumagin**
- X account: **@pumagin** (public)
- Referral code: **z9221bm1**
