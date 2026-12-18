# BoTC App

A lean, offline Storyteller grimoire for *Blood on the Clocktower*, in plain HTML, CSS and JavaScript.
Open `index.html` in a browser; there is no build step, server or saved data.
Play it online at https://nikolaosjp.github.io/botc/.

## Layout

```
index.html          the page: loads the stylesheets and scripts below, in order
css/                one stylesheet per part (base, scenery, home, pages, board, sheets, draw, controls, night, chronicle,
                    reference), then responsive.css for phones, tablets and short screens. As in the original,
                    a list is a paper drawn out of the tabs on the right edge, to a first stop or in full
js/core.js          constants, the in-memory state and helpers
js/ui.js            icons, tokens, scenery and the page frame
js/pages/           Home, New game, Scripts and History, the players' character sheet
js/game/            the board and where its seats go (layout.js, after the original), the Chronicle,
                    night actions, the draw, the day timer
js/reference.js     the rules reader and the character wiki
js/overlays.js      sheets and menus
js/drag.js          moving seats and reminders
js/actions.js       what each button does
js/main.js          routing, rendering and event wiring (loaded last)
js/data/            character data, Storyteller notes and the wiki text
js/lib/qr.js        the QR code encoder
tools/make-data.mjs rebuilds js/data/characters.js, js/lib/qr.js and the copied art from a botcgrimoire checkout
tools/check-responsive.mjs  checks the board's frame at phone, tablet and desktop sizes (node tools/check-responsive.mjs)
assets/             art, fonts and scenery
```

The scripts are plain scripts rather than ES modules, so the app still works when `index.html` is opened
straight from disk. They share one global scope, which is why their order in `index.html` matters.

## Credits

This app is a modified version of **[BotC Grimoire](https://github.com/btroussel/botcgrimoire)** by
**[Benoît Roussel](https://github.com/btroussel)** and contributors.
The design, artwork, layout, scenery, character data and much of the behaviour come from that project.
This version rebuilds it as a single local page, without accounts, saving or sharing, and adds a few features
such as the Chronicle, a rules reader, a paraphrased character wiki and a character sheet QR code.
All credit for the original app goes to its author. Please support and star
[the original project](https://github.com/btroussel/botcgrimoire).

BotC Grimoire is released under the MIT licence. Its copyright notice is kept in [`LICENSE`](LICENSE).

The QR code encoder in `qr.js` is generated from the [`qr`](https://github.com/paulmillr/qr) package by
Paul Miller (MIT).

## Not official

This is an unofficial, non-commercial fan project, not affiliated with The Pandemonium Institute.
Blood on the Clocktower, its character art, names and ability text belong to The Pandemonium Institute.
