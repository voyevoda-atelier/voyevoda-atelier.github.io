---
title: Fate/stay night and Fate/hollow ataraxia on a phone
date: 2026-12-14
authors: voyevoda
tags:
  - Kirikiri
  - Android
  - Fate
excerpt: The first project of the atelier is public. What it is, and a few of the problems that stood between two Windows visual novels and a phone.
---

The first project of the atelier is public:
[Fate/stay night & Fate/hollow ataraxia](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia), two PC visual novels by
TYPE-MOON running on Android, each as its own app, from the files of a copy
you own. This post says what it is and describes a few of the problems met
along the way. The full record is in the repository.

## Why these two

Both are long visual novels, almost all reading, and their PC editions run on
Windows. I wanted to read them on my phone. Their scripts are written for
the Kirikiri engine, whose script language is portable: an engine that
reimplements Kirikiri can run the original files unchanged. Such an engine
exists, [krkr2](https://github.com/2468785842/krkr2), and the community
*Ultimate Edition* patch of Fate/stay night already targets that engine family
on Android. So the plan was not to rewrite anything, only to find out what
stopped the games from running and fix the engine there.

## What stood in the way

Twenty changes to the engine, each documented with its symptom, cause and
fix. A few of them:

- **The game was killed while starting.** With the patch's 1.7 GB HD archive,
  the process grew past 2 GB and Android killed it. Ordinary files were being
  loaded whole into memory, twice. Reading them from disk as a stream fixed
  that; once the Kirikiri Z features the patch expects were added as well,
  the game reached its prologue at about 400 MB (measured on an emulator).
- **A blank screen at the end of the prologue.** The script plays the opening
  movie in a mode where Windows reports "ready" and "playing" asynchronously,
  and waits for those reports. The engine's player never sent them, so the
  game waited forever.
- **A warm phone doing nothing.** The renderer redrew sixty times a second
  even on a still page. At thirty, idle load went from about 37% to about
  17% of a core. Building the engine with optimisation, which the debug
  variant did not do, cut the start-up from over thirty seconds to
  twenty-one.
- **Silent voices in hollow ataraxia.** The community voice patch uses about
  24,000 voice files in the PS Vita's ATRAC9 format, which the bundled
  decoder does not know. The fork adds a decoder built on
  [LibAtrac9](https://github.com/Thealexbarney/LibAtrac9).
- **Quit froze both games.** On exit the engine waited for its audio thread
  before asking it to stop.

One fix is not in the engine at all. The gallery of hollow ataraxia crashed
on a touch screen because one script reads a variable that, on a PC, the
mouse or the initial focus has always set first. The repository has a tool that builds a small extra archive
with the corrected script from your own files, so the game's archives stay
untouched and no game script is published.

## What is in the repository, and what is not

There is the engine fork, the tools, a
[getting-started guide](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/getting-started.md) and
the [documentation of the port](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/README.md). There
are no game files, no keys and no APK, and none will be sent on request: you
build the app and bring your own copy of the games. The one exception is the
launcher icons, built on the two games' title logos, as the repository's
README says.

Not everything is finished. Most of Fate/stay night's special visual
effects (smudge, noise, haze, sparks and others) are not drawn on Android,
the mini-games of hollow ataraxia were not tried, and iOS was not
attempted. Each page of the documentation says what was verified and
what was not.

## How it was done

I am a developer by trade and I have little spare time, so I work with an AI
assistant; without it this hobby would not move forward. I chose what to
port, provided the games, took the decisions and tested on my phone; the
assistant did much of the investigation and wrote most of the engine
changes, the tools and the documentation, under my direction. That is how I
intend to work on the next projects too, and it is said plainly in each of
them. More on the [About](/about/) page.

The repository is open to contributions. If something does not work for
you, or if you would like to see another platform or another game, open an
[issue](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/issues).

The games on VNDB: [Fate/stay night](https://vndb.org/v11),
[Fate/hollow ataraxia](https://vndb.org/v50).
