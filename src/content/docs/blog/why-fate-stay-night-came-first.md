---
title: Why Fate/stay night came first
date: 2026-12-14
authors: voyevoda
tags:
  - Fate
  - Kirikiri
  - History
excerpt: Fate/stay night was the first visual novel I read, and the one that has stayed with me the most. This is the story of the game, of the engine under it, and of how a 2004 Windows game ended up on my phone.
---

Fate/stay night was the first visual novel I read, and it is still the one
that has stayed with me the most. It is also the first port I am
publishing.

This post is the long version of the announcement: where the game comes
from, what engine runs it, how the port was built, and what it adds.

## A game from 2004, in six editions

Fate/stay night came out for Windows in January 2004. It was the first
commercial release of TYPE-MOON, and it is a long read: one story told
three times, through three routes in a fixed order, each showing the same
two weeks from another side.

It has been reissued again and again over twenty years. A PlayStation 2 edition in 2007,
*Réalta Nua*, removed the adult scenes, added voices for the whole cast and
a final episode. That edition returned to Windows in 2011, went to the
PlayStation Vita in 2012 with new animated openings, came to phones in
Japan in 2015, in Japanese, and became the base of
*Fate/stay night REMASTERED* in 2024, the first official release in English.
The sequel, *Fate/hollow ataraxia*, followed the same road: Windows in 2005,
Vita in 2014, a REMASTERED edition in 2025.

For most of those twenty years, though, reading it in English meant the PC
edition and the work of fans. Around the 2011 Windows edition the community
built what is now called the *Ultimate Edition*: HD images, an English
translation, the Vita openings and soundtrack, all in one patch. That is the
edition I wanted on my phone. The page
[The two games](/projects/fate-stay-night-hollow-ataraxia/the-games/) has
the details.

## An engine that was built to be data

What makes the port possible is the engine. Fate/stay night runs on
Kirikiri, written by W.Dee and begun in 1998. A Kirikiri game is
almost entirely data: scripts in a language close to JavaScript, scenario
files, archives. Only a handful of plugins are tied to Windows.

So the game never needed to be rewritten. It needed an engine that speaks
the same language on another system, and people had already built one.
W.Dee's engine was continued as Kirikiri Z from 2013; Kirikiroid2 took it to
Android; [krkr2](https://github.com/2468785842/krkr2) modernised that code
and made it cross-platform. The authors of the Ultimate Edition had even
prepared their patch for Android.

I started from there. Everything this project does stands on that chain, and
on the people who kept that engine alive. The page
[The engine](/projects/fate-stay-night-hollow-ataraxia/the-engine/) goes
into more detail.

## The same loop, again and again

With all that in place, the game still did not run. The work was one loop,
repeated: run the game until something goes wrong, find the cause, fix the
engine, check, write it down.

With the patch's HD archive in place, the game did not reach the title
screen: Android killed the app for using more than 2 GB of memory. Then the game stopped on features of
Kirikiri Z that the engine lacked. Then it reached the end of the prologue
and waited forever on a blank screen, where the opening movie should have
played. After that came the problems you only notice when you actually
read: a phone that gets warm on a still page, a menu you cannot read in
landscape, letters clipped at the bottom, a hover that stays after your finger
has left.

Fate/hollow ataraxia added its own: silent voices, encrypted archives, a
gallery that crashed on a touch screen. The last engine fix was for the
most ordinary action there is: both games froze when asked to quit.

Twenty changes in the end, each with its symptom, its cause, its fix and
where it was checked. The game's own files were never modified: the one
script that had to be corrected is replaced by a fixed copy in a separate
archive, which each player builds from their own files.
[How the port was built](/projects/fate-stay-night-hollow-ataraxia/how-it-was-built/)
has the method and the order of the work.

## What it adds

For the reader, two apps that open straight into the games, from the files
of a copy they own.

For the next person who ports a Kirikiri game, most of the fixes are not
about Fate at all. The video mode, the fonts, the Japanese text encodings,
the memory fix and the quit fix apply to any game on this engine. So do the
tools for its archives, and the notes on what went wrong and why.

And for anyone curious, the record: every change and every decision is
written down, with what was verified and what was not.
[What the port adds](/projects/fate-stay-night-hollow-ataraxia/what-it-adds/)
lists all of it, including what is still missing. The special visual effects
are the main gap: they are Windows plugins, and on Android they are not
drawn.

## Why bother, when a remaster exists

Because the REMASTERED editions are the right way to buy and read these
games today, and they are not on phones; the official phone edition is in
Japanese only. And because the PC edition, with the patch fans spent years
building, is the one I wanted in my pocket.

I think a phone is where a visual novel belongs. Getting this one there
took an engine begun in 1998, the work of several people I have never met,
and an AI assistant: I have little spare time, and I directed the work
while the assistant did much of the investigation and wrote most of the
code and documentation. The [About](/about/) page says more.

The repository is
[voyevoda-atelier/fate-stay-night-hollow-ataraxia](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia).
It contains no game files, apart from launcher icons built on the two
games' title logos; you bring your own copy.

The games on VNDB: [Fate/stay night](https://vndb.org/v11),
[Fate/hollow ataraxia](https://vndb.org/v50).
