---
title: How the port was built
description: The method, the order of the work and the decisions behind the Fate/stay night and Fate/hollow ataraxia port.
sidebar:
  order: 4
---

## The starting point

The goal was narrow: read the PC edition of Fate/stay night, with the
Ultimate Edition patch, on my phone, as an app that opens straight into the
game. Fate/hollow ataraxia came second, once the first one worked.

Several engines were considered. krkr2 was chosen because the Ultimate
Edition patch already targets Kirikiroid2 on Android, and krkr2 is the
maintained successor of that engine: the path with the fewest unknowns. The
other candidates and the reasons are in the repository's
[decisions](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/decisions.md#engine-krkr2).

## The method

The same loop, again and again:

1. Run the game until it stops, misbehaves or wastes the battery.
2. Find the cause, in the engine's log, in the game's scripts or in the
   engine's code.
3. Fix the engine, never the game.
4. Check the fix, and write down where it was checked.

Each change is one commit and one chapter of documentation: the symptom,
the cause when one had to be found, the fix, and a **Checked** line that
says on what device it was verified, or that it was not. When a measurement was made on
an emulator, the chapter says so.

The game's files are never modified. The one script bug that had to be
fixed, in the gallery of hollow ataraxia, is fixed by a small extra archive
that sits next to the game and that each player builds from their own files.

## The order of the work

The port was done in November 2026.

- **Getting to the title screen.** With the patch's HD archive the game was
  killed for using too much memory, then stopped on features of Kirikiri Z
  that the engine did not have. First on an emulator, on 12 and 13 November.
- **A real app.** An app that finds the game's folder and starts it,
  instead of a generic launcher with a file browser.
- **Getting past the prologue.** From here the work moved to the phone. The
  opening movie left the game waiting on a blank screen.
- **Making it pleasant.** Heat and start-up time, a hover that stayed after
  a touch, the engine's menu in landscape, fonts that were clipped or not
  found, the refresh rate.
- **Another game, set aside.** An attempt on another visual novel from the
  same studio added the support for Shift-JIS and GBK text and one plugin,
  before that game was set aside.
- **Fate/hollow ataraxia.** It brought its own problems: voices in a format
  the engine could not decode, archives that are encrypted, a gallery that
  crashed on a touch screen. It is also when the single app became one app
  per game.
- **Quitting.** The last engine change: both games froze when asked to quit.

The publication came a month later, on 14 December 2026, after the
documentation had been written and reviewed.

## Decisions worth knowing

- **One app per game**, each with its own name, icon and data folder.
- **You provide the game files**, in a folder on the phone's storage. The
  app asks for access to it.
- **Script fixes live next to the game**, in an archive of their own, not
  inside the game's archives.
- **No decryption key in the code.** The archives of hollow ataraxia are
  read with the table found in the player's own files.
- **Unlocked progress is generated, not distributed.** A tool completes a
  save that your game created, using your game's scripts; no save file is
  published.
- **30 frames per second by default.** Plenty for a visual novel, and it
  halved the idle load.
- **Effects left for later.** The games' special visual effects are Windows
  plugins; on Android they are not drawn. Restoring them means rewriting
  them in the engine, which has not been done.

Each of these is written up with its context, the options and the
consequences in the repository's
[decisions](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/decisions.md).

## Who did what

A personal hobby project. I chose what to port, provided the games, took
the decisions and tested on my phone; an AI assistant did much of the
investigation and wrote most of the engine changes, the tools and the
documentation, under my direction. More on the [About](/about/) page.
