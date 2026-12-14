---
title: "PRIME GIRL: rebuilding an engine without ever running it"
date: 2026-12-14
authors: voyevoda
tags:
  - Android
  - Rust
  - Reverse engineering
  - PRIME GIRL
excerpt: The fourth project of the atelier, and the largest so far. A 2001 visual novel on an undocumented engine, rebuilt in Rust from its executable, and checked without ever running the original.
---

The fourth project of the atelier is public:
[PRIME GIRL](https://github.com/voyevoda-atelier/prime-girl), a 2001
Japanese visual novel by Falstaff, on Android and macOS, from the files of
a copy you own, with a complete English translation. It is the largest
project here so far, and the first with no engine to start from.

PRIME GIRL is a game for adults (18+), and the translation covers the
whole game, including its sex scenes; the
[project's page](/projects/prime-girl/) carries the content warning.

## A game nothing could read

It is a small game: four weeks of winter around a cocktail bar, a
calendar and a town map, choices made by clicking words inside a line of
dialogue, thirteen endings. It came out once, on a CD, in Japanese, and
was never re-released or translated.

The three earlier ports each started from an existing engine. This one
could not. The game runs on an engine of its own, which
calls itself a "driver" in its error messages. No other game is known to
use it, the usual archive tools do not know its files, and the original
program needs Windows components from the DirectX 8 era.

So there were three routes: running the Windows program under emulation on
the phone, with a mouse interface on a touch screen and no way to lay out
English text; converting the script for an existing free engine, which
would have meant distributing the game's data; or writing a new engine that
reads the original files. The new engine won, in Rust, which is my rule for engines rewritten from
scratch.

## Reading without running

The data files were the easy part: three archives with a table of offsets
and no names, two standard movies, MIDI music. The script looked random
until every byte was inverted; then Japanese text appeared, mixed with
binary commands, with nothing to say where a command ends except the
command itself.

Everything else came from reading the executable: the interpreter, its 33
commands, the text window, the menus, the saves, the gallery. And here is
the unusual part: **the original game was never run**, not on Windows,
not in a virtual machine. Everything the new engine takes from the
original is a reading of its code.

That raises an obvious question: how do you know it is right?

## Proof that does not need the original

The answer was to look for checks that do not need the original.

- **The script proves its own decoding.** A disassembler that copies bytes
  back proves nothing, but if a single command's size is wrong, everything
  after it shifts and labels fall in the middle of other commands. The
  decoder explains every byte of the script and puts it back together
  identically. An independent reviewer then falsified the length of
  each of the 28 commands the game uses, four ways each: all 112 trials
  were caught.
- **Two readings, one result.** That reviewer, a separate AI pass that did
  not see the first reasoning, read the executable again and wrote a
  second decoder from scratch. Both cut the script the same way.
- **The engine plays alone.** Without window or sound, it can play the game
  at high speed, picking at each choice the option taken least often so
  far. Three such runs reach all 13 endings, in Japanese and in English.
- **Reloading must equal not having saved.** Two engines run side by side:
  one plays and saves at random moments, the other loads each save and
  replays the same decisions. The first time, characters came back after a
  reload; that bug could not have been found by comparing a save with
  itself. After the fix: twelve long runs, no difference.

None of this says how the original looks or sounds. A few details, like
the width of a Latin letter in its bold font, remain inferences, and the
documentation says so.

## On a phone

The Android app is the same engine inside SDL's activity, with touch
mapped onto the original's mouse: a tap is a click, the menu bar opens
from the top, a long press hides the text, two fingers skip. Saves are
written to a temporary file, then renamed, so that Android killing the app
mid-write does not leave a half-written save.

The checks were made on an emulator set up like my foldable phone. The
game is now installed on the phone itself, where I have played a first
session. After it I reported one defect: a touched keyword turned red but
looked wrong. Its shadow was turning red too, as the original's code does;
it now stays black, a deliberate difference. Sound, folding and the outer screen there
were not recorded as checked.

## What it is, and what it is not

The repository holds the engine, the Android app, the tools, the
documentation and the English translation as text. It contains no file of
the game, no picture of it, no Japanese script and no APK. The English
patch is built on your machine, from your own copy; the documentation
explains how, step by step.

The code and the documentation are under the MIT licence. The
translation is not: it derives from the game's script, so it is published
for preservation, with no licence granted, and will be withdrawn if a
rights holder asks. The game itself is not covered.

## How it was done

The work was done on 13 and 14 December 2026. I chose the game, provided
the game files and made the decisions recorded as mine in the repository;
I reviewed the English by samples and in play. An AI assistant did the
reverse engineering and wrote the engine, the app, the tools, the
translation and the documentation, under my direction; separate AI passes
reviewed the main conclusions. The translation has
[its own post](/blog/prime-girl-in-english/).

More on the [project's page](/projects/prime-girl/). Problems, requests
and corrections: open an
[issue](https://github.com/voyevoda-atelier/prime-girl/issues).

The game on VNDB: [PRIME GIRL](https://vndb.org/v16597).
