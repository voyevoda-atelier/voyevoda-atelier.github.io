---
title: WHITE ALBUM 2
description: The PC visual novel WHITE ALBUM 2 in English on Android, from your own copy of the game with the Todokanai fan translation applied.
sidebar:
  label: Overview
  order: 1
---

**Repository:** [voyevoda-atelier/white-album-2](https://github.com/voyevoda-atelier/white-album-2)

**The game on VNDB:** [WHITE ALBUM 2](https://vndb.org/v7771)

Play the PC edition of **WHITE ALBUM 2** in English on a phone, with the fan
translation by Todokanai TL and its subtitles, from the files of your own
copy of the game with that patch applied. It is a fork of
[wa2port](https://github.com/codescv/wa2port), a reimplementation of the
game's engine for Android, with the changes that were needed to read the
English patch.

:::caution[Unofficial fan project]
Not affiliated with or endorsed by Leaf / AQUAPLUS or by Todokanai TL. No
game file, no file of the English patch and no APK is provided, none will
be sent on request, and the project does not say where to get them. The one
exception is the launcher icon, which is the icon of the game's own
executable, as shipped by wa2port (see the repository's README). The PC
editions of the game are for adults. VNDB lists no official English
release (checked on 14 December 2026).
:::

## Status

| Game | Edition the port targets | Status |
|---|---|---|
| WHITE ALBUM 2 | A Windows install of the game with the Todokanai English patch applied (tested with version 1.0.3.0 of the patch) | Starts and plays in English on Android; on a phone, the title screen, the opening movie and the first scene were checked |

Platform: Android, tested on a foldable phone. iOS has not been attempted.

This port has been checked much less than the Fate one. The list of what
was verified, and of what was not, is short and is given below.

## Using it

There is no ready-made APK. You build the app once, then copy your own game
files to the phone.

- [Getting started](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/getting-started.md): from the
  repository and your patched copy of the game to the game running on a
  phone.
- [The game's files](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/white-album-2.md): which files
  the app needs, how the English patch is used, where saves go.
- [Building for Android](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/android.md)

## Known limitations

- Not recorded as checked on a device: a subtitled video of the patch, the patch's
  subtitles drawn on screen, the galleries and scene replay, and reading the
  game to the end.
- The video libraries in the repository were rebuilt for publication and
  those exact files have not been run on a device.
- The content added by the 2018 *Extended Edition* has not been tried, and
  whether the tested version of the patch translates it was not checked.
- The app keeps the application id of wa2port, so the two cannot be
  installed side by side.

The full list is in the [README](https://github.com/voyevoda-atelier/white-album-2#known-limitations).

## Read more here

- [The game](/projects/white-album-2/the-game/): what it is, its editions
  since 2010, and which one the port runs.
- [The engine](/projects/white-album-2/the-engine/): Leaf's engine, wa2port,
  and what the English patch changes in the game's files.
- [How the port was built](/projects/white-album-2/how-it-was-built/): the
  method, the order of the work, the decisions.
- [What the port adds](/projects/white-album-2/what-it-adds/): the changes,
  the tool, and what is left undone.

## How it was done

A personal hobby project: I chose what to port, provided the game and made
the decisions; the checks on a device were made on my phone. An AI
assistant did much of the investigation and wrote most of the changes, the
tool and the documentation, under my direction.

- [Overview of the port](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/README.md)
- [Changes](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/changes.md): one chapter per change, with
  the symptom, the cause, the fix and where it was checked.
- [Decisions](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/decisions.md): the choices made, with
  their reasons and consequences.

The story of this port: [WHITE ALBUM 2: the engine with another game's name in it](/blog/white-album-2/).

## Requests and problems

Open an issue on the [repository](https://github.com/voyevoda-atelier/white-album-2/issues). Please do not post game
files, patch files, download links or keys.
