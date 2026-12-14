---
title: "Dohna Dohna on a phone: a story that would not advance"
date: 2026-12-14
authors: voyevoda
tags:
  - Android
  - System 4
  - Dohna Dohna
excerpt: The third project of the atelier is public. An Android build of the game existed; with the English edition, the story replayed its first event every day. Why, and how it was found.
---

The third project of the atelier is public:
[Dohna Dohna](https://github.com/voyevoda-atelier/dohna-dohna), the English PC edition of AliceSoft's game, on Android,
from the files of a copy you own. This one is a small fork with one
interesting bug in it.

## Someone had done most of it

Dohna Dohna runs on System 4, AliceSoft's engine, and
[xsystem4](https://github.com/nunuhara/xsystem4) reimplements System 4 as
open source. This game needs a recent version of the script format, and an
Android build with that support,
[made for this game](https://github.com/scese250/xsystem4-android-dohnadohna),
had been released a week before I tried. It builds in turn on three other
projects, credited in the repository.

It had been developed mostly on the Chinese edition of the game. I have
the English one.

## The day that repeated

The game started. Then the first story event played again the next
morning, and the morning after. The phase of the game that follows it
never opened.

The story simply did not move on. The way in was the game's own bytecode: a small disassembler showed
which script function decides what the next story event is. It takes the
name of an event, keeps its digits, and asks the engine to turn them into
a number.

In the English edition those digits are full-width characters, the wide
digits used in Japanese text. The engine handed the text to a standard C
function that stops at the first character it does not know, and got 0.
The story counter never moved.

The original executable does something the scripts never mention: it turns
full-width digits into plain ones first. The build I started from already
did that for the Chinese edition's encoding. For the English edition's, the
rule was missing. About forty lines fixed it.

## The rest

Five smaller changes: a configuration screen that did not open, small
texts squeezed together because the bitmap font's cells were computed
differently from the original, the Back key, a string fault, and a
separate application id.

And tools, because a game this size cannot be checked by playing: the
English text has almost 60,000 messages, so every line was measured
offline with the engine's own font rules.

## What it is, and what it is not

The repository contains no game file and no APK. It does contain two
pictures of the game, inherited from the project it forks, the app icon
and the launcher's background; the README says so, and says what would be
removed on request.

It is a fork on GitHub for a reason the README also states plainly: the
Android app code it inherits has no licence. The engine and my changes to it
are under the GNU GPL.

It was tested on an emulator set up like my phone, up to day 4 of the
story. I have played it on the phone since, but those sessions were not
part of the tests: sound and temperature on a real device were not
measured.

## How it was done

As before: I chose what to port, provided the game and made the decisions;
an AI assistant did much of the investigation and wrote most of the engine
changes, the tools and the documentation, under my direction.

More on the [project's page](/projects/dohna-dohna/). Problems and
requests: open an [issue](https://github.com/voyevoda-atelier/dohna-dohna/issues).

The game on VNDB: [Dohna Dohna](https://vndb.org/v27519).
