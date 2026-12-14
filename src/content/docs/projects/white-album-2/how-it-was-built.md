---
title: How the port was built
description: The method, the order of the work and the decisions behind the English WHITE ALBUM 2 port for Android.
sidebar:
  order: 4
---

## The starting point

The aim was to read WHITE ALBUM 2 in English on my phone. The game has no
official English release. Its complete fan translation, by Todokanai TL,
patches the Windows edition, so the question was what could run those
patched files on Android.

Three bases were on the table: wa2port, which is open source and already
ran the Japanese PC files on Android; a ready-made APK of another Android
version of the game; and an engine written from scratch. I chose to fork
wa2port. My notes record the choice, not a detailed comparison; what is
certain is that wa2port's MIT licence is what makes changing it and
publishing the changes possible.

## The method

The rule was to read the player's patched files as they are. Nothing is
converted or extracted beforehand: the player copies the same folder the PC
game runs from, and the app finds the English text, images, font and
subtitles in it, in the order the patch's own executable uses. The
repository never needs to contain anything from the game or from the patch.

wa2port made one thing easier than in the Fate port. Its core is a plain
library with tests that run on a computer, so a change to the way archives
or scripts are read can be checked against the real game files without a
phone: a test added for this port opens the patch's archive and runs the
opening scenes in English. The phone is then needed only for what a test
cannot see: the picture, the sound, the touch screen.

As in the other project, each change is one commit and one chapter of
documentation: the symptom, the cause, the fix, the files, and a
**Checked** line that says where it was verified, or that it was not.

## The work, change by change

The changes were made on 12 and 13 November 2026. The first build was tried
on an emulator, then installed on the phone on 12 November. The list below
follows the commits, which were split by theme afterwards; my notes date
the English interface and the first English scene to 12 November and the
subtitles to 13 November.

1. **Video.** The patch's subtitled videos use an audio codec that
   wa2port's minimal FFmpeg build did not include. The decoder was added,
   and the build script, written for Linux, was made to run on macOS too.
2. **The English text.** The patch's archive, its directory markers, its
   re-split scenes, its stand-in for the comma and its 32-bit font image.
   This is the change that makes the game appear in English.
3. **The app itself.** wa2port's own screens were in Chinese and the app
   offered online features for learners of Japanese and a self-update. The
   interface was translated, and those features were switched off.
4. **Subtitles and missing voices.** The patch's separate subtitle file is
   read and drawn by the app, and a fault that silenced some voices in
   passages without text was fixed.

On the phone, the title screen, the opening movie and the first scene were
checked in English on 12 November.

When the changes were committed, on 29 November, the video libraries were
rebuilt in a neutral folder and compared with the ones that had run on the
phone, and the install script was rewritten to take the game folder as an
argument. On 14 December the repository was prepared for publication:
documentation in English, a neutral text preview, and the tests run again
with the patched game files.

## Decisions worth knowing

Each has an entry in the repository's
[decisions](https://github.com/voyevoda-atelier/white-album-2/blob/main/docs/port/decisions.md).

- **Network features off, code kept.** The aim was an English app that
  works offline. The learner tools, the self-update and the language switch
  are hidden behind three build-time switches, all off, and the app no
  longer asks for network access. The self-update would in any case have
  installed wa2port's own APK, which does not read the English patch.
- **Subtitles drawn by the app.** On PC the patch draws them with a library
  that cannot exist on Android, so the app reads the same file and draws
  the lines itself, as plain white text near the top of the picture. How
  close this looks to the PC rendering has not been compared.
- **Game files in the app's own folder.** About 8 GB, pushed over USB. That
  route needs no storage permission, but the files must then be made
  readable for the app, which is what the install tool does.
- **Same application id as wa2port.** Kept so far, because changing it
  would mean copying the game data again and moving the saves. The cost:
  the two apps cannot be installed side by side.
- **Video libraries kept in the repository.** As wa2port does, so that
  building the app needs no FFmpeg toolchain. They were rebuilt in a
  neutral folder because FFmpeg writes its build paths into the libraries.
- **The launcher icon.** Kept from wa2port. It is the icon of the game's
  own executable, the one piece of the game's artwork in the repository,
  and the README says so.
- **No APK.** Source only, as for every project here.

## Who did what

I chose what to port, provided the game and made these decisions; the
checks on a device were made on my phone. An AI assistant did much of the investigation and wrote
most of the changes, the tool and the documentation, under my direction.
More on the [About](/about/) page.
