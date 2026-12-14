---
title: What the port adds
description: The twenty engine changes, the tools and the documentation that this project adds on top of krkr2, and what it leaves undone.
sidebar:
  order: 5
---

krkr2 already ran Kirikiri games on Android. This is what was missing for
these two, and what the project adds.

## Twenty engine changes

Each one has a chapter in the repository's
[engine changes](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/engine-changes.md).

| Area | What changed |
|---|---|
| Starting the Ultimate Edition | Ordinary files are read from disk as a stream instead of being loaded whole into memory; the engine declares itself Kirikiri Z and gains the few Kirikiri Z features the patch calls. |
| One app per game | The app finds its game and starts it; it asks for file access only when needed; one build per game, installable side by side. |
| Video | The opening movies play in the mode the patch uses, and the game no longer waits forever at the end of the prologue. No green band under videos. |
| Heat and speed | 30 frames per second by default, optimised native code, a 60 Hz display mode. |
| Touch, keyboard, menus | No hover left behind after a touch, an engine menu that is readable in landscape, physical keyboard keys passed to the game. |
| Fonts | Font names with spaces, the right face in font collections, fonts registered late by scripts, tall letters no longer cut off. |
| Text encodings | Scripts in Shift-JIS and GBK are read with the engine's own tables, because Android's converter only knows Unicode. |
| Plugins | A native version of the `layerExImage` plugin. |
| Voices | A decoder for the PlayStation Vita's ATRAC9 format, used by the hollow ataraxia voice patch. |
| Quitting | The app no longer freezes when the game is asked to quit. |
| Build | A dependency fixed so that the project builds with a current CMake. |

Most of these are not specific to Fate. The video mode, the fonts, the text
encodings, the memory fix and the quit fix apply to any Kirikiri game, and
are there for whoever ports the next one.

## Tools

In [`tools/port/`](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/tools/port/README.md), with no game file
and no key in them:

- **XP3 archives**: inspect, extract, merge. Merging matters for
  Fate/stay night, whose PC edition is installed one route at a time.
- **The gallery fix of hollow ataraxia**, built from your own files.
- **A reader for hollow ataraxia's encrypted archives**, which takes its
  table from the file that ships with your copy.
- **Unlocked progress** for each game, generated from a save your game
  created and from your game's scripts.
- **Test helpers** for an emulator and a phone.

## Documentation

- A [getting-started guide](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/getting-started.md),
  from the repository and your copy of a game to the game on a phone.
- A page per game: files to provide, saves, known issues.
- The engine changes, the decisions, and what was learned.

## What it does not add

- **The special visual effects.** Most of Fate/stay night's effects (smudge,
  noise, haze, sparks and others) are not drawn on Android.
- **A ready-made app.** There is no APK; you build it.
- **Other platforms.** Android only for now, and only 64-bit ARM has been
  tested. iOS and a desktop build have not been attempted.
- **Certainty everywhere.** The mini-games and the music test of hollow
  ataraxia were never opened, and 49 voice references in Fate/stay night
  resolve to no file, for a reason that was not found.

The full list is under
[Known limitations](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia#known-limitations) in the README. If one of these
matters to you, [open an issue](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/issues), or send a pull request.
