---
title: The game
description: What PRIME GIRL is, its only release in 2001, and which copy the port runs.
sidebar:
  order: 2
---

## What it is

*PRIME GIRL* ([VNDB](https://vndb.org/v16597)) is a visual novel developed
by Falstaff and published by TRIFACT in Japan on 26 October 2001, for
Windows. It is a game for adults.

It follows Takuya Minagawa (23), a programmer at Office ASH, a small
software firm, over four weeks of winter: from Christmas Eve 2000 to
20 January 2001, in a fictional city called Ayakane. On Christmas Eve his
best friend, Tadasuke Enomoto (23), calls him to a small cocktail bar,
"maya", run by a woman everyone calls Maya-san (28), and the evening turns
into a string of introductions. The people he meets there are the cast,
among them Kiriko Nanase (20), Ryo Izaya (23), Kei Kamine (23) and Makoto
Izaya (19): working adults and students, with the bar as their meeting
place. There is no school setting.

The ages of Kiriko, Ryo, Kei, Tadasuke and Maya-san are given by the
script; those of Takuya and Makoto come from their character pages on
VNDB.

It is played on a calendar and a town map. Days are divided into time slots; in
the free ones the player picks a place on the map, and whom Takuya meets
there decides what follows. Choices come in two forms: a menu, or
**keywords** shown in a different colour inside a line of dialogue, which
the player clicks to pick up on that part of the sentence. From
15 January the story follows one of two routes, Kiriko Nanase's or Ryo
Izaya's.

There is no narration: every line is spoken, or is one of Takuya's
thoughts. Everyone but Takuya is voiced. The game has thirteen endings, an
event gallery, a scene replay list, a music room and two bonus scenarios
that open with progress. The music is MIDI.

VNDB gives its length as about nine hours, from two votes.

## Why it is worth the effort

It was never re-released and never translated, and before this project
nothing could read its files except the original Windows program, which
depends on Windows components of the DirectX 8 era. Its engine is its own,
and no other game is known to use it, so no existing tool or engine could
help.

## Its only release

VNDB lists a single release (checked through its public API on
14 December 2026):

| Date | Release | Language |
|---|---|---|
| 26 October 2001 | Falstaff / TRIFACT, Windows, CD-ROM, rated 18+ (catalogue number TFT-XG-01) | Japanese |

There is no re-release, no download edition and no English release. The
game has long been out of print and can only be found second-hand. This
project does not link to any copy and will not send one.

## Which copy the port runs

The game **as installed** on Windows, with its executable, which the new
engine never runs but reads a few tables from (the town map, some
strings). Only one version of that executable is supported: the engine
recognises it by size and fingerprint and refuses any other, rather than
read at a guessed address. The guide says how to check your copy.

The port was developed and tested with one installed copy of the game.
The files of the CD itself were not examined.

Details, file by file:
[the game's page in the repository](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/the-game.md).
