---
title: "YOU and ME and HER: keep the scripts, rewrite the rest"
date: 2026-12-15
authors: voyevoda
tags:
  - YOU and ME and HER
  - Nitroplus
excerpt: Nitroplus built this game like two machines, one inside the other. We kept the inner one, threw away the outer one, and wrote it again for a phone.
---

YOU and ME and HER: A Love Story is a visual novel by Nitroplus, released in Japan
in 2013 and in English by JAST USA in 2020. It is a love story, as the title says,
about fifteen hours long, and it deals with mature themes; the Japanese original
is rated 18+.

That is all I will say about it. This game is best played knowing nothing, and if
you have not read it, you should do that before reading anything about it,
including most of the internet. The rest of this article is about the studio and the engine.

## The studio behind it

Nitroplus arrived in February 2000 with
[*Phantom of Inferno*](https://vndb.org/v45), a story of amnesiac assassins and the
American mafia, full of carefully drawn guns. It was also the first work of its writer, Gen
Urobuchi. In 2003 he wrote [*Saya no Uta*](https://vndb.org/v97), a short horror story.

The studio then spread well beyond its own games. With 5pb. it made
[*Steins;Gate*](https://vndb.org/v2002). Urobuchi wrote *Fate/Zero*, the prequel to
[Fate/stay night](/blog/fate-stay-night/), with TYPE-MOON. And
Nitroplus has long held a music festival of its own.

YOU and ME and HER comes from another of its writers, Shimokura Vio, who also directed it.

Nitroplus: [official site](https://www.nitroplus.co.jp/), [VNDB](https://vndb.org/p42).

## A game inside a program

Nitroplus has used several engines. The best known, N2System, has been studied by
fans for years, and has
[an open-source rewrite in progress](https://github.com/CommitteeOfZero/nitrosharp). This game
runs on another one, called **Diesel**, for which we found no free, documented
rewrite. Its program signs itself `NitroPlus.Diesel.TokyoNecro`, after *Tokyo
Necro*, another Nitroplus game.

Diesel is a full game engine. It can do 3D scenes, physics and particles, none of
which this game uses. What matters is how it is cut in two.

**Inside**, there are about 1,460 scripts: the story, the menus, the saves, even
the code that decides how a button reacts to the mouse. They are written in
Squirrel, a small language made for games, which Valve also used in *Left 4 Dead 2*
and *Portal 2*. They are compiled, so they cannot be read as text.

**Outside**, there is the Windows program. It opens the files, draws, plays sound
and movies, and answers the scripts when they ask for something: load this picture,
fade it in half a second, start that voice.

The scripts do not know they are on Windows. They only know the functions they
call. So the plan was to keep the inside exactly as it is, and rebuild the
outside.

## Letting the game say what it needs

Squirrel is open source, so we took the original, in the same version. The main
change was an unusual one: the game was made for 32-bit computers, and its scripts count
on numbers of that size, while today's phones are 64-bit. Ours keeps the small
numbers on the big machine.

Then came the functions. The scripts and the program share about a thousand names.
Rather than write them all, we started the game with none. Each time a script
called a missing function, the engine wrote its name in a log and carried on. The
log became the to-do list: write that one, run again, see what is missing next.

On the first day of writing the engine, the title screen appeared and the first scene played. About 460
functions were enough for the whole game.

## Reading the program for the details

A function's name says what it does, not how it feels. For that, we had to read
the original program, with a decompiler.

**Movement.** When a picture slides in, it can start gently, bounce, or overshoot
and come back. Diesel has 61 such curves, and the scripts ask for them by number.
To be sure of ours, we ran the original's machine code, for those curves alone, in
a tiny emulator, and compared the results point by point.

**Light and colour.** The game's effects are small programs for the graphics card,
in a Windows format. We took them apart to read their formulas,
and rewrote the ones this game uses. Two of the blending modes turned out not to follow the usual
textbook formulas.

**Typing.** I had noticed that options like "sync text to voice" did not
work. The cause was our typing: every line appeared in a third of a second,
whatever its length. The original works in a subtler way. Each letter starts a
little after the one before it and fades in, so about five letters are always
appearing at once. Rebuilt that way, the text now ends with
the voice, or close to it.

**Music.** For a while, every looping track repeated the same second or two. The scripts
give the loop points as numbers, and we had taken them for sound samples. They
were milliseconds.

## Saving the whole machine

Most visual novels save a position in the story and a few variables. This one
freezes the entire inner machine: every object, every function in progress, every
timer, written to a file and later brought back to life.

We wanted saves made on Windows to work on the phone. That meant decoding the
format piece by piece, and matching each of about 4,000 saved functions with the
right one in the game's scripts. It works: copy the save folder, and the game
picks up at the same line, with the same picture and the music where it was. New
saves use a format of our own, which Windows cannot read.

## A game that plays itself

To check fifteen hours of story, we let the game play alone, in a hidden window,
picking its own choices. Nearly every scene file was started on its own, and more
than half of them were also reached by playing. Those runs found the functions still missing,
and a crash that struck at random when saving.

## Where it stands

It runs on Android and on a Mac, with the Steam edition. On my phone, I loaded one
of my Windows saves, played on and saved.

It has never been compared side by side with the Windows game on a screen, so the
look of some effects comes from formulas alone. The JAST USA edition has not been
tried.

The same approach could work for other games built on Diesel. How far it would go
depends on what they use that this one does not.

---

The code is in
[the repository](https://github.com/voyevoda-atelier/you-and-me-and-her), with
[what we learned about Diesel](https://github.com/voyevoda-atelier/you-and-me-and-her/blob/main/docs/original-engine.md)
and [how the engine was rebuilt](https://github.com/voyevoda-atelier/you-and-me-and-her/blob/main/docs/reconstruction.md).
[The project's page](/projects/you-and-me-and-her/) explains how to play with your
own copy, from [Steam](https://store.steampowered.com/app/1293820/). The game on
VNDB, where the descriptions may say too much:
[YOU and ME and HER](https://vndb.org/v7738).
