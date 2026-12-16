---
title: "Stella of The End: two travellers and thirty thousand lines of Lua"
date: 2026-12-16
authors: voyevoda
tags:
  - Stella of The End
  - Artemis
excerpt: Most of what makes Stella of The End look and move the way it does is written in scripts anyone can read. What was missing on our side was the engine under them, so we wrote one.
---

The machines have won, and what is left of humanity hides from them. Jude Gray is a courier:
he carries things from one place to another, and he is good at staying alive. His next delivery is
a girl named Philia. She is an android, she has just woken up, she knows nothing of the world,
and she is sure that one day she will become human.

Stella of The End is their journey. It is a road movie, its director says, and also the story of a
makeshift family. There are no choices to make: you read, for about ten hours, and you watch the
landscape change. It came out in Japan in September 2022, and on Steam a year later with English
and Chinese.

## The studio that makes people cry

Key was born in Osaka in July 1998, when most of a team walked out of another company to make the
games it wanted, and found a home at Visual Arts. Its first one, *Kanon*, came out the year after.
Then came *Air* and *Clannad*, and a reputation: these are the people who make you laugh for hours,
and then break your heart.

In 2004 they tried something smaller. *Planetarian* had no choices, no routes, just one story from
beginning to end. They called it a "kinetic novel". Stella is the sixth of them, and it shares
something with the first: a man, a robot girl, and a ruined world.

It does not look like a Key game, though, and that was the idea. The director, Shun Sayuki, wanted
real science fiction. The writer is Romeo Tanaka, who had worked with Key on *Rewrite*. The
artist, SWAV, came from illustration and concept art, and had just cried over the anime of *Planetarian* when
Key's message arrived. Now it was their turn to do that to others. SWAV aimed for the look of a film, down to a jade green tint over
the pictures.

Even the title has a story. It was going to be *Owari no Stella*, which was very close to the title of
another company's work. SWAV suggested reading the same character another way, and it became
*Tsui no Stella*. The two of them talk about all this in
[a long interview](https://web.archive.org/web/20230420234208/http://fes2021.product.co.jp/visualstyle/interview02.html)
(in Japanese).

Key: [official site](https://key.visualarts.gr.jp/),
[the game's page](https://key.visualarts.gr.jp/kinetic/stella/), [VNDB](https://vndb.org/p24).

## Artemis, an engine made after hours

Visual Arts has its own engine, Siglus. Key has used it for years, and Stella first came out on it.
The phone version, and then the Steam one, moved to something else: **Artemis**, written by one person who signs Mikage, and whose
[page about the author](https://www.ies-net.com/?page_id=2) files it under hobby work, next to a day job.

It was made to run the same game everywhere: Windows, iPhone, Android, later the Switch, the PS4
and web browsers. Its commands look familiar, because they were modelled on those of
[Kirikiri](/blog/fate-stay-night/), the engine many amateurs had learned on. For anything more
complicated, it has a second language inside: Lua.

And Stella is nearly all Lua. The menus, the text window, the saves, the way a character slides in
or a scene fades to another: about 31,000 lines of it, readable, which come with the game. One of the files is
even named after Siglus: it makes the screen shake the way the old engine did. The story itself is stored as Lua tables
too, every line side by side in Japanese, English and Chinese.

## Writing the part underneath

So the game brings almost everything. What it asks of the engine is short to say: draw this
picture here, play that sound, wait for a finger, save. Short to say, and 151 commands long, with no
public manual.

We wrote that layer again, in Rust, and the game's own scripts run on top of it, unchanged.
Two open-source projects had already taken the same road in C++:
[artemis-compat](https://github.com/SIRENA-Core/artemis-compat), for Android and other systems, and
[artemis-macos](https://github.com/Sakauma/artemis-macos), built on it for the Mac. We went our own way
and took no code from them, but they deserve to be known.

Most of the work was in the small habits of the original, the ones nobody writes down.

**The voice that lasts too long.** Artemis plays sounds through a buffer, and says that a sound is over
only when its buffer is. In this game, a voice of one second counts as three. It looks like a flaw,
but the automatic reading mode waits for that signal: correct it, and the pages turn sooner than on
Windows. We kept it.

**Films inside the picture.** Many effects are videos laid over the scene, and some of them are partly transparent. The
video format has no transparency, so a second film, in black and white, plays at the same time to
say what should be seen. The two must never be one frame apart.

**The save that draws.** A save does not hold a picture of the screen. It holds a list of commands
that draw it again, and loading one plays them all in an instant. Our engine reads the saves made
on Windows too.

**The films.** The opening and the credits are in an old Windows format that phones do not read.
A tool converts the ones from your copy, at full size. Without it, the engine uses the smaller versions that
come with the game.

**The question at the door.** When it starts on a PC, the game asks Steam whether you own it. There is no
Steam on this side to answer, and we did not want an engine that simply says yes. So the proof comes from your PC:
a small script asks Steam for a ticket, signed, which says that your account has the game. You copy it
with the files, and the engine checks the signature, without any connection. No ticket, no story.

To check our work, we had captures of the Windows game, and an automatic reader. It goes through the
whole story in about two minutes, 9,424 lines up to the credits, and then through the
menus.

## There is an official app

Key sells Stella on phones too, made with the same engine, by its author and a company called iMel. It
came out in Japan in April 2023, and English was added the following year. If you do not own the
game, that is the simplest way to read it:
[Google Play](https://play.google.com/store/apps/details?id=jp.co.product.stellaoftheend),
[App Store](https://apps.apple.com/app/id6446606830).

This project is for the copy you already own on Steam. It shows the pictures of the PC version, in
1920×1080, and takes your saves along.

---

The code is in [the repository](https://github.com/voyevoda-atelier/stella-of-the-end), with
[how the original engine works](https://github.com/voyevoda-atelier/stella-of-the-end/blob/main/docs/original-engine.md)
and [how it was rebuilt](https://github.com/voyevoda-atelier/stella-of-the-end/blob/main/docs/reconstruction.md).
[The project's page](/projects/stella-of-the-end/) says how to play with your own copy, from
[Steam](https://store.steampowered.com/app/2510770/). The game on VNDB:
[Stella of The End](https://vndb.org/v29443).
