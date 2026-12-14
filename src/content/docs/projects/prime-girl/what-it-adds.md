---
title: What the project adds
description: The new engine, the Android app, the English translation, the tools and the documentation of the PRIME GIRL project, and what it leaves undone.
sidebar:
  order: 6
---

Before this project, PRIME GIRL could only be played with its original
Windows program, in Japanese. Unlike the other projects of the atelier,
there was no engine to fork: everything here is new.

## A new engine

Written in Rust on SDL 3, it plays the whole game from the player's
installed copy, without modifying any file:

| Area | What it does |
|---|---|
| The script | all 33 commands of the original interpreter, the calendar, the town map read from the player's executable, keyword choices |
| Picture | backgrounds and their time-of-day variants, characters with blinking and lip movement, the effects the game uses (fades, shaking, snow, rain, panning, animated backgrounds) |
| Sound | voices, sound effects, MIDI music through a free sound bank, the opening and ending movies |
| Menus | load, save (16 slots), options, volume, the progress screen, the log, skip, back to the title |
| Title modes | the event gallery, the scene replay, the music room, the two bonus scenarios |
| English | proportional font with word wrapping, Latin text that is logged and clickable, strings of the executable through a translation table, remade text images |
| Saves | its own plain-text files, written safely, and loadable in either language |

It runs on macOS and Android. Linux and Windows builds are expected to work
but have not been tried. It has 48 tests in Rust; the text tool has 15 in
Python.

## An Android app

The same engine inside SDL's Android activity: touch gestures mapped to
the original's mouse and keyboard, larger touch areas for small buttons,
the menu bar on a tap at the top, a confirmation before leaving to the
title, saves next to the game that survive reinstalling the app, and
progress written as soon as the app goes to the background.

## An English translation

The whole script, the strings of the executable and the labels of 28 text
images, published as text without the Japanese, with a bilingual glossary
and the list of choices made. See [the translation](/projects/prime-girl/the-translation/).

## Tools

In the repository, with no game file:

- readers for the game's archives, and a disassembler for its script that
  proves its own decoding;
- the text tools: extraction to work files, the flow of each batch, the
  checks, putting the text back, exporting the translation without the
  Japanese, and filling work files with the published translation;
- a tool that remakes the text images from the player's own images, with
  free fonts;
- one command that builds the English patch from the player's copy and the
  published translation;
- two small generic helper scripts for the decompiler.

## Documentation

In the repository's
[`docs/`](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/README.md):
a step-by-step guide, building, Android, the game's files, the original
engine and its file formats byte by byte, how the engine was rebuilt and
checked, the decision log, the translation, its choices and its technical
side, what is verified and what is not, and credits.

## What is left undone

- **The original game has never been run**, so nothing was compared with
  it on screen; a few details (the width of a Latin letter in its bold
  font, the timing of some effects, its volume levels) could only be
  inferred.
- **On my phone**, sound, folding, the outer screen, a long playthrough,
  battery and heat were not recorded as checked.
- **The bonus scenarios** were played from a test entry point; the
  conditions that unlock them were read in the script and the executable,
  not reached in an actual playthrough.
- **No person has checked the English against the Japanese.**
- **The tools for players are Python prototypes**; the single Rust tool
  my rules ask for is not written yet.
- Image transitions the script never uses are drawn as a fade.
- Seven gallery props, shop signs and logos keep their Japanese text.
- Only one copy of the game and one version of its executable were
  examined; the CD's own files were not.
- APKs built from the repository are debug-signed, arm64 only, with
  Android's default icon.
- The source code and the tools' messages are in French.

None of the port's gaps is abandoned. If you try any of them, an
[issue](https://github.com/voyevoda-atelier/prime-girl/issues) saying what
happened is welcome.
