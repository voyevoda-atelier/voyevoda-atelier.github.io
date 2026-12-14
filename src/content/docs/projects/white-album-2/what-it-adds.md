---
title: What the port adds
description: The changes, the tool and the documentation that this project adds on top of wa2port, and what it leaves undone.
sidebar:
  order: 5
---

wa2port already ran WHITE ALBUM 2 on Android, in Japanese and with a Chinese
fan translation. This is what was missing to read it in English, and what
the project adds.

## Five changes

They are described in the repository's
[changes](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/changes.md).

| Area | What changed |
|---|---|
| The English text | The patch's archive is read, directory markers included, and searched before the stock archives; the scenes the patch re-split are paired with their own texts; `~` is read as a comma; the 32-bit font image with its built-in shadow is drawn. |
| Video | The WMA Pro audio decoder is added to the FFmpeg build, for the patch's subtitled videos; the build script also runs on macOS. |
| Subtitles | The patch's subtitles for passages without text are read and drawn at the top of the picture, started and stopped by the same events as on PC. |
| Voices | A voice that no line of text picked up was dropped when another followed it; it is now played. |
| The app | Interface in English; the features for learners of Japanese, the self-update and the Chinese/Japanese switch are switched off, their code kept; no network permission; a neutral sentence in the text preview. |

## A tool

One script, [`tools/install-on-device.sh`](https://github.com/voyevoda-atelier/white-album-2/blob/main/tools/install-on-device.sh):
it installs the app, starts it once so that the app creates its own folder,
copies the game files that are missing, makes them readable for the app and
compares their sizes with the originals. It contains no game data and
changes nothing in the game folder.

## Tests

Two test files added to wa2port's own: one for the English patch (the
archive, the pairing of programs and texts, the opening scenes run in
English), one for the subtitle format and its triggers. Both pass over the
real files when a patched game folder is given; without one, the first is
skipped and the second runs on a made-up sample.

Six of wa2port's tests read the Chinese translation's files and fail
without them. The port does not need those files.

## Documentation

In the repository's [`docs/port/`](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/README.md): a
step-by-step guide, the page of the game's files, the chapters of changes,
the decisions, and the Android build. wa2port's own documentation of the
engine and its formats is kept next to it.

## What is left undone

- **Most of the game has not been checked on a device.** A subtitled
  video, the subtitles on screen, the galleries, scene replay and reading
  to the end are not recorded as verified.
- The video libraries in the repository and the published version of the
  install script have not been run on a device.
- The *Extended Edition* has not been tried, and whether the tested version
  of the patch translates the content it adds was not checked.
- The in-app import screen of wa2port has not been tried with the patched
  files.
- Whether saves can be exchanged with the PC game has not been looked at.
- iOS has not been attempted.

If you try any of these, an [issue](https://github.com/voyevoda-atelier/white-album-2/issues) saying what happened is
welcome.
