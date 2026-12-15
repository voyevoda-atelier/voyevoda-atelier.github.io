---
title: What the project adds
description: The new engine, the Android app, the English translation, the tools and the documentation of the PRIME GIRL project.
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

It runs on macOS and Android.  It has 48 tests in Rust; the text tool has 15 in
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
side, and credits.
