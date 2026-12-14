---
title: The engine
description: Driver, Falstaff's in-house engine for PRIME GIRL, as read in its executable without ever running it, and what was learned from it.
sidebar:
  order: 3
---

## An engine nothing was written about

PRIME GIRL runs on an in-house engine that calls itself a "driver" in its
own error messages. No public tool reads its files, the usual archive
tools do not know it, no other game is known to use it, and as far as we
know nothing had been written about it before this project.

Everything on this page comes from reading the game's Windows executable,
decompiled and, where the decompiler was unreliable, read in the assembly,
and from the game's own script. **The original game has never been run**,
on Windows, in a virtual machine or otherwise. The repository's
documentation marks each point as *read* in the code, *checked* against the
whole script, *seen* in the new engine, *inferred* or *unknown*.

## The files

The game's files are few and plain:

- **three archives** for images (PNG and palettised BMP), sound effects
  (WAV) and voices (MP3). They have no file names: a table of offsets, and
  the script refers to each file by its rank;
- **one script file** holding the whole game, with every byte inverted;
- standard **MIDI** files for the music and two **MPEG-1** movies;
- the **executable**, which also holds some of the game's data: the town
  map, the layout of the menus, the strings of its dialogs.

There is no compression and no encryption beyond the inverted bytes of the
script. Inverted back, the script shows its Japanese text in clear, mixed
with binary commands.

## How the script works

- **Text and commands in one stream.** The interpreter reads the script
  byte by byte: a `#` starts a command, anything else is text. A line of
  dialogue is simply bytes between two commands, with no length in front
  of it: the only way to know where a command ends is to know the layout
  of every command. There are 33 commands, 28 of which the game uses.
- **Variables.** Game variables (saved with a game), system variables
  (kept across games) and ten registers with fixed roles.
- **Keywords.** In a line of dialogue, `<` and `>` mark a keyword the
  player can click. The colour the code gives them is meant for Windows,
  which reads it as **cyan**: whether the authors wanted cyan or wrote
  yellow the wrong way round, the code cannot tell.
- **The map lives in the executable.** The script only says "show map
  number *n*"; which places each map offers is a table inside the program.
  A click on a place stores a number in a register instead of jumping, and
  the script then tests that register.
- **A completion rank opens the bonuses.** One command computes, from the
  pictures and endings seen, a rank from 0 to 5; the title screen reads it
  to add the gallery, the scene replay, the music room and the two bonus
  scenarios.
- **Saves record a checkpoint, not the current line.** A save keeps the
  last checkpoint (taken at a background change, a character change or a
  new page) as a byte offset into the script. Change the length of any text
  before it, and old saves no longer fit.

## Quirks worth knowing

A reimplementation has to know these, and a translator has to know some of
them:

- **A code offset hidden in the header.** Among two dozen counters, one
  field is the offset of the title screen's entry point in the code.
  Lengthen the text before it and returning to the title breaks.
- **Nothing wraps.** The original never wraps a line; only the script's
  own line breaks start a new one. A full page clears without a click.
- **Latin letters are second-class.** A one-byte character is drawn with
  no typing delay, is never logged, and does not extend a keyword's
  clickable area. With the original program, an English line would appear
  at once, would not wrap, would not be logged and, as far as the code
  shows, could not be clicked as a keyword. Nothing in the engine suggests it was designed with Latin
  text in mind.
- **Safety nets are missing.** The command number is not range-checked,
  the call stack writes past its end before complaining, a division by
  zero is not guarded.
- **Randomness never decides a branch.** It only feeds blinking, snow,
  rain and shaking.

## What is still unknown

Some details can only be settled by running the original, which was never
done: how it really looks and sounds, the exact width of a Latin letter in
its simulated bold font, the timing of some effects, its volume levels,
the meaning of a few header fields and command fields. The repository's
documentation lists them all.

## What was learned

- **A script can prove its own decoding.** If any command's size is wrong,
  everything after it shifts and labels land in the middle of other
  commands. A decoder that explains every byte and puts the file back
  together identically is therefore strong evidence.
- **The data answers what the code cannot.** The script confirmed, for
  example, that every keyword choice has exactly as many targets as
  keywords in the line before it, and that voice numbers are ranks in the
  archive (the length of each voice file correlates with the length of its
  line).
- **Read the decompiler with suspicion.** It lost the object pointer on
  calls through the command table and was misled by C++ virtual bases; the
  short handlers were read in the assembly instead.

Sources: [the original engine](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/original-engine.md)
and [the file formats](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/file-formats.md)
in the repository.
