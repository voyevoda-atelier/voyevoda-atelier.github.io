---
title: Dohna Dohna
description: The English PC edition of Dohna Dohna on Android, from your own copy of the game, on a fork of the xsystem4 engine.
sidebar:
  label: Overview
  order: 1
---

**Repository:** [voyevoda-atelier/dohna-dohna](https://github.com/voyevoda-atelier/dohna-dohna)

**The game on VNDB:** [Dohna Dohna](https://vndb.org/v27519)

Play the English PC edition of **Dohna Dohna ~ Let's Do Bad Things
Together** (AliceSoft, published in English by Shiravune) on a phone, from
the files of your own copy. It is a fork of
[scese250/xsystem4-android-dohnadohna](https://github.com/scese250/xsystem4-android-dohnadohna),
an Android build of the open-source System 4 engine
[xsystem4](https://github.com/nunuhara/xsystem4), with the fixes the English
edition needed.

:::caution[Unofficial fan project]
Not affiliated with or endorsed by AliceSoft or Shiravune. The game is for
adults. No game file and no APK is provided, and none will be sent on
request. The repository does contain two pictures of the game, both
inherited from the project it forks: the app icon, which is the icon of the
game's executable, and the launcher's background, which is the game's key
art (see the repository's README). The official English edition is on sale;
its releases are listed on the game's
[VNDB page](https://vndb.org/v27519).
:::

## Status

| Game | Edition the port targets | Status |
|---|---|---|
| Dohna Dohna ~ Let's Do Bad Things Together | English edition by Shiravune, download version, for Windows | Tested on an emulator up to day 4 of the story; I have played it on my phone since, without recorded checks |

Platform: Android. iOS and desktop builds have not been attempted.

The recorded tests were made on an Android emulator set up like the inner
screen of a foldable phone. I have played the game on my phone since, but
sound, load and temperature there were not measured.

## Using it

There is no ready-made APK. You build the app once, then copy your own game
folder to the phone.

- [Getting started](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/getting-started.md): from the
  repository and your copy of the game to the game running on a phone.
- [The game's files](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/games/dohna-dohna.md): what to
  copy, where saves go, what was verified.
- [Building for Android](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/android.md)

## Known limitations

- The "Matching" phase and everything after day 4 were not reached.
- The picture stays 16:9, with black bars on a squarer screen.
- Lists scroll with two fingers; one finger drags sliders and items.
- A save made with a build that lacks the story fix keeps replaying the
  first event: start a new game.
- Only the English download edition was tried.

The full list is in the [README](https://github.com/voyevoda-atelier/dohna-dohna#known-limitations).

## Licences

The engine, xsystem4, is under the GNU GPL, and so are this project's
changes to it and its tools. The Android app code around the engine, which
this project inherits, carries no licence at all. The repository is a
GitHub fork of the project it builds on, and its README says this plainly.

## Read more here

- [The game](/projects/dohna-dohna/the-game/): what it is, its editions,
  and which one the port runs.
- [The engine](/projects/dohna-dohna/the-engine/): System 4, xsystem4, and
  the chain of projects this one stands on.
- [How the port was built](/projects/dohna-dohna/how-it-was-built/): the
  method, the main bug, the testing, the decisions.
- [What the port adds](/projects/dohna-dohna/what-it-adds/): the engine
  changes, the tools, and what is left undone.

## How it was done

A personal hobby project: I chose what to port, provided the game and made
the decisions; the checks were made on an emulator set up like my phone, on
which I have played the game since. An AI assistant did much of
the investigation and wrote most of the engine changes, the tools and the
documentation, under my direction.

- [Overview of the port](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/README.md)
- [Engine changes](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/engine-changes.md): one chapter
  per change, with the symptom, the cause, the fix and how it was checked.
- [Decisions](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/decisions.md): the choices made, with
  their reasons and consequences.

On the blog: [Dohna Dohna on a phone: a story that would not advance](/blog/dohna-dohna-on-a-phone/).

## Requests and problems

Open an issue on the [repository](https://github.com/voyevoda-atelier/dohna-dohna/issues). Please do not post game
files, download links or keys.
