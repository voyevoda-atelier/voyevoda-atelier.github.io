---
title: The engine
description: System 4, AliceSoft's engine, its open-source reimplementation xsystem4, and the chain of projects this port stands on.
sidebar:
  order: 3
---

## System 4

System 4 is the engine of AliceSoft's Windows games. A game made with it
is:

- **an `.ain` file**, the game's scripts compiled to bytecode for the
  System 4 virtual machine. The format has versions; Dohna Dohna uses
  version 14;
- **HLL libraries**: native functions the scripts call, for strings, files,
  text drawing, sound and the interface, implemented in the game's
  executable;
- **`.afa` archives** holding images, sounds, voices and interface data;
- **`.fnl` bitmap fonts**, and movies.

As with Kirikiri, the scripts are portable: an engine that implements the
virtual machine and the libraries can run the files the player already
owns, unchanged. The difficulty is in the word "implements": every native
function has to behave as the original does, including in ways nobody
wrote down.

## Four projects, one on top of the other

This port is the last link of a chain, and most of the work is other
people's.

- **[xsystem4](https://github.com/nunuhara/xsystem4)** and its file library
  libsys4, by Nunuhara Cabbage: the open-source reimplementation of
  System 4, under the GNU GPL.
- **[xsystem4-android](https://github.com/kichikuou/xsystem4-android)**, by
  kichikuou: the Android app around xsystem4.
- **[USADA-KARROT's xsystem4](https://github.com/USADA-KARROT/xsystem4)**:
  support for version 14 of the script format, which Dohna Dohna needs and
  which the main xsystem4 did not have at the time.
- **[scese250/xsystem4-android-dohnadohna](https://github.com/scese250/xsystem4-android-dohnadohna)**:
  the combination of the above into an Android app for this game, released
  in November 2026, with Android fixes for graphics, encodings, video,
  audio and touch.

This project forks the last one, a week after its release, and changes six
things in it.

## What was learned

- **When a script stalls, read the original.** The scripts were right; a
  native function differed. Disassembling the game's bytecode showed which
  function set the story flag, and reading the game's executable showed
  what that function really does.
- **Two encodings are two code paths.** The engine work had been done on
  the Chinese edition, whose text is in GBK; the English edition is in
  Shift-JIS, and one rule existed for the first and not for the second.
- **Bitmap fonts have their own arithmetic.** The game's fonts are drawn in
  whole-pixel cells that include the font's boldness. If measuring and
  drawing disagree by a pixel, small interface texts overlap.
- **Text can be checked without playing.** The bytecode holds every message
  and the calls that break them into lines; with the font's widths, every
  line of the game can be measured offline. The English text has almost
  60,000 messages.
- **Sound can be checked without listening.** A test build can write what
  the engine plays to a file, to be compared with the game's voice files.

Sources: [the engine](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/engine.md) in the repository.
