---
title: WHITE ALBUM 2 in English on a phone
date: 2026-12-14
authors: voyevoda
tags:
  - Android
  - WHITE ALBUM 2
excerpt: The second project of the atelier is public, a fork of wa2port that reads the English fan patch of WHITE ALBUM 2. What it is, and what the patch hides in the game's files.
---

The second project of the atelier is public:
[WHITE ALBUM 2](https://github.com/voyevoda-atelier/white-album-2), the PC visual novel by Leaf / AQUAPLUS, in English on
Android, from the files of a copy you own with the Todokanai fan
translation applied. This post says what it is and what had to be worked
out. The full record is in the repository.

## Why a fork

WHITE ALBUM 2 has no official English release. Its complete fan
translation, by Todokanai TL, patches the Windows edition: a very long,
text-heavy game, read in English at a desk.

Someone had already done the hard part.
[wa2port](https://github.com/codescv/wa2port), by Chi Zhang, is a
reimplementation of the game's engine for Android, open source, which reads
the original PC files. It targets the Japanese text and a Chinese fan
translation. So the plan was short: teach it the English patch.

## What the patch hides

The patch's files look like the game's own, and differ in small ways that
each stopped something.

- **An archive with folders in it.** The game's archives are flat lists of
  files. The patch's archive uses the same format, but some rows of its
  index are directory markers, and the files after a marker belong to that
  directory. wa2port skipped those rows.
- **Scenes cut differently.** The translators re-split some scenes, so the
  English programs and the English texts must be paired with each other and
  not with the Japanese ones.
- **A tilde for a comma.** In the engine's text format the comma separates
  tokens. The English text therefore writes `~` wherever a comma is meant,
  and the reader has to turn it back.
- **Subtitles from outside.** Roll calls, the radio and songs have sound
  but no text. On PC the patch draws their
  subtitles with a library placed next to the game, over the game's
  picture. On Android the app has to read that file and draw the lines
  itself, started by the same sounds.
- **A voice that went missing.** In those same passages, when one voice
  followed another with only a pause between them, the first was replaced
  before it was played. It is now played at the pause.
- **One more codec.** The patch's subtitled videos carry WMA Pro audio,
  which the engine's minimal video build did not decode.

The app's own screens were also translated from Chinese, and its online
features (tools for learners of Japanese, a self-update) were switched off:
this version never goes online.

## What it is, and what it is not

The same rules as the first project. The repository contains no game file,
nothing from the English patch and no APK, and does not say where to get
them. The one exception is the launcher icon, kept from wa2port, which is
the icon of the game's own executable. You build the app and copy your own patched game folder to the
phone.

It is also much less tested than the Fate port, and the documentation says
so. On my phone, the title screen, the opening movie and the first scene
were checked in English. A subtitled video, the subtitles on screen, the
galleries and a reading to the end are not recorded as checked. The tests that run on a
computer go further, through the opening scenes, but a test does not look
at a screen. If you try it, tell me what happens.

## How it was done

As before: I chose what to port, provided the game and made the decisions,
and the checks on a device were made on my phone; an AI assistant did much of the
investigation and wrote most of the changes, the tool and the
documentation, under my direction.

More on the [project's page](/projects/white-album-2/). Problems and
requests: open an [issue](https://github.com/voyevoda-atelier/white-album-2/issues).

The game on VNDB: [WHITE ALBUM 2](https://vndb.org/v7771).
