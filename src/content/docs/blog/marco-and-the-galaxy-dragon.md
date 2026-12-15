---
title: "Marco & The Galaxy Dragon: a visual novel that wants to be a cartoon"
date: 2026-12-15
authors: voyevoda
tags:
  - Marco & The Galaxy Dragon
  - Kirikiri
excerpt: It runs on the same family of engines as Fate/stay night, sixteen years later. That should have made it easy. Then the characters were missing, and so was three quarters of the picture.
---

Marco hunts for treasure across space with her friend Arco, who happens to be the
dragon that rules the galaxy. She has no parents and not many memories. One day
someone gives her a lead on her mother, and it points to a small planet called
Earth.

Marco & The Galaxy Dragon came out in February 2020, made by TOKYOTOON, written and
directed by Hato. It takes about seven hours, with a single ending and no route to
choose. What sets it apart is that it does not like to sit still: where most visual
novels show a portrait and a line of text, this one will suddenly break into an animated cutscene,
full screen, with voices and music.

It was sold from the start in Japanese, English and Chinese, on Windows, and later
on the Switch. Never on phones.

## The berserkers of the visual novel

TOKYOTOON is young: the company was founded in March 2018, and works on comics, games and
anime. Marco is its first visual novel of its own, but not its team's. Hato had already
made [*Nora to Oujo to Noraneko Heart*](https://vndb.org/v18148) under another name,
HARUKAZE, with a sequel and an anime to follow.

Just before the release, Hato and the head of the studio, Hiroyuki Kimura, explained
what they were after in [an interview](https://nlab.itmedia.co.jp/cont/articles/3301352/) (in
Japanese). Players were leaving for mobile games, which were said to be fun within five
seconds. So they shut themselves away for two years to make a visual novel that would be
too. Kimura calls the team the berserkers of the genre. They cut the text and let pictures
carry the story, more than a thousand of them, with about seventy pieces of music, and
cartoons for whatever would have been dull to explain. Along the way, the romance went too.
Hato's favourite cartoon is *The Simpsons*.

Kimura also promised a phone version. Almost seven years later, we have not seen one.

Even the address of [the game's site](https://uyragnigotocr.am/) is a joke: read it
backwards, and you get its Japanese title, *Marco to Ginga Ryu*.

TOKYOTOON: [official site](https://tokyotoon.jp/), [VNDB](https://vndb.org/p9684).

## The same engine, sixteen years later

The game runs on **Kirikiri Z**, the modern branch of the engine under
[Fate/stay night](/blog/fate-stay-night/). The principle has not changed since 1998:
the engine is a program, the game is data, and the two only meet through scripts.

What has changed is everything built on top. Much of it comes from one place:
**wamsoft**, a small Japanese company credited on this game for its engine
programming. Its scripts, called KAGEX, handle what a modern visual novel
expects: characters that slide and change expression, cameras, transitions,
several languages at once. Its plugins do the heavy lifting. Marco ships with 27
Windows plugins, several of them from wamsoft.

Almost everything has also been compiled. In Fate, a scene is text you could almost read.
Here the scripts are bytecode and the scenes are binary files, each line stored in
five languages, French included.

krkr2, the open-source engine we had already worked on for Fate, knew a good part of
this. On the first try, without changing anything, it opened the archives and ran more than a hundred of the game's scripts. Then it stopped on a Windows dialog box.

## Settings hidden in the program

Nobody was supposed to see that dialog box. It belongs to a debug console, meant for
the developers.

A Kirikiri Z program carries its own settings inside the `.exe`, in a small block of
text. One of them says: no debug console. On a phone there is no `.exe`, so the
scripts found no settings at all, and started building the console. The Android app
now gives them the answers the Windows program would have given.

## The missing characters

Next came the characters: there were none.

They are not single pictures. Each one is a stack of layers, a body, a face, a pair of
eyes, put together on the fly. A small file says which layer goes where: a `.pbd`.
The game has 102 of them, read by one of wamsoft's plugins. We found no documentation
of that format, and no free program able to open it.

So we took the plugin apart. Under the header, the file is encrypted, then
compressed, then written in a way of its own, with a check byte in front of each value. The surprise is that there is no secret. Everything needed to open the
file is in the file itself: the lock comes with its key, and only keeps out casual
visitors.

Those check bytes helped us in the end. If we had lost our place anywhere in a file,
they would not have matched. All 102 files came out right, and Marco
appeared on screen.

## A quarter of a cartoon

Then the opening cutscene showed only its top-left quarter, in the top-left quarter
of the screen.

We looked in the wrong place first. Every part of the engine reported the right size,
so we suspected the drawing. The fault was earlier, in the video player, which the
engine inherits from the media centre Kodi. Faced with a large video, it tries to lighten the load by asking for a picture half as wide and half as high. The decoder,
FFmpeg, answers "yes, half size", then finds out that it cannot do that for this
format, and delivers the full picture anyway. The player trusts the answer, and copies
a quarter.

The fix is to stop asking. Full-size video takes about half of one processor core
on our test emulator.

## The test that vanished

The title screen crashed, 13.6 seconds after its video had loaded.

That video is the background, and it loops. Near the end, the player asks to jump
to a point further than the file goes. FFmpeg looks for that point in the file's
index, and does not find it. It should then carry on without the index: there is a
test for exactly that. Instead it used the missing entry anyway, and read memory that
was not its own.

The test was in the source code, but not in the app. Two variables were
marked "left empty on purpose", a common trick to silence a warning. The compiler took
that literally, concluded that "not found" could never happen, and removed the
test for it. Giving both variables a value
brings the test back. Later versions of FFmpeg do the same.

We still do not know why the player wanted to jump that far.

## Small things you would notice

Several gaps were smaller, and easy to see. Choices were drawn in the corner of their
buttons. Subtitles in the cutscenes were small and stuck to the left. The first
automatic save failed because of a file that did not exist yet. And on a system set
to French, the game started in English: it expects the answer "French", and our first
version of that function said "fr-fr".

Almost all of this went into the engine, not into the game. Other games made with the
same tools may benefit.

## What is still missing

Two minigames. They are not part of the engine at all: each is a separate Windows
program, made with Unity, that the game launches and waits for. For now they are
skipped, and the story does not use their result. They are planned for a later version.
Steam achievements and cloud saves are not available either.

I have started the game on my phone, and nothing looked or sounded wrong. But nobody
has played this port from beginning to end yet, on any device.

---

The code is in
[the repository](https://github.com/voyevoda-atelier/marco-and-the-galaxy-dragon), with
[the longer story of the engine](https://github.com/voyevoda-atelier/marco-and-the-galaxy-dragon/blob/main/docs/port/engine.md)
and [every change explained](https://github.com/voyevoda-atelier/marco-and-the-galaxy-dragon/blob/main/docs/port/engine-changes.md).
[The project's page](/projects/marco-and-the-galaxy-dragon/) says how to play with your
own copy, from [Steam](https://store.steampowered.com/app/1202540/). The game on VNDB:
[Marco & The Galaxy Dragon](https://vndb.org/v26902).
