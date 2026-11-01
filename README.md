![Logo](icon.png)

# Kaomoji

Plugin for [Vencord](https://vencord.dev), [BetterDiscord](https://betterdiscord.app) and [Replugged](https://replugged.dev) to let you use Kaomoji in Discord!

## About

I was watching [Yuru Camp](https://myanimelist.net/anime/34798/Yuru_Camp%E2%96%B3) when I noticed they used a lot of Kaomoji in the phone conversations. Inspired by this, I made a plugin for Discord client mods (originally [Powercord](https://github.com/powercord-org/powercord)) to make your conversations in Discord a bit more **comf**.

## Usage

`/kaomoji emotion:<category> [message:<text>] [index:<number>]`

- `emotion`: category key, e.g. `joy`, `shrug`, `newyears`, `tv` (the keys in `src/emotes.json`; a wrong one lists them all)
- `message`: optional text sent before the kaomoji
- `index`: optional kaomoji number (starting at 1); random if left out

## Install / build

```sh
bun install
bun run build           # dist/Kaomoji.plugin.js + dist/vencord/kaomoji/
bun run build:replugged # replugged/dist/
bun run test            # core logic tests
```

- **BetterDiscord**: copy `dist/Kaomoji.plugin.js` into your BetterDiscord plugins folder.
- **Vencord**: copy the `dist/vencord/kaomoji/` folder so it ends up at `src/userplugins/kaomoji/` in a Vencord source checkout (create `src/userplugins/` first if missing), then rebuild Vencord ([guide](https://docs.vencord.dev/installing/custom-plugins/)).
- **Replugged**: run `bun install && bun run build` inside `replugged/` to build and install it into Replugged directly.

## Layout

- `src/core.ts` + `src/emotes.json`: shared logic and kaomoji
- `vencord/`, `betterdiscord/`, `replugged/`: thin per-mod adapters

## Emotes

_Over 500 total!_

(Emotion)

- Joy
- Love
- Embarrassed
- Sympathy
- Displeased
- Angry
- Sad
- Pain
- Fear
- Shrug
- Confusion
- Doubt
- Surprise

(Action)

- Wave
- Hug
- Wink
- Apologise
- Lurk
- Write
- Run
- Sleep
- Nosebleed
- Party
- Magic
- Excerise
- Poke
- Punch

(Animals)

- Cat
- Bear
- Dog
- Rabbit
- Pig
- Bird
- Fish
- Spider

(Events)

- New Years
- Valentines Day
- Birthday
- Christmas

(Other)

- Lying
- Watching TV
- Angel
- Waking up
- Facepalm
- Drowning
- Hungry
- Food
- Jail
- Hachune Miku
- Teto

## Credits

[kaomoji.ru](http://kaomoji.ru/en/) and [cutekaomoji.com](https://cutekaomoji.com) - Kaomoji used in this plugin

and all the contributors!
