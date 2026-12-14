---
title: The engine
description: Leaf's own engine, its reimplementation wa2port, and what the English fan patch changes in the files of WHITE ALBUM 2.
sidebar:
  order: 3
---

The Fate port repaired an existing general-purpose engine. This one starts
from something rarer: an engine written again from nothing for a single
game.

## Leaf's engine

The PC game runs on an engine of Leaf's own, `WA2.exe`. Unlike Kirikiri,
it is not a public engine with a documented script language: its formats
had to be worked out from the game's files.

## wa2port

[wa2port](https://github.com/codescv/wa2port), by Chi Zhang, is that work.
Its author describes it as a clean-room reimplementation of the engine, in
Kotlin, with C for video decoding (FFmpeg). It reads the original files of
the PC game and runs them as an Android app. It is published under the MIT
licence, which is what allows this fork to exist and to be published.

It is split in two:

- **`:core`**, a plain JVM library with no Android in it: archives, images,
  text, the script virtual machine, the state of the game, the galleries.
  It has its own tests, which run on a computer, with or without the game's
  files.
- **`:app`**, the Android app: the interface, the drawing of the stage,
  sound and video.

The formats wa2port decoded, and documented in its own repository:

- **`KCAP` archives** (the `.pak` files), with LZSS compression;
- **`LAC` archives** for sound;
- TGA and BMP images, with separate colour tables;
- a map of glyph cells for the fonts;
- **`LSCR` bytecode**: each scene is a small program (`.bnr`) with its text
  in a separate file (`.txt`);
- videos in ASF containers (WMV3 video).

wa2port targets the Japanese PC files and a Chinese fan translation, shows
the two languages side by side, and adds tools for learners of Japanese.
None of that reads the English patch.

## What the English patch changes

Making wa2port read the Todokanai patch meant finding out how the patch's
files differ from the stock ones. This is what the port learned:

- **A different kind of archive.** `en.pak` is a `KCAP` archive in which
  some rows of the index are not files but directory markers: the files
  that follow a marker belong to that directory (`bak/`, `fnt/`, `grp/`,
  `script/`) until the next one. wa2port's reader skipped those rows and
  looked files up by name only.
- **An order of search.** The patch's own executable looks in `en.pak`
  before the stock archives. The port does the same.
- **Scenes split differently.** The patch re-split some scenes, so its
  programs and its texts must be paired with each other, not with the
  Japanese ones.
- **A comma that is not a comma.** In the engine's text format the comma
  separates tokens, so the English text writes `~` where a comma is meant.
- **A different font image.** The patch's glyph atlas is a 32-bit image
  with the shadow already drawn in; the stock ones are 8-bit.
- **Subtitles outside the engine.** The subtitles for passages without text
  are a separate file, drawn on PC by a library the patch places next to
  the game, over the game's picture. Nothing like it can exist on Android.
- **Another audio codec.** The patch's subtitled videos carry WMA Pro
  audio, which the stock videos do not use.

Each of these became a change in the port:
[what the port adds](/projects/white-album-2/what-it-adds/).

Sources: [overview of the port](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/README.md#the-engine),
and wa2port's own documentation, kept in the repository's `docs/` folder.
