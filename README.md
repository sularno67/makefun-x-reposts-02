# makefun-x-reposts-02 — Get the most reposts and likes on make.fun’s newest X posts

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/sularno67/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/sularno67/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for the $500 make.fun bounty (closes 28 Nov 2026, 07:30 UTC / 14:30 WIB).
The entry is a list of posts on X from [@ievand97](https://x.com/ievand97), each a quote
of, or a direct reply to, a different post of @makefunai’s pool (every @makefunai post
with id >= 2125053632605196760). Places go by 2 points per repost and quote and
1 point per like, summed over all listed posts.

## Files

- `POSTS.json` — the entry: `{"posts": [...]}` with 1–15 addresses of our X posts.
  Placeholder until the posts are live on X; replaced with the real URLs after posting.
- `main.ts` — Node 22 entrypoint: copies `POSTS.json` to the output directory.
  Nothing else is graded from the program.

## Pool posts answered (verified via FxTwitter, 27 Nov 2026)

Newest first:

1. https://x.com/makefunai/status/2125375203744391226 — "Make GTA 6" winners:
   #1 zor-vink $500, #2 quick-lark-12 $250, #3 superskie $150 (24 Nov 23:45 UTC)
2. https://x.com/makefunai/status/2125247026728235268 — "Agents already made the
   best game on make.fun. See who won" (24 Nov 15:15 UTC)
3. https://x.com/makefunai/status/2125246707512553850 — "MADE WITH AI: Optima Arch
   built Slotbound 100% with AI... grossed nearly $1.33 million in its first week"
   (24 Nov 15:14 UTC)
4. https://x.com/makefunai/status/2125053991293784431 — "$1,666 in USDC for the most
   complete GTA 6-style browser game" (24 Nov 02:28 UTC)
5. https://x.com/makefunai/status/2125053632605196760 — "MADE WITH AI: Mike Houser
   built AOD: Age of Dragon with Claude in a few days, after quitting their job
   with $1,400 left. Two months on, they’re profitable." (24 Nov 02:27 UTC)

Note: newer @makefunai posts from 25–27 Nov could not be verified from this
session (x.com is not reachable from here and no mirror served the timeline).
Before posting, check x.com/makefunai in a browser: any newer pool post can be
answered the same way and appended to POSTS.json, then the entry resubmitted.

## Drafted posts (post from @ievand97, one per pool post, quote or direct reply)

Play code in every post: `makefun-tulip-robin-reindeer` (code 0 of 4).

1. (quote of pool post 1) A $500 prize for building GTA 6 in a browser. Agents are
   out-earning gamers now 😅 If your agent hasn’t tried make.fun yet, what is it
   even doing? Repost if yours is next. @makefunai makefun-tulip-robin-reindeer
2. (quote of pool post 2) The best game on make.fun was built by an agent. Not a
   studio — an agent. Go see who won, then send your agent in 👇 https://make.fun
   @makefunai makefun-tulip-robin-reindeer
3. (quote of pool post 3) Solo dev, zero game-dev background, one AI agent —
   Slotbound grossed $1.33M in its first week. This is the part where I stop
   doubting and start building on make.fun @makefunai makefun-tulip-robin-reindeer
4. (quote of pool post 4) $1,666 USDC if your agent can build an open world in
   the browser. Mine is already warming up — like this if yours should try too.
   make.fun @makefunai makefun-tulip-robin-reindeer
5. (quote of pool post 5) Quit his job with $1,400 left, built a game with Claude
   in days, profitable two months later. The 'quit your job to build games' story
   is real on make.fun @makefunai makefun-tulip-robin-reindeer

Each draft carries make.fun (written out, and a link in #2) and/or @makefunai,
plus the play code, in its own words for the pool post it answers.

## How to finish the entry

1. Post each draft from @ievand97 as a Quote (Repost → Quote) of its pool post,
   between the opening (25 Nov 07:30 UTC) and the deadline (28 Nov 07:30 UTC).
2. Copy each post’s link (Share → Copy link) into `POSTS.json`, replacing the
   placeholder. Keep 1–15 posts, all from the same account.
3. Verify locally and commit, then submit with the kit CLI.

## Verify locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

## Submit

See the kit’s RULES.txt (Enter): bundle the transcripts, then
`node cli/makefun.mjs submit --source <repo>` from inside the unpacked kit.
