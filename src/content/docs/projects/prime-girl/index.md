---
title: PRIME GIRL
description: A 2001 Japanese visual novel on Android and macOS, on a new engine written in Rust, with a complete English translation, from your own copy of the game.
sidebar:
  label: Overview
  order: 1
---

**Repository:** [voyevoda-atelier/prime-girl](https://github.com/voyevoda-atelier/prime-girl)

**The game on VNDB:** [PRIME GIRL](https://vndb.org/v16597)

Play **PRIME GIRL** (Falstaff / TRIFACT, 2001) on a phone or a modern
computer, in Japanese or in English, from the files of your own copy. The
game runs on an engine of its own, whose files no existing tool could read, so this
project wrote a new one from scratch, in Rust, by reading the original
executable. It also translates the whole game into English: the first
translation of it that we know of.

:::caution[Adult content]
PRIME GIRL is a game for adults (18+). It was released in 2001 for
Windows, in Japanese only, and never outside Japan. The English
translation covers the whole game, including its sex scenes, some of which
depict sexual violence. All the characters involved are adults. In the
repository, the English of these scenes is in a separate archive, which
the build tool merges by default.
:::

:::caution[Unofficial fan project]
Not affiliated with or endorsed by Falstaff, TRIFACT or any rights holder.
The repository contains no file of the game: no script, image, sound,
music, movie or executable, and no picture of the game. No game file and
no APK is provided, and none will be sent on request. VNDB lists a single
release of the game, the 2001 CD, and no digital or English edition
([VNDB page](https://vndb.org/v16597)).
:::

## Status

| Game | Edition the port targets | Status |
|---|---|---|
| PRIME GIRL | The 2001 Japanese release for Windows (CD), installed | On macOS the whole game runs, in Japanese and in English: automated runs reach all 13 endings and about 96% of the script's commands; no complete playthrough by hand is recorded. Complete on an Android emulator; installed on my phone, where I have played a first session |

Platforms: Android (arm64, Android 10 or later) and macOS. Linux and
Windows builds are expected to work but have not been tried; iOS has not
been attempted.

The original game has never been run by this project. Everything the new
engine does comes from reading the original program and the script; nothing
was compared on screen with the original.

## Using it

There is no ready-made APK. You build the engine (and the Android app)
once, build the English patch on your machine from your own game files,
then copy the game to the phone.

- [Getting started](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/getting-started.md):
  from the repository and your copy of the game to the game running, with
  the exact list of files, saves and a troubleshooting table.
- [The game's files](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/the-game.md):
  what to provide, where saves go.
- [Building](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/building.md)
  and [Android](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/android.md):
  tools, versions, touch controls.

## Known limitations

- The original game has never been run, so nothing was compared with it on
  screen.
- On my phone, sound, folding and the outer screen were not recorded as
  checked; the detailed checks were made on an emulator.
- Only one version of the game's executable is supported; the engine
  recognises it and refuses any other.
- Seven props in the gallery, shop signs in backgrounds and logos keep
  their Japanese text.
- The tools that build the patch are Python prototypes; the single Rust
  tool planned for players is not written yet.
- An APK built from the repository is signed with a debug key and has
  Android's default icon.

The full list is in the repository's
[status page](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/status.md).

## Licences

This project's code (the engine, the Android app and the tools) and its
documentation are under the MIT licence. The English translation is
**not**: it derives from the game's script, whose rights remain with their
holders, so it is published for preservation, with no licence granted, and
will be withdrawn at the request of a rights holder. The game itself, its
story, art, music and voices belong to their owners. Fonts, the sound bank
and the Rust libraries keep their own licences, listed in the repository's
[credits](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/credits.md).

## Read more here

- [The game](/projects/prime-girl/the-game/): what it is, its characters
  and its only release.
- [The engine](/projects/prime-girl/the-engine/): "Driver", Falstaff's
  in-house engine, as read in its executable.
- [How it was built](/projects/prime-girl/how-it-was-built/): from an
  unknown executable to a Rust engine, and how it was checked without the
  original.
- [The translation](/projects/prime-girl/the-translation/): how the English
  was made, how much was reviewed, and what is published.
- [What the project adds](/projects/prime-girl/what-it-adds/): the engine,
  the app, the tools, the documentation, and what is left undone.

## How it was done

A personal hobby project. I chose the game, provided the game files and
made the decisions recorded as mine in the repository; I reviewed the
English by samples and in play, and played the port on my phone, where I
reported the first defect. An AI assistant did the reverse engineering and
wrote the engine, the app, the tools, the translation and the
documentation, under my direction; separate AI passes reviewed the main
technical conclusions and the translation against the Japanese.

- [Overview of the documentation](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/README.md)
- [The original engine](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/original-engine.md)
  and its [file formats](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/file-formats.md)
- [How the engine was rebuilt](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/reconstruction.md)
  and the [decision log](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/decisions.md)

On the blog: [PRIME GIRL: rebuilding an engine without ever running it](/blog/prime-girl-rebuilding-an-engine/)
and [PRIME GIRL in English: what was reviewed, and how](/blog/prime-girl-in-english/).

## Requests and problems

Open an issue on the [repository](https://github.com/voyevoda-atelier/prime-girl/issues):
a defect, a translation error (quote the line's identifier and say what the
original means), another platform. Please do not post game files, download
links or keys.
