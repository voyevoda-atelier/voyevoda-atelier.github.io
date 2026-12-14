---
title: The translation
description: How the English translation of PRIME GIRL was made, how much of it was reviewed and how, its main choices, and what is published.
sidebar:
  order: 5
---

The method is the one described in
[How the translations are made](/blog/how-the-translations-are-made/);
this page says how it was applied to PRIME GIRL.

## In numbers

| | |
|---|---|
| Text units (one speaker's text in one page of the text window) | 11,610, in 44 batches |
| Japanese text | 248,513 characters |
| Choices | 643: 532 menus and 111 keyword choices inside dialogue, 1,437 keywords in all |
| Speakers | 35 |
| Strings shown by the executable | 89 inventoried, 48 of them visible, all translated |
| Images carrying Japanese text | about 40; 28 are remade in English by a tool |

Everything was translated, including 37 units the game never displays.

## How it was made

1. **Extraction.** A tool written for this engine turns the script into
   work files: one line per unit, with a stable identifier, the speaker,
   the Japanese with its control characters, and an empty field for the
   English. It is checked by a round trip: an untouched extract put back
   gives the original script byte for byte.
2. **Style sheet and glossary first.** Register, suffixes, names and the
   voice of each main character were fixed before the first batch; I made
   the main decisions (see below). Both grew during the work.
3. **Translation in batches** by an AI assistant, with the style sheet, the
   glossary and the flow of each batch. The script's order is not the order
   on screen: in the pilot batch, the translator's own notes paired
   replies with the wrong option.
4. **Independent review against the Japanese** by a second AI pass that did
   not see the translator's reasoning. It reports; corrections are a
   separate step.
5. **Automatic checks** after every batch and every correction:
   identifiers, keywords, characters the engine can draw, menus, page fill.
   On the finished translation: no error, no page overflow.
6. **Back into the game.** The text was put back, sample screens were read
   in the new engine (title, dialogue pages, keyword choices, menus, bonus
   scenarios, text images), and the whole script was measured in pixels
   with the chosen font: no line goes past the margin.

## How much was reviewed

- **During the translation:** the first nine batches in full; the others
  by samples (every menu and keyword line, every line the translator
  flagged, every adult scene, a quarter of the rest, and the thirteen
  endings and one late batch in full). In all, 6,172 units were compared with the Japanese at
  that stage, with about one meaning error per 500 units reviewed.
- **Complete review, before publication:** the 5,438 units not yet compared
  were compared one by one, in on-screen order. It found 1 meaning error,
  32 departures from the style sheet or the glossary, and 5 points to
  revisit. The units already compared were not read a second time.
- **Counter-check:** because that error rate was low compared with the
  earlier reviews, two batches (589 units) were compared again in full by a
  fresh reviewer: no meaning error, 6 departures from the style sheet, 4
  points to revisit. The conclusion: the complete review is reliable on
  meaning, less thorough on voice.
- **Corrections:** 65 units were changed after these reviews, then two
  more. The corrected lines were not reviewed again by a separate pass. One
  point stays open: a line whose sense depends on hearing its voice.

So every unit has been compared with the Japanese by an AI reviewer at
least once (the 67 corrected afterwards were not compared again), and none
by a person. The complete review covered only the units never compared
before; the others were compared once, during the translation. I do not
read Japanese: I reviewed the English by samples and in play.

## The main choices

Each is listed, with who made it, on the repository's
[translation choices](https://github.com/voyevoda-atelier/prime-girl/blob/main/docs/translation-choices.md)
page.

- **American English**, plain ASCII typography.
- **Japanese suffixes kept** (-san, -kun, -chan). Who calls whom by which
  name and suffix is part of the story: a friendship can start the moment
  two men stop speaking politely, and rendering the suffixes away would
  erase that.
- **Names without macrons**, as on the game's own images, given name
  first.
- **The same number of keywords** as the Japanese in every line, each one
  still making sense as the thing the player chooses to ask about.
- **Names heard, not read.** A few names are written in the game only in
  characters that allow several readings: the city, a street, a hot-spring
  town, an author. I settled them by ear, from the voices.

The English is shown by default in a proportional font, wrapped by the
engine. For players who prefer the fixed-width look of the original, a
second script is pre-wrapped at 40 characters per line.

## What is published

- **The translation as text, without the Japanese**: for each unit, its
  identifier, the speaker and the English, so that a correction is a
  one-line change anyone can propose. 10,130 units are in plain-text files;
  the 1,480 units of the adult scenes are in a compressed archive of the
  same folder, `translation/adult-scenes.zip`, which the build tool merges
  by default (without it, those units stay in Japanese).
- **The strings of the executable** and the **English labels of the text
  images**, also as text.
- **A bilingual glossary** of names and recurring terms. Its working
  remarks quote the script and stay private; the choices that need
  explaining are on the translation choices page.
- **The tools**: extraction, checks, putting the text back, remaking the
  images, and one command that builds the patch from your own copy of the
  game.

The patch itself is not distributed: it contains the game's commands, so
it is built on your machine. Built from the published text, it is identical
byte for byte to the one built from the private work files. The Japanese
script is not published and will not be sent; if you own the game, the
same tools give you the work files with the Japanese next to the English,
to compare, correct, or translate into another language.

## Limits

This is an amateur translation, not a professional localisation. The
reviews reduce errors; they do not remove them all. The text was read on
screen only in the new engine, never in the original. Seven gallery props
whose text could not be read with certainty, shop signs in backgrounds and
logos stay in Japanese.

There is no official English release. If one is announced, or if the
rights holders ask, the translation will be withdrawn.

Corrections are welcome as
[issues or pull requests](https://github.com/voyevoda-atelier/prime-girl/issues):
quote the unit's identifier and say what the original means.
