# Arcana Legacy: the student guide

The guide for players of **Arcana Legacy**, a wizard school roleplay server for Hogwarts Legacy on ArcaneMP.

Open `index.html`, or the GitHub Pages address of this repository, to read it. It has:

- **Keys**: a keyboard you can click or type on to see what every key does
- **Commands**: every chat command, sorted by topic; click one to copy it
- **School**: the houses, a level-to-year calculator, and the class timetable, live in your own time and in Philippine time
- **Magic, Daily life, Travel, Games, Voice**: how each part of the school works
- **Help**: quick fixes for common problems
- A **first-day checklist** that stays in your browser, and a search box (press `/`)

## Files

| File | What it is |
|---|---|
| `index.html`, `guide.css`, `guide.js` | The page, its look, and its moving parts |
| `data/guide.js` | All the words of the guide |
| `data/keys.js` | Every key |
| `data/server.js` | The timetable and the school years, copied from the server's own settings |
| `img/`, `fonts/` | The pictures and the Cinzel font |

To change a text, edit `data/guide.js`. In the texts, `[F1]` draws a key, `{/broom}` draws a command players can copy, and `**word**` is bold.

When the class timetable or the school years change on the server, copy them into `data/server.js` again with the server's `build.js`.

## Publishing on GitHub Pages

Settings, Pages, Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. The guide needs no build step.

## Credits

The pictures in `img/` are the server's own art. The Cinzel font is under the SIL Open Font License; see `fonts/OFL-Cinzel.txt`.
Arcana Legacy is a fan-made server. Hogwarts Legacy and the Wizarding World belong to their owners; this guide uses no game files.
