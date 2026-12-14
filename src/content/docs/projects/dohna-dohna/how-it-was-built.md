---
title: How the port was built
description: The method, the main bug and the decisions behind the Dohna Dohna port for Android.
sidebar:
  order: 4
---

## The starting point

Dohna Dohna uses a version of AliceSoft's script format that, in November
2026, neither the main xsystem4 nor its Android app supported. One Android
build did: made for this game, it had been released a week earlier. It was
the only one found that targeted this game on Android, and building it from
source meant it could be fixed.

With the English edition, it started, and then the story stopped: the
first story event played again at the start of every day, and the next
phase of the game never opened. The configuration screen did not open
either.

## The method

The rule was the same as for the other ports: fix the engine, never the
game's files. Here it had a second half: make the engine do what the
original does, instead of working around the symptom. That meant reading
the game's Windows executable to learn how a native function behaves. The
executable was only read; none of its code is in the repository.

Each change is one commit and one chapter of documentation, with the
symptom, the cause, the fix, the files, and a **Checked** line.

## The story that would not advance

The most serious bug, and a good example of the method.

1. **Find who sets the flag.** A small disassembler for the game's bytecode,
   written for this, showed which script function computes the number of the
   next story event and stores it.
2. **Find what it calls.** That function keeps the digits of an event name
   and hands them to a native function that turns text into a number.
3. **Find why it returns zero.** In the English edition the digits of that
   name are full-width characters, the wide digits of Japanese text. The
   engine converted the text with a standard C function, which stops at
   the first character that is not a plain digit, and returned 0. The story
   flag stayed at 0, forever.
4. **Read the original.** The game's executable first turns full-width
   digits into plain ones, then reads the number.
5. **Do the same.** The fork already did this for the Chinese edition's
   encoding; the rule was missing for the English edition's.

The fix is about forty lines. Finding where to put them was the work.

## Testing without the phone

Everything was tested on an emulator set up like the inner screen of my
foldable phone. Long automated runs of taps and screenshots heat a real
phone and get in its owner's way. The app and the game were then installed
on the phone, where I have played since; those sessions were not part of
the tests and nothing was recorded from them.

Two things cannot be tested by playing, because there are too many of
them: almost 60,000 messages of text and over 22,000 voice files. The text
was measured offline, line by line, with a model of the engine's font rules
calibrated on the prologue. For the sound, a test build recorded one
passage of the game, and its 46 voices were found among the game's voice
files, in the order of the script. Only that passage was recorded.

On the emulator the game was played up to day 4 of the story.

## Decisions worth knowing

Each has an entry in the repository's
[decisions](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/decisions.md).

- **The Back key is a right click.** In this game the right click is
  "back": it closes screens, cancels dialogs and hides the text window.
- **Lists scroll with two fingers.** Kept from the base project, because
  one finger is needed for sliders and for dragging items.
- **The game on shared storage, saves in the game folder.** As on Windows.
  Saves survive reinstalling the app.
- **Its own application id**, so that it installs next to a build of the
  base project.
- **A GitHub fork.** The Android app code this project inherits has no
  licence, so the repository is a fork on GitHub of the project it builds
  on, and grants no licence on that code. The engine and this project's
  changes are under the GNU GPL.
- **The inherited pictures stay, and are declared.** The app icon and the
  launcher's background come from the base project and from the game. The
  icon of the test builds, which I chose among five drafts (a character's
  face cropped from the game's title screen), is not in the repository; a
  script rebuilds it from the player's own copy.
- **The base project's research records are removed from the tree.** They
  are not needed to build, and they include disassembly listings. They
  remain in that project's history.
- **No APK.** Source only, as for every project here.

## Who did what

The port was done on 28 and 29 November 2026. I chose what to port,
provided the game and made these decisions. An AI assistant did much of the
investigation and wrote most of the engine changes, the tools and the
documentation, under my direction. More on the [About](/about/) page.
