---
title: How the translations are made
description: How Atelier Voyevoda translates lesser-known visual novels, what keeps the result accurate, and where the limits are.
---

Some visual novels will never be translated, because nobody will pay for it.
I translate a few of them with AI, for
[the reasons given here](/blog/behind-the-atelier/). I do not read Japanese, so the
method matters more than the tool.

## Errors and choices

An **error** is a line that says something the original does not: a wrong
subject, a missed negation, a character who suddenly speaks like another one.
The method exists to catch those.

A **choice** is a decision every translation has to make: keeping `-san` or not,
the order of names, how rough a rough voice should sound in English. There is no
neutral answer, so it is written down before the work starts and published with
the translation. You may disagree with it; you should never have to guess it.

## From the game and back

1. **Getting the text out.** Each engine stores its text in its own way, so each
   game needs its own tool. It writes one entry per line, with the speaker, the
   Japanese and an empty space for the English. Put back untouched, the text must
   give the original file, byte for byte.
2. **Deciding the voice.** A style sheet fixes the register, the names and how
   each main character speaks. I make the main decisions.
3. **Translating in batches.** The work goes by a day of the story or a few
   scenes at a time, with a map of where each choice leads, because the order of
   the file is often not the order on screen.
4. **Comparing with the Japanese.** A second pass, which has not seen the
   first one's reasoning, looks for mistakes and reports them. Before anything is
   published, every line has been compared with the original at least once.
5. **Checking what a machine can check.** No line missing, the engine's codes
   intact, nothing too long for the text box.
6. **Reading it in the game.** The English goes back in, and I play it. A line can
   be correct in a file and wrong in its scene.

## The limits

This is amateur translation. No person has compared the English with the
Japanese. The reviews remove many errors, not all of them, and each project says
what was reviewed and how.

I do not publish a translation of a work that has an official English edition, or
an announced one. If one appears, or if the publisher asks, the translation is
withdrawn.

## What is published

The English text, line by line, so that a correction is a one-line change; the
choices and the reasons behind them; a glossary; and the tools. The patch itself
is published when it contains only the translation; when it would need the
game's own data, you build it on your machine from your copy. In a game for
adults, the lines of the explicit scenes may be kept in a separate archive.

The Japanese script is never published, and will not be sent: it belongs to its
authors. But if you own the game, the same tools give you the Japanese next to
the English, to correct my translation, or to make your own.

Corrections are welcome on each project's repository: quote the line's
identifier, and say what the original means.
