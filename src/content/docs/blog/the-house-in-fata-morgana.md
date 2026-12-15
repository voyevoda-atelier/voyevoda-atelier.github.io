---
title: "The House in Fata Morgana: the tap that did two things"
date: 2026-12-15
authors: voyevoda
tags:
  - The House in Fata Morgana
  - Kirikiri
excerpt: It runs on the same engine as Fate/stay night, and much of it worked on the first day. What was left is a lesson in how much a game made for a mouse expects from a finger.
---

You wake up in an old mansion, with no memory and no idea of who you are, or even whether
you are alive. A maid is there. She calls you Master, and offers to show you the
tragedies that took place in the house, one century after another, in case you find a trace of yourself in them.

That is all you should know before starting. The House in Fata Morgana came out for Windows on 31 December
2012. Readers on VNDB report about 35 hours. It deals with violence, abuse and cruelty, and it does not
look like other visual novels: the characters are painted with heavy shadows, and more than
half of its 65 pieces of music are sung, as if someone were on stage behind the text.

It has been translated a lot. The Steam version, published by MangaGamer, comes in eight languages, and one of
them is French.

## A personal project that travelled

The studio was called Novectacle, and it was hardly a studio: a small group of independent creators around
one writer, Keika Hanada. Their first game dates from 2011. For Fata Morgana, Hanada
spent more than a year on the plot alone, and Moyataro drew it. They were not aiming at men or at women, they said, only at people who
like stories.

Getting it out of Japan took more than three years. In 2013 a Japanese store, Playism, wanted an
English version, but nobody could pay for it in advance. Novectacle offered all the money from
the Japanese sales on that store. It was not enough. MangaGamer took over in 2014, and the English
version came out in 2016. Consoles followed, a manga and a prequel too, and a
live-action adaptation was announced in 2025.

The group is now called [NOVECT](https://novect.net/), and is working on a detective game,
[*KILLUMINATE*](https://vndb.org/v35900).

NOVECT: [official site](https://novect.net/), [VNDB](https://vndb.org/p3354).

## An old friend

Under the mansion is **Kirikiri 2**, with its story system KAG: the same family as
[Fate/stay night](/blog/fate-stay-night/), whose article tells where it comes from. The game
was made by a handful of people, and it shows in the best way. Nothing is locked: the archives are
ordinary ones, the scripts are readable text, and each language is one more file next to the others.

They even left a door open. When it starts, the game looks for a script called
`Override2.tjs` beside its data, and runs it if it is there. Nobody needs to touch the
original files to fix something.

We already had an engine for it: [krkr2](https://github.com/2468785842/krkr2), the one we had worked on for Fate and
then for [Marco & The Galaxy Dragon](/blog/marco-and-the-galaxy-dragon/). The title
screen and the prologue, in French, were there on the first day.

## Things a phone does not have

**Steam.** The game knows how to run without Steam: if its Steam plugin does not load, it
carries on without achievements. But krkr2 never says that a plugin is missing. The game believed
Steam was there, called it, and stopped. The app now tells it plainly that there is no Steam.

**A monitor.** One small Windows plugin has a single job: keep a window from hanging off the edge of
the screen. Without it, the "Yes / No" box never came. We wrote it again.

**A second window.** That same box is a separate window, and on a phone it filled the
screen, then refused to leave once you had answered. It now sits on top of the game, one and a half
times larger than it should be, because its buttons were made for a mouse pointer.

**The right letter shapes.** The text came out in bold. The font comes as several files,
regular, bold and italic, and the engine kept the last one it had read. It now chooses as Windows does.

## The tap that did two things

The real trouble was the finger.

With a mouse, you move first and click after. The game uses that: bring the pointer to the
bottom right, and a small menu slides in. Then you click. A finger does not move before it
touches. The engine sends everything at once: here is the pointer, and by the way, it
clicked. So one tap made the menu appear *and* pressed the button that happened to be under
the finger. You wanted to see the menu, and the save screen had opened.

It could be worse. After a few taps, the text vanished and only a black screen was left. It took a
while to see why. One of those buttons hides the text window, and its area covers the little
quill that says "tap to continue", exactly where everyone taps. Each touch hid the text or
brought it back, and started the menu's animation again, and the game refuses to close a menu that
is still moving.

Two small rules were enough: the tap that reveals a menu does nothing else, and a menu that is already in
place is no longer considered moving. They are in our own `Override2.tjs`, through the door the authors left.

## The song nobody heard

While checking that every file named by the scripts really exists, we found one that does not. In the
French version, in chapter 5, a piece of music is called by its translated title. There is
no file of that name, so the scene plays in silence. It has nothing to do with Android: the mistake is in the script
itself, and the English and Japanese ones do not have it. Our script sends the
game to the right file.

## A mansion in a pocket

It is not the first time. There was an iPhone version in Japan, then one from MangaGamer on
Android, in English, and fans have made their own. Since March 2025 there is an official one
on Crunchyroll Game Vault, for its subscribers.

Ours is for those who own the game on Steam: it reads that copy, in the language of your phone if the
game speaks it. Each language keeps its own saves, so you can follow the story in one
and go back to the other.

---

The code is in
[the repository](https://github.com/voyevoda-atelier/the-house-in-fata-morgana), with
[every change explained](https://github.com/voyevoda-atelier/the-house-in-fata-morgana/blob/main/docs/port/engine-changes.md).
[The project's page](/projects/the-house-in-fata-morgana/) says how to play with your own
copy, from [Steam](https://store.steampowered.com/app/303310/). The game on VNDB:
[The House in Fata Morgana](https://vndb.org/v12402).
