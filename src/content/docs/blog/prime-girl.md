---
title: "PRIME GIRL: rebuilding an engine nobody had written about"
date: 2026-12-15
authors: voyevoda
tags:
  - PRIME GIRL
  - Falstaff
  - Translation
excerpt: A 2001 game on an engine no tool could read. We took the program apart, wrote a new engine in Rust without ever running the original, and translated the game into English.
---

PRIME GIRL came out in Japan on 26 October 2001, on a CD, from a small studio
called Falstaff. It was never reissued and, as far as we know, never translated.
VNDB lists that one release, and two votes for its length: about nine hours.

## Four weeks of winter

It begins on Christmas Eve 2000. Takuya Minagawa, a 23-year-old programmer, is
called by his best friend to a small cocktail bar named "maya", run by a woman
everyone calls Maya-san. The people he meets there are the cast, all adults,
some working and some still studying, and the story follows them until
20 January.

You play it on a calendar and a town map: in your free time you choose where to
go, and whoever is there decides what happens next. There is no narrator, only
voices and Takuya's thoughts. And the game has one lovely idea: some words in a
line of dialogue are coloured, and you answer by clicking the word you want to
pick up on. It has thirteen endings.

It is a game for adults, with sex scenes, which the translation covers.

## Two games, then silence

Falstaff, or teamFALSTAFF as it signed itself, gives 2000 as its first year. VNDB lists
only two games by it. PRIME GIRL was the first. The second,
[*PIANOSTRAIN*](https://vndb.org/v17956), came out almost exactly a year later and could
hardly be further from a cocktail bar: a young Japanese backpacker, somewhere in Europe,
spends 29 days in a haunted mansion. The same person wrote both, and the same artist drew
the characters. Each was sold by a different publisher, [TRIFACT](https://vndb.org/p4933)
and then Frontwing.

They believed in their first game. It had a soundtrack CD, an audio drama and a novel
that carries on one of its stories, all by the end of February 2002. They were proud of
the coloured words too: their site gives the idea a name, the "Uh-Huh system". In January
2003 the team was still putting ringtones and wallpapers online, for the mobile
phones of the day. After that, we found no other game.

Their site is gone, but the Wayback Machine kept a good part of it, and it is a
lovely little piece of the Japanese web of 2003.

Falstaff: [archived site](https://web.archive.org/web/20030110120118/http://www.falstaff.jp/top.htm) (in
Japanese), [VNDB](https://vndb.org/p5451).

## An engine called "driver"

For Fate there was Kirikiri, known and documented. For WHITE ALBUM 2 and Dohna
Dohna, other fans had already rebuilt the engine. Here there was nothing. The
program calls itself a "driver" in its error messages, and the usual tools do not
recognise its files. PIANOSTRAIN, by the same programmer and with the same clickable
words, may well run on it too, but we have not seen its files.

So we started from the files themselves:

- **three archives**, for images, sounds and voices. No names inside, just a list
  of positions: the script asks for "image 212";
- **the music** in MIDI, and two ordinary movies;
- **one script file**, a megabyte of noise.

The noise was the first surprise. Invert every byte, and Japanese text appears,
in clear. That is all the protection there is.

## A language with no dictionary

The text was readable, but mixed with something else. The script is a single
stream in which a `#` announces a command, and anything else is dialogue. With
made-up words, it looks like this:

```text
#[show background 14]
#[play voice 2051]
Did you come with <her>, or for <the bar>?
#[two keywords: go to label 310, or label 311]
```

In the file, the commands are raw bytes, and nothing says how long each one is.
Misjudge one by a single byte and everything after it turns to nonsense.

The answer was in the game's program. We ran it through a decompiler, a tool that
turns machine code back into something like C, and read it function by function:
the loop that reads the script, the table of its 33 commands, then each command.
Where the decompiler got lost, we read the processor's instructions directly.

Reading a program like this, you meet the people who wrote it. Keywords are
cyan, but they may have been meant to be yellow: written the other way round,
the same numbers give yellow, and the code cannot tell us which was wanted. The places on the town map are listed not in the
data but inside the program. A saved game marks its place by counting bytes from
the start of the script, so changing the length of one sentence breaks every save
made further on in the story. And nothing
suggests that Latin letters were expected: an English line would appear all at once, run off the
screen, and its keywords could not be clicked.

## Being right without the original

We never ran the original game, not once. It needs Windows components from the
DirectX 8 era, and everything here comes from reading. So how do you know you
have read it correctly?

**The script is its own proof.** It contains 7,531 labels, the places that
choices jump to. If one command were measured wrong, labels after it would land
in the middle of something. All of them fall exactly where a command or a line
begins, and no byte is left unexplained. To test the test, we falsified the
length of each command on purpose: 112 attempts, 112 caught.

**A second reading.** The program was read again from scratch, without the notes
of the first time, and a second decoder written from that. Both cut the script in
the same places.

**The engine plays alone.** With no screen and no sound, it plays at high speed
and always takes the choice it has taken least. It reaches the thirteen endings.

**Two engines side by side.** One plays and saves at random; the other loads each
save and makes the same choices. They must never differ. They did: after
loading, some characters who had left came back. Our earlier tests had missed it.

## The new engine

It is written in Rust, about 11,800 lines, on top of SDL 3, and runs on macOS and
Android. It reads the original files as they are, and the whole
game is there: script, map, menus, gallery, music. Only the saves are its own: it
cannot load those of the original program.

Some things had to be added for a phone: a tap is a click, two fingers skip, a
long press hides the text. Others for English, since the original could not
handle it: lines wrap, letters appear one at a time, and keywords can be
clicked.

The bug that lasted longest was one I saw while playing. A keyword is supposed to
turn red under the finger; only the top of it did. The engine asks the phone for a
Japanese font, and Android's sits lower on the line than the Windows one the game
was designed for. The word was drawn seven pixels below the area being coloured.
The engine now places text as the original font would, whatever the phone
provides. That last fix was checked on a computer with a font like Android's,
not on the phone.

## Putting it into English

The script holds 11,610 pieces of dialogue, around 250,000 Japanese characters.
They were translated in batches, then every one of them was compared with the
Japanese. I do not read Japanese: I made the choices of
style, read samples of the English, and played the result.

Knowing the engine changed the translation. The order of the script is not the
order of the story, since choices jump around the file. In the first batch,
the working notes matched answers with the wrong options, so every batch
after it came with a map of where each choice leads. Each English line also had to keep exactly
as many keywords as the Japanese one, each still making sense as a thing to ask
about.

We kept the Japanese suffixes, because here the way people address each other is
part of the story. And a few names, like the city's, are written in characters
that can be read several ways. I settled those by ear, from the voices.

It is an amateur translation, and no person has checked it against the Japanese.
[How it was reviewed](/projects/prime-girl/the-translation/), with the numbers,
has its own page.

---

The engine, the tools and the English text are in
[the repository](https://github.com/voyevoda-atelier/prime-girl), without any
file of the game. [How the engine was rebuilt](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/reconstruction.md)
tells the technical side in full, and [the project's page](/projects/prime-girl/)
explains how to play with your own copy. The game on VNDB:
[PRIME GIRL](https://vndb.org/v16597).
