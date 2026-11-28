# AGENT.md — makefun-x-reposts-02

Bounty: "Get the most reposts and likes on make.fun's newest X posts", $500,
closes 2026-11-28T07:30:00Z (28 Nov 14:30 WIB). Account: @lek-tugino on make.fun;
posts go out from @ievand97 on X (public account, posted by the user, not the agent).

## The entry

- `POSTS.json` at the repo root, list form: `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`,
  1–15 posts, all from @ievand97.
- `main.ts` at the root (Node 22): copies `POSTS.json` to the output directory
  (`MAKEFUN_OUTPUT_DIR`, default `/output`; source dir `MAKEFUN_BOT_DIR`, default `.`).
  That is all it has to do.
- `.makefun/owner.json`: `{"wallet": "5p1JXS11YwRpDMJat9NXrighx2x7vyTKJKPJRYasVTP4"}`.
- MIT LICENSE (committed by `makefun init`).

## The posts

Each post is a quote (Repost → Quote) or a direct reply to a DIFFERENT @makefunai
pool post (id >= 2125053632605196760). Each post's own words carry make.fun
(written out or a link to make.fun) and/or @makefunai, AND one play code.
Play code (code 0 of 4, from `makefun check --play-code 0`):
`makefun-tulip-robin-reindeer`.

Five drafts are in README.md, one per verified pool post (the five opening pool
posts, fetched via FxTwitter). If @makefunai posts again before the deadline,
draft one more per new pool post (max 15 total), append its URL to POSTS.json,
and resubmit the whole list.

## Verify

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Check `out/POSTS.json` exists and matches the repo's. Never copy main.ts or
POSTS.json in from elsewhere — write/edit them in-session (transcript gate).
