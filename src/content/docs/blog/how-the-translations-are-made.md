---
title: How the translations are made
date: 2026-12-14
authors: voyevoda
tags:
  - Translation
  - Method
excerpt: The atelier translates lesser-known visual novels with the help of AI. This is the method, what keeps it accurate, what is published, and how anyone can translate by hand or improve the result.
---

The second aim of the atelier is to make lesser-known visual novels readable
by people who do not read Japanese. These translations are made with the
help of AI, and that deserves an explanation: what the method is, what keeps
it accurate, and where its limits are. This post describes the method shared
by all projects. Each translated work will have its own page for the choices
specific to it.

## Accuracy first, and choices written down

Two things are easy to confuse: an error and a choice.

An **error** is a line that says something the original does not: a wrong
subject, a missed negation, a joke turned into a plain statement, a
character who suddenly speaks like another one. The method below exists to
catch those.

A **choice** is a decision every translation has to make: keeping `-san` or
not, the order of names, how a character who says *ore* sounds in English,
what to do with a pun that only works in Japanese. There is no neutral
answer, so the answer is written down before the work starts and published
with the translation. You may disagree with a choice; you should never have
to guess what it was.

## The method

1. **Extraction.** A tool written for the game's engine turns the scripts
   into work files: one line per unit of text, each with a stable
   identifier, the speaker, the original text with its control codes, and an
   empty field for the translation. The tool is checked by a round trip:
   putting an untouched extract back must give the original file, byte for
   byte.
2. **Style sheet and glossary, before the first line.** The style sheet
   fixes the register, honorifics, name order, and the voice of each main
   character: how formal they are, verbal tics, how they refer to themselves.
   The glossary fixes names and recurring terms. The main decisions in both
   are mine; the rest are defaults set during the work, marked as such and
   open to revision, and both grow as the work goes on.
3. **Translation in batches.** An AI assistant translates batch by batch
   (a batch is a day of the story or a few scenes), with the style sheet and
   the glossary. Batches can be translated in parallel, so a batch does not
   always see the translation of the one before it; the review and the
   harmonisation pass are there to catch what drifts. When the
   order of the file is not the order on screen (choices, branches, text
   shared by several routes), the translator also gets the flow of the
   scene. A pilot batch showed why: the translator's own notes paired
   replies with the wrong option.
4. **Independent review against the Japanese.** A second AI pass, which has
   not seen the reasoning of the first, reviews each batch against the
   original (in full for the first batches, then by samples: all menus and
   choices, every line the translator flagged, a share of the rest) and
   reports what it can verify: mistranslations, a character out
   of voice, a term that departs from the glossary. Before a
   translation is published, every line not yet compared with the original
   is reviewed in its turn, so that each line has been checked against the
   Japanese at least once. A line corrected after its review is not always
   reviewed again; each project says so. The reviewer does
   not correct anything itself; the corrections are a separate step, so that every
   change can be traced to a reported problem.
5. **Automatic checks.** A checker verifies what a machine can verify
   exactly: no line left untranslated, identifiers unchanged, control codes
   identical to the original's, text that fits the space the engine gives
   it, no Japanese character left behind. Engines break on these, not on
   style.
6. **Harmonisation.** Once everything is translated, one pass over the whole
   game aligns names, tics and recurring terms that drifted from one batch
   to the next.
7. **Back into the game.** The translation is put back with the same tool
   and read on screen. I review samples and read the result in play. A line that is
   correct in a file can still be wrong in its scene.

## The limits

This is an amateur translation, not a professional localisation. The text
is translated by an AI assistant and checked against the Japanese by a
second AI pass. My own review is of the English, by samples and in play; I
do not read Japanese, so I do not check lines against the original myself.
The review reduces errors; it does not remove them all. Each project says
how much of it was reviewed, and how.

No translation is published for a work that has an official English
edition, or an announced one, and a patch is withdrawn if one is released or
if the publisher asks.

## What is published, and how to do it your own way

For each translated work:

- **the patch**, which contains the translated text only and applies to your
  own copy of the game; when a patch file could not be made without the
  game's own data (its commands, its images), what is published instead is
  the tool that builds it on your machine from your own copy;
- **the translation itself**, line by line with its identifiers, so that a
  correction is a one-line change anyone can propose (in an adult game, the
  lines of the explicit scenes may be kept in an archive in the same folder
  rather than in the plain-text files);
- **the translation choices**. Where a choice is hard to judge without the
  original, the page quotes a short Japanese passage
  next to its translation and explains the decision;
- **a bilingual glossary**: each name and recurring term in Japanese and
  its translation; the choices that need a remark are explained on the
  choices page;
- **the format of the work files**, documented, so that the extraction is
  easy to reproduce or to rewrite;
- **the tools**: extraction, checks, and putting the text back.

The original Japanese text is not published as a whole, and is not sent on
request: it is the game's script, and it belongs to its authors. Short
quotations, commented, are the exception. The tools make up for the rest. If you own the game,
one command gives you the same untranslated work files I started from. From
there you can translate by hand, in English or in another language, compare
any line of mine with the original, or keep my translation and refine it.

Corrections are welcome as issues or pull requests on the project's
repository. Quote the line's identifier, and say what the original means:
that is the argument that settles it.
