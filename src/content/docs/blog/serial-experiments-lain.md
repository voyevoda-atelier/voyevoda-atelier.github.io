---
title: "Serial Experiments Lain: a faster game, but not a faster Lain"
date: 2026-12-15
authors: voyevoda
tags:
  - Serial Experiments Lain
  - PlayStation
excerpt: Other fans turned this 1998 PlayStation game back into source code, then into an Android app. We only wrote a small mod to shorten the waiting. The hard part was leaving Lain alone.
---

Everyone knows the anime. Fewer people know that Serial Experiments Lain is also a PlayStation
game, released only in Japan in November 1998, and that its script was written first.

It is barely a game. Its makers called it "Psycho-Stretch-Ware". You move through a kind of
network, floor after floor of small glowing nodes, and open them in almost any order, though
some stay locked until you have seen enough of the others:
pages of Lain's diary, recordings of her sessions with a therapist, notes, short films. From
those pieces you put together the story of a girl who is not well, and of the woman trying to
help her. It is not the story of the series. It is very dark, and it deals with mental illness
and suicide.

A review of the import, in 2003, complained about the clumsy interface and the slow loading. It had a
point, and that is where we come in.

## One idea, three media

Lain was never meant to be only an anime. Its producer, Yasuyuki Ueda, planned it across a
magazine, a television series and a game, made at the same time by the same small circle. Chiaki J. Konaka wrote
the series and the game's animated scenes, Ueda himself wrote its voice recordings, and Yoshitoshi ABe drew. Ueda had found ABe through sketches posted on a personal web page. Each version
tells something different, and you were supposed to find the girl somewhere between
them.

The publisher was Pioneer LDC, the video branch of the electronics maker. It has changed hands and names since, and is now
NBCUniversal Entertainment Japan. The game never came back, and it was never
officially translated. In 2024, fans guessed that a sealed copy could
sell for 3,400 dollars or more.

Its fans did the rest. They began translating the script into English in 2008, and finished in
2014. In 2021 came [lainTSX](https://github.com/ad044/lainTSX), a version that runs in a web browser.

The series still has its [official page](https://www.nbcuni.co.jp/rondorobe/anime/lain/) at
NBCUniversal Entertainment Japan.

## From a disc back to source code

A PlayStation game is normally played on a phone through an emulator, a program that
pretends to be the console. This one took another road.

In September 2026, a developer known as Y0oshi published
[a decompilation of the game](https://github.com/Y0oshi/lain-psx-decompiled). The idea sounds
mad: start from the program on the disc, and rewrite, in C, the source code it could have come from. The
test is merciless. Compile that code with the original tools, and the result must be the
original program, byte for byte. All 321 functions pass.

Once you have the source code, you no longer need a console. The same code can run on a computer, with a new layer
underneath that answers in place of the PlayStation. A month later, VandalsEmpire brought it to Android
as [re:Lain](https://github.com/VandalsEmpire/lain-psx-decompiled-android), with touch
controls, subtitles made by the community, and a door for mods. You bring your own
discs.

All of that is their work. Ours is a small mod, a few hundred lines that slip in through that door.

## Why it is slow

re:Lain is faithful, and that includes the waiting.

The program reads your disc image at the speed of the original drive, because it was written to
do so. And the map of nodes moves at about twelve frames a second. That is not
the phone struggling. The console was slow there, busy unpacking each drawing of Lain, and re:Lain
waits on purpose between frames to keep the original pace.

re:Lain already had what it takes to go faster, but out of reach on a phone: one of its speed settings only
works while you hold the Tab key.

So we wrote a mod. It asks for instant loading, which the
program could do but never did. It replaces the function that ends each frame of the map with
our own, which waits less: 30 frames a second instead of twelve. It puts the fast
mode on the SELECT button. And it fades out the touch controls when you have not used
them for two seconds, because they covered the picture.

## The girl who ran too fast

It worked at once, and it was wrong. The map was smooth, and Lain was hurrying.

Her animation moves forward by one drawing each time the map is drawn. That was fine in 1998, when the map
never changed speed. Draw the map more than twice as often, and she walks more than twice as fast. A
restless Lain is not the same character.

So the mod holds her back: it counts the time the console would have taken, and only then
lets her take the next step. The map runs at its new speed, she keeps hers.

It took three tries. The first changed nothing: the function we had chosen cannot be changed
from a mod. Ours had even written so in its own log, which nobody had read. The second froze the game before
it started. Early on, the game plays one of her animations before starting its own clock, so we
were waiting for a clock that was not ticking. The third only holds her back on the map, and never for long.

## How I play now

The map at 30 frames a second, always, and Lain at her own pace. The mod is made for
version 0.2.0 of re:Lain, and everything in it can be changed from the game's menu.

---

The code of the mod is in
[the repository](https://github.com/voyevoda-atelier/quick-lain).
[The project's page](/projects/serial-experiments-lain/) says what it does and where it stands. You need
[re:Lain](https://github.com/VandalsEmpire/lain-psx-decompiled-android) and your own
discs of the game.
