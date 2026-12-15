---
title: "Dohna Dohna: the day that kept repeating"
date: 2026-12-15
authors: voyevoda
tags:
  - Dohna Dohna
  - System 4
excerpt: AliceSoft's games run on a virtual machine of their own, which fans have been rebuilding for years. On a phone, the English edition of Dohna Dohna kept replaying its first event, because of the shape of a digit.
---

Dohna Dohna is a game by AliceSoft, released in Japan in 2020 and in English by
Shiravune in 2021. It is part visual novel, part management game, part
turn-based battles in dungeons.

It is also for adults only, and dark. In a city owned by a single company, you
lead one of the clans that defy it, and the clan lives off kidnapping and forced
prostitution. The game does not hide it, and neither should this page.

Readers on VNDB report about 45 hours, much of it spent reading and in menus.
That suits a phone, if the engine can be made to run there.

## Thirty years of doing it differently

AliceSoft was born of a failure. In the late 1980s a company called Champion Soft decided to
give up games for adults. Its games for all ages sold so badly that it came close to
bankruptcy, and in 1989 it went back, under a new name. One of the very first was
[*Rance*](https://vndb.org/v1414), a role-playing game with an awful man for a hero. It sold
about 600 copies at first, and that was judged satisfactory.

Rance came back for almost thirty years, until a tenth and last main game in
[2018](https://vndb.org/v20802). Over that time AliceSoft became one of the giants of adult games in Japan,
and an odd one: where most of the others told love stories, it made role-playing and
strategy games. In 2003 it even allowed fans to share a list of its old games for free.

Dohna Dohna came two years after the end of Rance, and it is very much an AliceSoft game: one
you play as much as you read.

AliceSoft: [official site](https://www.alicesoft.com/), [VNDB](https://vndb.org/p120).

## A studio with its own computer

AliceSoft has written its own engines for decades, and numbers them. System 3
ran its games in the 1990s. Its scripts worked a little like BASIC, line by
line, and it grew until it became hard to maintain. **System 4** was a fresh
start, in C++.

The idea is the one behind Java. The game's scripts are written in a real
programming language, with structures and objects, then compiled for a computer
that does not exist. The engine plays the part of that computer: a virtual
machine. A System 4 game is made of:

- **an `.ain` file**, with all the compiled scripts. Its format has changed
  many times; Dohna Dohna uses version 14;
- **libraries**, the functions the scripts call to draw, play a sound or handle
  text. These are real Windows code, inside the game's program;
- **`.afa` archives** for the images, sounds and voices;
- **`.fnl` fonts**, drawn pixel by pixel.

For a while, AliceSoft even gave its tools away to fans who wanted to make their
own games.

## The people who rebuilt it

Fans had already rewritten System 3 for Linux, under the name xsystem35. For
System 4, the work is [xsystem4](https://github.com/nunuhara/xsystem4), by
Nunuhara Cabbage, public since 2019. The rest is a relay race:

- kichikuou turned it into
  [an Android app](https://github.com/kichikuou/xsystem4-android);
- USADA-KARROT [added version 14](https://github.com/USADA-KARROT/xsystem4) of
  the scripts, the one this game needs;
- scese250 [put the pieces together](https://github.com/scese250/xsystem4-android-dohnadohna)
  for Dohna Dohna on Android, in November 2026.

We arrived a week later, with the English edition. Theirs had been developed
mostly on the Chinese one.

## The same morning, again

The game started. The first event of the story played. The next morning, it
played again, and again the morning after. The rest of the game never opened.

Nothing had crashed, and there was no error to read. The only way in was the
compiled scripts. We wrote a small disassembler, which turns the `.ain` file back
into readable instructions, and looked for whatever decides which event comes
next.

The script takes the name of an event, keeps the digits, and asks the engine to
make a number out of them. That number came back as zero, every day.

The reason is the shape of the digits. Japanese text has two kinds: the ordinary
ones, and wide ones, as wide as a Japanese character. The event names use the
wide ones, even in the English edition. To the C function the engine relied on,
they are not digits at all:

```text
atoi("12")    → 12
atoi("１２")  → 0
```

We then read how the original program does it. Before converting, it quietly
replaces wide digits with ordinary ones. Nothing in the scripts says so. The
Android version already did this for the Chinese edition, which encodes its text
in another way; the rule had never been written for the encoding of the English
one.

The fix is about forty lines. The next morning, the story moved on.

## Four smaller repairs

Each is a place where the new engine behaved almost like the original.

- **The settings screen** would not open. The engine looked for its file with
  the game; the original keeps it with the saves.
- **Small texts ran into each other.** The original gives each letter a cell of
  whole pixels, rounded up, and counts the extra width of bold. The engine did
  neither, so every letter lost a little room.
- **The Back key** opened the settings in the middle of a dialogue. In this game,
  "back" is the right mouse button, so that is what the key now sends.
- **Leftover characters**: "１2" became "122", because a function shortened a
  text without marking its new end.

## Checking a game too long to play

There are almost 60,000 messages in the English text and more than 22,000 voice
files. Nobody was going to look at them all on a phone.

But the `.ain` file holds every message, and the font gives the width of every
letter. So a tool measures each line of the game on a computer, with the engine's
own rules. For the sound, a test version wrote what it played to a file, and the
46 voices of one passage were matched with the game's voice files, in the right
order.

## Where it stands

It was tested on an emulator up to day 4 of the story, and I have played it on my
phone since. What comes after day 4 has not been checked.

---

Each change is explained in
[the repository](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/engine-changes.md),
and [the project's page](/projects/dohna-dohna/) explains how to run it with
your own copy of the English edition, which is on sale; its releases are listed
on [VNDB](https://vndb.org/v27519).
