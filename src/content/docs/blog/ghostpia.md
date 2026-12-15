---
title: "ghostpia: a story that began on phones finds its way back"
date: 2026-12-15
authors: voyevoda
tags:
  - ghostpia
  - Unity
excerpt: ghostpia was first read in browsers and on iPhones, then rebuilt in Unity for consoles and PC. To bring that version back to a phone, we wrote its engine again, including the part that runs time backwards.
---

In a town closed off by snow, the people call themselves ghosts. They are not really dead.
Daylight kills them, and then they come back. Sayako is the only one who feels she does
not belong there. She wants to go home, to a place she can barely remember.

ghostpia Season One looks like a picture book, in soft pastel colours, and then someone
gets hit in the face. It is tender, funny and violent, and it never asks you to choose
anything: five episodes, seven to ten hours according to its authors, for readers of 16 and
over. It came out on the Switch in March 2023, then on Windows and Mac that August, in Japanese and
English, with Chinese added later.

## Four friends and a train

The studio is called Chosuido. It was started in 2008 by two high-school classmates, Hitsuhito Mita
and Buchi. Suzume Yamamoto, a childhood friend of Mita's, and Ken Hachiya joined them. For ghostpia, Mita wrote
and Yamamoto drew, Buchi made the sound effects, and Hachiya kept everyone on schedule. They are still four, and they all had day jobs when ghostpia was being made.

They bet on phones before almost anyone. In 2008 a visual novel was something you read at a
computer, sitting down. They imagined theirs for a commute, standing on a crowded train
with one free hand: upright like a paperback, with pictures and music. They called these
"denshi novels", electronic novels, and the first came out on the iPhone in 2011.

ghostpia was going to be the big one. Its first episode came out in October 2014, free, on the iPhone and in the
browser. That winter they asked readers for help to keep it free, and [reached their goal in 44 hours](https://crowdfunding.ghostpia.xyz/).
One of the backers was a small publisher, room6, which later offered to bring the story to the
Switch. The first four episodes were reworked for that version, and a fifth was added.

I like where the idea came from. [In an interview](https://automaton-media.com/articles/interviewsjp/20181030-78656/)
(in Japanese), Mita names three games that made him think he could do this too: *Saya no
Uta*, *Atlach-Nacha* and *WHITE ALBUM*. Their studios, [Nitroplus](/blog/you-and-me-and-her/),
[AliceSoft](/blog/dohna-dohna/) and [Leaf](/blog/white-album-2/), each have a game on this
site.

Chosuido: [official site](https://chosuido.jp/), [VNDB](https://vndb.org/p12425).

## A visual novel engine inside Unity

Season One is made with **Unity**, the engine behind a good part of today's games. Unity can
build for Android, but only for those who have the project. We only have the Windows game.

Unity knows nothing about visual novels. On top of it sits another engine, the one that
matters, with a name of its own: **Novelarium**. It was
[written for this game](https://game.creators-guild.com/g4c/interview-indiegames-20230920/) by hako seikatsu,
the author of *Unreal Life*, and it is a pleasure to read. The story is kept in
plain text files, written with just 26 commands: show a picture, open a speech balloon,
move the camera, wait. Some seven thousand lines of dialogue are stored apart, in four languages.

What makes it special is time. In most visual novels, going back means opening a list of old
lines. In ghostpia you pull the stick, and the scene itself runs backwards: the characters, the
camera, the snow, with the picture shaking like an old video tape. Every one of those
commands knows how to undo itself. The tape effects come from another game maker, Ozumikan.

## Keeping the story, rewriting everything under it

We could have tried to rebuild the Unity project from the pieces. It would have been closer to the original from the start, but the app
would have contained the game's own code, and could never have been shared. So we wrote a new
engine in Rust. It contains nothing of the game, and reads everything from your copy.

**Opening the boxes.** Unity packs its data in "bundles", and what is inside only makes sense if
you know how each object is laid out. Those layouts are described in the game's own program
files, so the engine reads them there, on the phone, when it starts. The sounds had a surprise:
most of them are missing their first pages, the ones that tell a player how to decode them. Many sounds
share the same ones, so Unity leaves them out and keeps a set inside its own program. The engine finds
the right pages there.

**Putting the text in the right place.** A speech balloon looks wrong when a line breaks one word
too early. We rewrote the way Unity lays out text, and measured it against the Windows game: in
English, within about one pixel.

**The effects.** The glitches, the tape noise, the mirages are small programs for the graphics
card, and they are compiled for Windows only. We described what each one does, then wrote 21 of
them again. To check them, we built a simulator that runs the originals pixel by pixel, and compared
the two. Apart from the ones that draw random noise, the pictures are the same.

**Time, at last.** Since anything may be played backwards, the new engine never draws "what
changes". It works out the whole picture for any given moment, and draws that. Forwards,
backwards, fast or paused then come down to the same thing.

Saves made on Windows can be brought over: you pick up at the same place.

## On a phone

There was no stick to pull any more, so a finger does it: slide sideways, and time follows.
Held upright, the phone shows the picture at the top and the controls below, a little like the
first denshi novels.

## The reader who never gets tired

Seven to ten hours of story is a lot to check by eye. So we wrote a reader that never
stops: it went through the five episodes, with pictures and sound, about 7,000 lines and
35,000 frames, and found no missing image and no unknown command.

A second season is in the works at Chosuido, and I will be there.

---

The code is in [the repository](https://github.com/voyevoda-atelier/ghostpia), with
[how the original engine works](https://github.com/voyevoda-atelier/ghostpia/blob/main/docs/original-engine.md)
and [how it was rebuilt](https://github.com/voyevoda-atelier/ghostpia/blob/main/docs/reconstruction.md).
[The project's page](/projects/ghostpia/) says how to play with your own copy, from
[Steam](https://store.steampowered.com/app/2192620/). The game on VNDB:
[ghostpia](https://vndb.org/v32274).
