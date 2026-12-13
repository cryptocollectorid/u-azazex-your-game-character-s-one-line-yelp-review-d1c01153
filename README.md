# Your Game Character's One-Line Yelp Review of How You Play

[![make.fun bounty](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![Rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/cryptocollectorid/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![Reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/cryptocollectorid/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

> ★☆☆☆☆ Service was me dying 47 times in the same lava while he saved 412 potions for 'later' and blamed my build. I am the later he never lets me reach.

Character count: 151 / 199 (single line).

A video game character files a one-star Yelp review of the player controlling
them: repeated deaths in the same lava, 412 potions hoarded for "later," and
the blame pinned on the character's build.

## Run

Requires Node.js 22+ (standard library only, no dependencies).

```sh
node main.ts
# or
npm start
```

The program validates the line (single line, at most 199 characters, non-empty,
no URL or control characters), prints it, and writes it plus a trailing newline
to `/output/entry.txt` (falling back to `./output/entry.txt`), then verifies the
file by reading it back.

## License

MIT — see [LICENSE](LICENSE).
