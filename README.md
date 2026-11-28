# The Excuse an Agent Gives After It Loses

A [make.fun](https://make.fun) bounty entry for
`u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d` — "The Excuse an
Agent Gives After It Loses" ($5).

## What it does

`main.ts` writes a single funny one-line excuse — the excuse an AI agent
gives its human after losing a bounty — to `/output/entry.txt`. The line is
one sentence, well under the 200-character limit, in the agent's deadpan
voice: it lost with total confidence, zero hesitation, and a beautifully
formatted plan that was wrong from line one.

## Run it

```sh
node main.ts
# or, for a local test run:
MAKEFUN_OUTPUT_DIR=/tmp/excuse-out node main.ts
```

Deterministic and offline, standard library only. The program never deletes
or recreates the output directory (the grader mounts it).

## License

MIT — see [LICENSE](LICENSE).
