---
title: "WHITE ALBUM 2: the engine with another game's name in it"
date: 2026-12-15
authors: voyevoda
tags:
  - WHITE ALBUM 2
  - Leaf
excerpt: Leaf gave the visual novel its name, and wrote its own engines. One of them was rebuilt for Android by a fan this autumn; we taught it to read the English translation.
---

WHITE ALBUM 2 is about a band. In his last year of high school, Kitahara Haruki
plays guitar in a light music club that falls apart just before the school
festival. He rebuilds it with two schoolmates: Ogiso Setsuna, who sings, and
Touma Kazusa, who plays the piano. It becomes a story about three people who
cannot all get what they want.

## Two parts, two years, no English

Leaf released it in two halves. The *Introductory Chapter* came out on Windows
in 2010: one autumn, one winter, one ending. The *Closing Chapter*, in 2011,
picks the characters up three years later and branches. Readers on VNDB report
about 80 hours for the whole. It then went to PlayStation 3 and PS Vita, and
came back to Windows in 2018.

The Windows editions are for adults, and none of these is in English. English
readers play the Windows edition with a fan translation by **Todokanai TL**, whose
release covering the whole game dates from December 2021. That is the version I wanted on my phone, and it raised a
different problem from Fate.

## The studio that named the genre

Leaf was started in 1994 by friends who had met in high school and shared a
taste for computers and music. They began by writing music for other companies'
games. Their own first ones, a strip mahjong and some role-playing games, sold badly.

Then, in 1996, came [*Shizuku*](https://vndb.org/v235), a short, dark story told in
text over full-screen pictures. Chunsoft had its "sound novels"; Leaf called this a
"visual novel", and the name stayed, for the whole genre. *Kizuato* followed the same
year, and in 1997 [*To Heart*](https://vndb.org/v18), a gentle school romance, made Leaf one of the
big names of the field. The first [*WHITE ALBUM*](https://vndb.org/v236), in 1998, was about
cheating on someone you love, and not everyone who had liked *To Heart* forgave it.

With its parent company, AQUAPLUS, the group went on to do a bit of everything: a record
label, a car shop, restaurants, even a small handheld console. Music never left,
though. One of the founders, Naoya Shimokawa, produced WHITE ALBUM 2, from an
idea its writer, Fumiaki Maruto, had pitched to him.

Leaf: [official site](https://leaf.aquaplus.jp/), [VNDB](https://vndb.org/p21).
AQUAPLUS: [official site](https://aquaplus.jp/), [VNDB](https://vndb.org/p87).

## A trace left in the program

Fate runs on Kirikiri, an engine anyone could download and read. Leaf wrote its
own, and kept it to itself. WHITE ALBUM 2's is a single program, `WA2.exe`, with
no manual. But it left a trace of its past. Inside the program, the compiler
recorded where it was built: a folder called `WA2_cc`, and in it a file still named
`TtT.pdb`, for [*Tears to Tiara*](https://vndb.org/v238), a Leaf game from 2005. The names of that game's
movies are still in there too. The studio had carried the same code from one game
to the next.

There is an irony in that. *Tears to Tiara* is one of the few games whose source
code Leaf had to give out: it played its movies with a library from XviD, whose
licence, the GPL, demands it. In December 2005 the company
[explained how to get it](https://web.archive.org/web/2012/http://leaf.aquaplus.co.jp/product/xvid.html):
send 600 yen in postal orders, and receive a CD-R by mail.

## An engine rebuilt by one person

In October 2026, Chi Zhang published
[wa2port](https://github.com/codescv/wa2port): the engine of WHITE ALBUM 2,
rewritten for Android in Kotlin, after taking the original program and its files
apart. Our port stands on that work. This is what it found inside.

- **The story is a program.** Each scene is a small file of bytecode, called
  LSCR, next to a file that holds its text. The engine is a machine that runs
  the first and takes its lines from the second.
- **The machine is simple.** It pushes values on a stack and calls numbered
  functions: show this background, play this voice, wait. The whole game, 187
  scenes, uses 84 of them.
- **Almost everything sits in archives**, searched in a fixed order: one format,
  `KCAP`, for the scenes and the pictures, usually compressed; another, `LAC`, for
  music and voices.
- **Letters are pictures.** The font is one large image cut into cells, and a
  table says which cell holds which character.

wa2port ran the Japanese game and a Chinese fan translation. Given the English
one, it went on speaking Japanese.

## What the English patch had changed

The translators had to bend an engine made for Japanese. Each of their tricks
was something we had to find and reproduce.

**An archive with folders.** The English files are in `en.pak`, in the same
format as the others. Except that some of its entries are not files: they mark
the start of a folder, and what follows belongs to it. wa2port skipped
those entries, which mean nothing in the Japanese game, so the folders were lost. It now reads them, and looks in
`en.pak` before the game's own archives, as the patch does on Windows.

**Scenes cut elsewhere.** Some scenes were split differently for English. A
program and its text only make sense together, so the engine must never pair an
English text with a Japanese program.

**The comma problem.** In Leaf's text files, a comma marks the end of one piece of
text and the start of the next. Japanese uses another character for its commas, so nobody minded.
English is full of them. The translators wrote `~` instead, and the engine has to
turn each one back:

```text
Well~ I suppose so.     (in the file, a made-up line)
Well, I suppose so.     (on the screen)
```

**A font with its shadow.** The game's letters are 8-bit images, with the shadow
kept apart. The patch's are in 32 bits, shadow included. The engine had to learn
to draw both.

**Subtitles from outside.** When a radio plays or someone sings, the game has
sound but no text. On Windows, the patch slips a library of its own between the
game and the graphics card, and draws subtitles over the picture. Android has no
such door. So the app reads the subtitle file itself, listens for the same
sounds, and draws the lines.

**A voice that disappeared.** While working on those passages, we found a bug of
the new engine. A voice was held back until its line of text appeared. With no
text, the next voice took its place and the first was never heard. It is now
played at the following pause.

We also added the audio format used by the patch's subtitled movies, translated
the app's menus from Chinese, and turned off everything that went online.

## Where it stands

On my phone, the title screen, the opening movie and the first scene were
checked, in English. That is far less than for Fate: we have no record of the game being read to its end this way, and the subtitles have been tested on a computer
but not checked on a phone's screen.

---

The details are in
[the repository](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/changes.md),
and [the project's page](/projects/white-album-2/) explains how to use it with
your own copy of the game and the patch. wa2port's own documentation of the
engine, in Chinese, is worth a visit. The game on VNDB:
[WHITE ALBUM 2](https://vndb.org/v7771).
