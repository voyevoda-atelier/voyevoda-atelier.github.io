---
title: The engine
description: Kirikiri, Kirikiri Z, Kirikiroid2 and krkr2, the chain of engines that makes a 2004 Windows visual novel run on a phone.
sidebar:
  order: 3
---

Both games run on **Kirikiri**, and that is the reason this port exists at
all. The port did not rewrite the games; it repaired an engine.

## Kirikiri

Kirikiri is an engine written by W.Dee, first released in 1998 and used by a
large share of Japanese visual novels of the 2000s. Kirikiri 2 was a
rewrite of the first version, and it is the engine Fate/stay night shipped
with in 2004.

A Kirikiri game is mostly data, which is what makes it portable:

- **TJS2 scripts.** A language close to JavaScript, in which the game's own
  systems are written: menus, saves, galleries, the flowchart.
- **KAG scenario scripts.** The text and its stage directions (show this
  picture, play this voice, wait for a click), run by KAG, a system itself
  written in TJS.
- **XP3 archives.** Containers that hold scripts, images, sounds and videos,
  sometimes encrypted by a filter specific to the game.
- **Plugins.** Windows DLLs for what scripts cannot do fast enough: visual
  effects, video, fonts.

Everything except the plugins is independent of Windows. An engine that
understands TJS2, KAG and XP3 on another system can run the original files
as they are. The plugins are where the trouble is: each one is Windows
machine code, and must be replaced by something else.

## Kirikiri Z

W.Dee's stable releases stopped in 2010. From 2013 the code has been
continued by others as **Kirikiri Z**, the modern branch of the engine. It
adds features that scripts can test for and rely on. The Ultimate Edition
patch of Fate/stay night is written for Kirikiri Z: it turns on its HD mode
only when the engine says it is Kirikiri Z.

## Kirikiroid2

**Kirikiroid2**, by zeas2, brought Kirikiri to Android. It is the reason
the community patches of both games come with a folder of files for Android:
their authors already had phones in mind.

## krkr2

[krkr2](https://github.com/2468785842/krkr2), by 2468785842 and
contributors, is a modernised, cross-platform continuation of the
Kirikiroid2 code: Android, Windows, Linux and macOS, with a current build
system. It is the engine this project forks.

The fork starts from krkr2 as it was on 7 November 2026 and adds twenty
changes. What they are is on the page
[What the port adds](/projects/fate-stay-night-hollow-ataraxia/what-it-adds/);
why krkr2 was chosen over the alternatives is in the repository's
[decisions](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/decisions.md#engine-krkr2).

## What this taught me about porting a Kirikiri game

The repository keeps a list of lessons for anyone who wants to port another
Kirikiri game with krkr2. The ones that cost the most time:

- **Say you are Kirikiri Z when the scripts expect it.** Otherwise they
  take another path, or call features that do not exist.
- **Read the log above the second start.** After an error at start-up the
  engine quietly starts again, and the second attempt ends in a crash that
  hides the real cause.
- **Watch memory with large archives.** A way of reading files that goes
  unnoticed with small archives is fatal with a 1.7 GB one.
- **The plugins are the real gap.** Each Windows DLL of a game needs a
  native replacement, a script stand-in, or the game does without it.

The full list is in
[The engine](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/engine.md#what-we-learned) in the
repository.
