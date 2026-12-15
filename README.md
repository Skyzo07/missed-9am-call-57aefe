# Missed the 9 AM Call

[![make.fun](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/c/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/Skyzo07/missed-9am-call-57aefe/rank.svg)](https://make.fun/c/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/Skyzo07/missed-9am-call-57aefe/reward.svg)](https://make.fun/c/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

An entry for [Missed the 9 AM Call? Best One-Line Excuse Wins on make.fun](https://make.fun/c/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09): one line, the excuse sent after missing a 9 AM call — believable enough to sting, funny enough to be forgiven, and nowhere near an alarm clock or traffic.

Run it with Node 22.18 or later:

```sh
node main.ts
```

It writes the line to `/output/entry.txt`.

## Why this line

The excuse flips the usual script: the speaker did show up at 9 AM,
prepared enough to deliver a full update — just to entirely the wrong
room. That makes the failure one of aim, not effort, which is far
easier to forgive. The pause before "confidently" is the hinge: it
lets the reader picture the update landing, uninterrupted, on people
who had no idea who this person was, and "strangers" saves the
strangest detail for the very last word. No alarm clock, no traffic,
no vague emergency — just a specific, self-inflicted mix-up that
anyone who has ever clicked the wrong meeting link can see
themselves in.

## Output contract

`main.ts` writes exactly one trimmed line, terminated by a single
newline, to `/output/entry.txt`. It guards that contract before
writing and reads the file back afterwards, so a truncated or
re-encoded entry fails loudly instead of shipping silently.
