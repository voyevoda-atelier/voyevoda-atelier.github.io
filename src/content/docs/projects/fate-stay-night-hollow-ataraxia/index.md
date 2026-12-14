---
title: Fate/stay night & Fate/hollow ataraxia
description: Two PC visual novels by TYPE-MOON on Android, each as its own app, from your own copy of the games.
sidebar:
  label: Overview
  order: 1
---

**Repository:** [voyevoda-atelier/fate-stay-night-hollow-ataraxia](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia)

**The games on VNDB:** [Fate/stay night](https://vndb.org/v11) ·
[Fate/hollow ataraxia](https://vndb.org/v50)

Play the PC editions of **Fate/stay night [Réalta Nua]** and
**Fate/hollow ataraxia** on a phone, each as its own app, from the files of
your own copy. It is a fork of
[krkr2](https://github.com/2468785842/krkr2), the cross-platform Kirikiri
engine, with the changes that were needed for these two games on Android.

:::caution[Unofficial fan project]
Not affiliated with or endorsed by TYPE-MOON. No game file and no APK is
provided, and none will be sent on request. The one exception is the
launcher icons, which are built on the two games' title logos (see the
repository's README). The current official editions are sold on Steam:
[Fate/stay night REMASTERED](https://store.steampowered.com/app/2396980/Fatestay_night_REMASTERED/)
and
[Fate/hollow ataraxia REMASTERED](https://store.steampowered.com/app/2396990/Fatehollow_ataraxia_REMASTERED/).
This port expects the files of the original PC editions and has not been
tried with the REMASTERED ones.
:::

## Status

| Game | Edition the port targets | Status |
|---|---|---|
| Fate/stay night [Réalta Nua] | Original PC archives with the community Ultimate Edition patch | Playable from start to finish on Android |
| Fate/hollow ataraxia | Your PC copy with the community English and PS Vita voice patches applied | Playable on Android; mini-games not tried |

Platform: Android, tested on a foldable phone. iOS has not been attempted.

## Using it

There is no ready-made APK. You build the app once, then copy your own game
files to the phone.

- [Getting started](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/getting-started.md): from the
  repository and your copy of a game to the game running on a phone.
- [Building for Android](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/android.md)

## Known limitations

Most of Fate/stay night's special visual effects are not drawn on Android,
the mini-games of hollow ataraxia were not tried, and only 64-bit ARM
phones have been tested. The full list is in the
[README](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia#known-limitations).

## Read more here

- [The two games](/projects/fate-stay-night-hollow-ataraxia/the-games/): what
  they are, their editions since 2004, and which one the port runs.
- [The engine](/projects/fate-stay-night-hollow-ataraxia/the-engine/):
  Kirikiri, Kirikiri Z, Kirikiroid2 and krkr2.
- [How the port was built](/projects/fate-stay-night-hollow-ataraxia/how-it-was-built/):
  the method, the order of the work, the decisions.
- [What the port adds](/projects/fate-stay-night-hollow-ataraxia/what-it-adds/):
  the engine changes, the tools, and what is left undone.

## How it was done

A personal hobby project: I chose what to port, provided the games, took the
decisions and tested on my phone; an AI assistant did much of the
investigation and wrote most of the engine changes, the tools and the
documentation, under my direction.

- [Overview of the port](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/README.md)
- [Engine changes](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/engine-changes.md): one chapter
  per change, with the symptom, the cause, the fix and where it was checked.
- [Decisions](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/decisions.md): the choices made, with
  their reasons and consequences.
- [Fate/stay night](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/games/fate-stay-night.md) and
  [Fate/hollow ataraxia](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/games/fate-hollow-ataraxia.md):
  files to provide, saves and progress, known issues.

On the blog: [Fate/stay night and Fate/hollow ataraxia on a phone](/blog/fate-on-a-phone/)
and [Why Fate/stay night came first](/blog/why-fate-stay-night-came-first/).

## Requests and problems

Open an issue on the [repository](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/issues). Please do not post game
files, download links or keys.
