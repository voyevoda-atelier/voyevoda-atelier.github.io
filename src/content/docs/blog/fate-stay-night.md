---
title: "Fate/stay night: how a 1998 engine got it onto my phone"
date: 2026-12-15
authors: voyevoda
tags:
  - Fate
  - Kirikiri
excerpt: The story of Kirikiri, the engine under Fate/stay night, of the people who kept it alive for almost thirty years, and of what we had to change in it to read the game on a phone.
---

Fate/stay night was the first visual novel I read, and it is still the one that
has stayed with me the most. When I started putting visual novels on my phone,
it came first.

## One story, told three times

It came out for Windows in January 2004, the first commercial release of
TYPE-MOON. It tells the same two weeks three times, through three routes in a
fixed order, each showing them from another side. It is long, and it is almost
entirely reading. A sequel, Fate/hollow ataraxia, followed in 2005.

The game then spent twenty years being reissued: on PlayStation 2 in 2007, with
a full voice cast and one more episode, back on Windows in 2011, on the PS Vita
in 2012, on phones in 2015. All of it in Japanese. The first official English
release, the REMASTERED edition, came in 2024.

Until then, reading it in English meant the PC version and the work of fans.
They built a single patch for the 2011 Windows release, the **Ultimate
Edition**, with an English translation, sharper images, and the openings and
soundtrack of the Vita version. That is the version I wanted in my pocket.

It runs there today, from its original files. Most of the credit goes to its
engine, which turns out to have a better story than I expected.

## A studio that began with a floppy disk

In August 1999, at Comiket, the big Tokyo fair where fans sell what they make,
a few people were giving away a floppy disk. It held a preview of a visual
novel, *Tsukihime*, and the name of the group making it: TYPE-MOON. Kinoko Nasu
wrote, Takashi Takeuchi drew. They had made 300 copies. At the winter fair they
sold a trial version, 50 copies at 100 yen each.

The full [*Tsukihime*](https://vndb.org/v7) was ready in December 2000, still sold
at Comiket, and it became a hit. The amateurs founded a company, and for its
first game took up an old story of Nasu's, from before *Tsukihime*: Fate. Few
studios have grown so fast. Fate is now films, series and *Fate/Grand Order*, a
phone game that has earned billions.

TYPE-MOON: [official site](https://typemoon.com/), [VNDB](https://vndb.org/p6).

## An engine that keeps the game at arm's length

TYPE-MOON's earlier game, Tsukihime, ran on NScripter. For Fate they used
**Kirikiri**, begun in 1998 by a developer known as W.Dee.

Kirikiri draws a hard line between the engine and the game. The engine is a
Windows program in C++ that knows how to do a few things: stack images in
layers, draw text, play sound, read files. Everything that makes the game *this*
game sits outside it, as data:

- **TJS2**, a scripting language close to JavaScript. Menus, saves, galleries
  and the flowchart are all written in it.
- **KAG**, the language of the story itself, run by a system written mostly in TJS2. It is text with stage directions in brackets.
- **XP3**, the archive format that packs it all.
- **Plugins**, Windows DLLs for what scripts are too slow to do: special
  effects, mostly.

A scene in KAG looks like this (a made-up one):

```text
[image storage="corridor" layer=base page=fore]
[playse storage="door"]
Someone was already there.[l][r]
They did not turn around.[p]
```

Show a picture, play a sound, write a line, wait for a click. There is not a
trace of Windows in it. An engine that understands these three formats on
another system can run the game without changing it. Only the DLLs are stuck.

## The people who kept it going

W.Dee published the source code, and that is why any of this exists.

- **Kirikiri 2** is the generation Fate shipped with. Its last stable release
  dates from 2010.
- **Kirikiri Z** took over from there, maintained by the people who used it.
  TYPE-MOON is in its list of contributors.
- **Kirikiroid2**, by zeas2, carried the engine to Android. The Windows parts
  were replaced: cocos2d-x for the screen, FFmpeg for the movies.
- **[krkr2](https://github.com/2468785842/krkr2)**, by 2468785842 and
  contributors, has been modernising that code since December 2024.

The authors of the Ultimate Edition had phones in mind too: on Android, their
patch swaps nine of TYPE-MOON's DLLs for scripts.

So we had an engine and a patch that were meant to fit. We put them together,
and the app died on start-up.

## What we changed in the engine

Twenty changes in all. These are the ones worth telling.

**Reading a file without swallowing it.** The patch's HD images are one 1.7 GB
archive. The engine opened it with a reader meant for small files bundled in
the app: load everything into memory, then copy it. Past 2 GB, Android killed
the process. Files on the phone's storage are
now read from disk as they are needed, and the game reaches its prologue at about
400 MB.

**Admitting to being Kirikiri Z.** The patch asks the engine which generation
it is, and turns on its HD mode only for Kirikiri Z. Our engine descends from
it, but the line saying so had been commented out. We put it back, then added
the few functions the scripts now expected to find.

**Answering like Windows.** At the end of the prologue, the opening movie left
a blank screen. On Windows, Kirikiri Z hands movies to a system component that
opens them in the background and calls back when it is ready. The script waits
for that call before pressing play. FFmpeg opens the file at once and had
nothing to announce, so the script waited forever. The engine now sends the
message the script is listening for.

**A font called "UI".** Some text was cut off at the bottom of the save
screen. The game asked for "MS UI Gothic"; the engine looked for a font called
"UI". The function that trims spaces around a name had its test backwards,
and kept only what lay between the first space and the last. Every font with a
space in its name was "missing" and replaced by another, with other
proportions.

**Voices from another console.** The sequel, Fate/hollow ataraxia, is played
here with community patches too, and they take its 24,000 or so voices from the
PS Vita edition. They are in ATRAC9, a Sony format
that the engine's version of FFmpeg cannot decode. We connected
[LibAtrac9](https://github.com/Thealexbarney/LibAtrac9), an open-source
decoder, to the engine's sound system.

**A phone that works less.** The engine redraws the whole screen all the time,
even when nothing moves. Going from 60 to 30 images a second cut its idle load
from 37 % to 17 % of a processor core. Then we noticed we had been testing a
build with the compiler's optimisations turned off. With them on, the title
screen came up in 21 seconds instead of more than 30.

**Two lines in the wrong order.** Choosing Quit froze both games. The engine was
waiting for its sound thread to end, and only then asked it to stop:

```cpp
WaitFor();    // wait until the thread has finished
Terminate();  // ask it to finish
```

Swap the two, and the game quits.

## The one thing wrong with a game

One bug was not in the engine. The gallery of hollow ataraxia crashed at the
first page turn: its script looks up the selected thumbnail, and on a touch
screen nothing has been selected yet. The variable had no starting value.

Kirikiri has an elegant way out. The community release loads every patch
archive in alphabetical order, and the last one wins. So we did not touch the
game: a tool takes the script from your own copy, changes that one value, and
packs it in an archive whose name sorts last.

## What still does not work

The DLLs, as expected. The scripts that stand in for them keep the game running
but draw nothing, so the haze, the sparks and the noise effects are missing on
the phone. Bringing them back means rewriting each one for Android. The
mini-games of hollow ataraxia have not been tried.

Everything else is the original game, read by a distant descendant of the
engine it was made for.

---

Every change, with its cause and its code, is in
[the repository](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/engine-changes.md),
and [the project's page](/projects/fate-stay-night-hollow-ataraxia/) explains
how to run it with your own copy of the games. To buy them today, the official
REMASTERED editions are on
[Steam](https://store.steampowered.com/app/2396980/Fatestay_night_REMASTERED/). The games on VNDB:
[Fate/stay night](https://vndb.org/v11) and
[Fate/hollow ataraxia](https://vndb.org/v50).
