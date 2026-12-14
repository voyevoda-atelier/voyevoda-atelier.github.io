---
title: "PRIME GIRL in English: what was reviewed, and how"
date: 2026-12-14
authors: voyevoda
tags:
  - Translation
  - PRIME GIRL
excerpt: The atelier's first translation, 11,610 units of a 2001 game never released outside Japan. How it was made with AI, how much of it was checked against the Japanese, and what a low error rate made us do.
---

PRIME GIRL is the atelier's first translated game. It came out in Japan in
2001, never left the country and was never translated, as far as we know.
The [port](/blog/prime-girl-rebuilding-an-engine/) makes it playable on a
phone; the translation makes it readable for people who do not read
Japanese. This post applies the method described in
[How the translations are made](/blog/how-the-translations-are-made/) to
one real game, numbers included.

PRIME GIRL is a game for adults (18+), and the translation covers the
whole game, including its sex scenes; the
[project's page](/projects/prime-girl/) carries the content warning.

## The size of it

The script holds 11,610 units of text (one speaker's text in one page of
the text window), about 250,000 Japanese characters. Add 643 choices,
1,437 clickable keywords, the strings the program itself shows, and the
pictures that carry text: a calendar, map labels, title cards, phone
screens.

The text was extracted by a tool written for this engine, translated by an
AI assistant batch by batch, reviewed against the Japanese by a second AI
pass, checked by machine, and put back into the game. I do not read
Japanese. My part was the decisions, reviewing the English by samples, and
playing the result.

## The decisions that came first

Before the first batch, the style sheet fixed what has no neutral answer.
I chose to keep the Japanese suffixes (in this game, who calls whom by
which name is part of the story); names without macrons, as on the game's
own images; and American English. Later, a few names
turned out to be written only in characters that allow several readings,
among them the city where the game takes place; I settled them by ear,
from the voices.

The game's keywords added a constraint of their own: the English must keep
exactly as many clickable words as the Japanese line, each still making
sense as the thing the player chooses to ask about.

## What a pilot batch taught

The script's order is not the order on screen. A choice sends the player
to different places in the file, and the branches meet again later. In
the pilot batch, the translator's own notes paired replies with the wrong
option, and a line shared by three answers only fitted two of them. From
then on each batch came with its
"flow": where each option leads and where the branches meet again.

## How much was checked

During the translation, the first nine batches were reviewed in full and
the rest by samples: every menu, every keyword line, every adult scene,
every line the translator flagged, a quarter of the rest, and all thirteen
endings. That made 6,172 units compared with the Japanese, with about one
meaning error per 500.

Before publication, a complete review compared the 5,438 units that no
reviewer had seen yet. The method post says the whole text is reviewed
once more before publication; here, that final pass covered the units not
yet compared, and the others were not read a second time. So every unit
has been compared with the Japanese once, by an AI reviewer.

That complete review found one meaning error in 5,438 units. Compared with
the earlier rate, that was too good to take on trust. Two batches, 589
units, were reviewed again from scratch by a fresh reviewer: no meaning
error, but six departures from the style sheet and four points to revisit
that the complete review had missed. The conclusion: reliable on meaning,
less thorough on the voice of the characters. In all, 65 units were
corrected, and two more later; the corrected lines were not reviewed
again. One line stays open: its sense depends on hearing its voice.

## What is published

The translation is published as text, without the Japanese: for each
unit, its identifier, the speaker and the English, so that a correction is
a one-line change. The English of the adult scenes, 1,480 of the 11,610
units, sits in a compressed archive in the same folder, so that it is
neither displayed on the repository's pages nor indexed; the build tool
merges it by default, and without it those units stay in Japanese. With
it come a bilingual glossary, the strings of the program, the labels of
the remade images, the list of choices, and the tools.

The patch is built on your machine from your own copy of the game, and
built from the published text it is identical byte for byte to the one
built from our work files. If you own the game, the same tools give you the
Japanese next to the English, to compare, correct, or start a translation
into another language.

## The limits

This is an amateur translation. No person has checked the English against
the Japanese; the reviews reduce errors, they do not remove them all. It
was read on screen only in the new engine. If an official English release
is ever announced, or if the rights holders ask, it will be withdrawn.

Corrections are welcome on the
[repository](https://github.com/voyevoda-atelier/prime-girl/issues): quote
the unit's identifier and say what the original means. More on the
[translation page](/projects/prime-girl/the-translation/).

The game on VNDB: [PRIME GIRL](https://vndb.org/v16597).
