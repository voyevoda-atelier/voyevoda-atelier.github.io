---
title: What the port adds
description: The six engine changes, the tools and the documentation that this project adds on top of the Android build it forks, and what it leaves undone.
sidebar:
  order: 5
---

An Android build of xsystem4 for Dohna Dohna already existed. This is what
was missing for the English edition, and what the project adds.

## Six engine changes

Each one has a chapter in the repository's
[engine changes](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/engine-changes.md).

| Area | What changed |
|---|---|
| The story | Text is turned into numbers as the original engine does, full-width digits included. Without this, the first story event was replayed every day and the next phase never opened. |
| The configuration | A library looked for its files in the game folder; the original keeps them in the save folder. The configuration screen now opens. |
| Small texts | Characters of the game's bitmap fonts are placed in the same whole-pixel cells as in the original, boldness included. Captions and headers are no longer squeezed together. |
| The Back key | It acts as a right click, the game's own "back", instead of opening the configuration. |
| A string fault | A conversion of full-width digits did not end its result properly and left stray characters. |
| The app | Its own application id, to install next to a build of the base project. |

## Tools

In [`tools/port/`](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/tools/port/README.md), with no game file
and no key:

- readers for the game's archives and images;
- a disassembler for the game's bytecode, the tool that found the story
  bug, and a cross-reference tool;
- text extraction, and an offline check of the English text as the engine
  draws it, line by line;
- scripts to drive an emulator;
- a script that builds a launcher icon from the player's own copy.

## Documentation

In the repository's [`docs/port/`](https://github.com/voyevoda-atelier/dohna-dohna/blob/main/docs/port/README.md): a
step-by-step guide, the page of the game's files, the engine and what was
learned, the chapters of changes, the decisions, and the Android build.

## What is left undone

- **Nothing was measured on a real phone.** I have played the game on
  mine, but sound, load and temperature there were not recorded.
- The "Matching" phase and everything after day 4 of the story were not
  reached, and the opening movie was not watched to the end.
- Loading a game saved on Windows was not tried.
- About one pixel of difference remains in the position of some texts.
- Only the English download edition was tried.
- iOS and desktop builds have not been attempted, although the engine
  itself runs on desktop systems.

If you try any of these, an [issue](https://github.com/voyevoda-atelier/dohna-dohna/issues) saying what happened is
welcome.
