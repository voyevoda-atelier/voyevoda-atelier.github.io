---
title: How it was built
description: From an unknown 2001 executable to a Rust engine on Android, and how it was checked without ever running the original.
sidebar:
  order: 4
---

## The starting point

Nothing could be reused. No free engine runs this game, no tool reads its
files, and the original program needs Windows components of the DirectX 8
era. Three routes were possible: run the Windows program under an emulation
layer on the phone, convert the script for an existing free engine, or
write a new engine that reads the original files.

The third was chosen. Emulation would have kept a mouse interface on a
touch screen and an engine that cannot lay out English text; a converted
script would have meant distributing the game's data. My standing rule for
engines rewritten from scratch made it **Rust**, here with SDL 3.

## Reading the original

1. **The files.** A hex viewer and a short Python script were enough for
   the archives and the movies. The script looked random until every byte
   was inverted: then Japanese text appeared, between binary commands.
2. **The executable.** It was decompiled and read function by function,
   from the script loader to the interpreter loop, the table of commands,
   and each of the 33 handlers; where the decompiler was misled, the
   assembly was read instead. The decompiled output stays out of the
   repository; the documentation names each function by its address so
   that the reading can be checked.
3. **A disassembler for the script**, written in Python, with a check that
   proves the decoding: every one of the script's bytes is explained,
   putting the decoded elements back together gives the identical file,
   every label lands on the start of a command, every jump target is valid,
   every image, sound and voice number is within its archive.
4. **A second reading.** An independent reviewer, a separate AI pass that
   did not see the first reasoning, disassembled the executable again and
   wrote a second decoder from that reading alone. Both cut the script into
   exactly the same elements. The reviewer also falsified the length of
   each of the 28 commands the game uses, four ways each: all 112 trials
   were detected.

## The new engine

The Rust engine reproduces the original function by function, from the
interpreter to the menus, the saves and the title modes (the list is on
[what the project adds](/projects/prime-girl/what-it-adds/)). It reads the
player's files as they are and never writes into the game folder. On the
whole script, the Rust decoder must produce the same list of elements as
the Python prototype.

## Checking it without the original

Since the original never ran, "it looks right" proved little. The checks
were chosen so that they do not need it.

- **Automated playthroughs.** The engine can play alone, without window or
  sound, taking at each choice the option taken least often so far. Three
  runs of 4 million frames each reach about 96% of the commands each, all 39
  map commands, and all 13 endings, in Japanese and in English. A
  first version that always clicked the first option covered 23%; the
  review measured it, and the policy changed.
- **Reloading must equal not having saved.** Two engines run side by side:
  one plays and saves at random moments, the other loads each save and
  replays the same decisions, and their states are compared after every
  decision. This found a real bug that comparing a save with itself could
  not: characters that came back after a reload. After the fix, 12 runs of
  4 million frames, Japanese and English, reloaded in the same language and
  in the other one: no difference.
- **Scene replay against the script.** The text tool works out, from the
  script alone, which lines each of the 53 replayable scenes can show. A
  test replays them all: 2,111 of those 2,113 lines are shown, and none
  outside the list.
- **Six independent reviews**, from the script format to the title modes.
  Every finding was fixed, with a test that fails on the old code where
  possible, or recorded as a decision.

## Android

The Android app is the same engine compiled as a library inside SDL's
activity, with touch translated into mouse and keyboard. Saves are written
to a temporary file, flushed, then renamed, and a damaged one is refused
instead of loaded.

The detailed checks were made on an emulator set up like the inner screen
of my foldable phone, with the outer screen simulated: every menu by
touch, saves and loads, forced stops, background and return. Long
automated runs heat a real phone and get in the way of using it. The app
was then installed on my phone, where I have played a first session; after
it I reported one defect: a touched keyword turned red but looked wrong.
The first fix dealt with its shadow, which was turning red too, as the
original's code does; it now stays black, a deliberate difference. That
was not enough. The main cause was the height of the text: with Android's
Japanese font, every letter was drawn too low, so only the top of the word
changed colour. It was fixed on 15 December and checked on a Mac with that
font, not on the phone. Sound, folding, the outer screen and battery use
on the phone were not recorded as checked.

## Decisions worth knowing

Most have an entry in the repository's
[decision log](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/decisions.md).

- **Follow the original, deviate only on purpose.** Each deliberate
  difference is listed: for example, TITLE asks for confirmation on a
  touch screen, the clock stops while a menu is open, English text is
  wrapped, logged and clickable.
- **The town map and the strings are read from the player's executable**,
  not copied into the code; any other version of the executable is
  refused. The positions of the menu buttons are still constants in the
  engine.
- **English in a proportional font**, Arimo Bold, wrapped by the engine: I
  chose it after comparing screenshots with a fixed-width font that
  imitates the original, which stays available.
- **Music through GeneralUser GS**, a free General MIDI bank, after I
  listened to rendered excerpts; a player can put their own bank instead.
- **The patch is built on the player's machine**, from the player's own
  script and the published translation; the original files are never
  modified. Text images are remade by a tool from the player's own images.
- **The original was never run.** Whether to run it later is open.
- **No APK is published.** The repository provides the source only; an
  APK built from it is signed with a debug key.

## Who did what

The work was done on 13 and 14 December 2026. I chose the game, provided
the game files and made the decisions attributed to me in the decision log
and on the translation choices page; I reviewed the English by samples and
in play, and played the port on my phone. An AI assistant did the reverse
engineering and wrote the engine, the app, the tools, the translation and
the documentation, under my direction; separate AI passes reviewed the main
technical conclusions and the translation against the Japanese. More on
the [About](/about/) page.
