# The hidden extra chocolate piece, as your version

[한국어](README.md) · English · [日本語](README.ja.md)

<img src="preview.gif" width="270" align="right" alt="A yakgwa (Korean honey cookie) version drawn in code on the original's clock">

The original is [@condsty's Reel](https://www.instagram.com/reel/DgP7DqhIn9u/): 17.3 s, 14M views (as of 2026-12-06),
17× that account's usual in a week (against 131 of its other posts at the same age).

**The move is at 0:09.** A palmed extra square is clumsily slipped into the grid under the right hand. 4 of the 19
comments we read point to it. “Suddenly one extra under the hand 😆” (5,876 likes)

**Who else made it:** 7 takes by 5 makers, 3 of them in Korea. None found in Japan yet.

The film on the right is not the original. It is drawn in code, with yakgwa (Korean honey cookies) in place of the
chocolate, and every piece moves when the hit's clock ([clock.json](clock.json)) says it does.

## Make it yours

Fork or clone this repository, open this folder in Claude Code, Codex, Cursor or Gemini CLI, and say:

> Make my version of this folder with [your product].

Or run it yourself, with Python 3, Chrome (or Edge or Brave) and ffmpeg:

```sh
sh make.sh                  # the film as it is, as an mp4
sh make.sh photo.jpg 8x8x3  # your product as the pieces (width x height x depth in cm)
```

Change the handle, the colours or the piece at the top of [film.js](film.js). The times are read from
[clock.json](clock.json).

## Second by second (locked overhead, one take, hands only)

| Time | What happens |
|---|---|
| 0:00 | Lift the centre square to show the empty cell and set it above the paper |
| 0:02–0:08 | Move the rows down one by one, from the bottom row up |
| **0:09** | **Slip the palmed extra square into the lower right** |
| 0:10–0:14 | Carry the three squares on the right up into the empty cells |
| 0:14–0:15 | Push the rows until all fifteen cells are full |
| 0:16 | Tap the spare square on the full grid and take it away. The first frame again, so it loops |

## Keep

- Film from straight above in one uncut take, and slip the hidden piece in while you move the others
- Draw a grid that fits the pieces exactly, so empty and filled cells read at a glance
- End by taking the spare piece out, so the last frame leads back to the first

## Free to change

- Sugar cubes, blocks, coins, biscuits or folded notes instead of chocolate
- The number of cells, and which square comes out first
- A wooden desk, a cutting mat or a kitchen counter instead of the black top and leaves

## Twists others have tried

- Someone else eats the removed square, and the rest is refilled in front of them (more than one maker)
- Make it with AI instead of filming it (one maker so far)

## Three ways to make it

1. **On your phone:** follow the table. Each scene is on the [original's page](https://shorti.ai/en/v/instagram_DgP7DqhIn9u?utm_campaign=skills).
2. **With an AI video model:** [Seedance 2.5 prompts](seedance-2.5.md) · [Kling 3.0 Motion Control prompt](kling-3.0.md)
3. **In code:** `make.sh` above. No filming; the mp4 renders on your computer.

## After you post

- Put this link in your caption, so a viewer can open the original and make theirs: https://shorti.ai/en/fork/instagram_DgP7DqhIn9u?utm_campaign=skills
- If you keep your fork, swap `preview.gif` for yours. The next person starts there.
- Check your take against the trend: https://shorti.ai/en/check?f=fam_way-df85d5798e4c&utm_campaign=skills

Counts as read on [Shorti](https://shorti.ai/en?utm_campaign=skills) on 2026-12-08. The original's page holds the latest.
