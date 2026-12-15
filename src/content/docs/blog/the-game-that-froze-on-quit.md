---
title: The game that froze when you quit it
date: 2026-12-15
authors: voyevoda
tags:
  - Kirikiri
  - Android
  - Fate
  - Debugging
excerpt: In the Android port of the two Fate games, choosing Quit froze the app. At shutdown, the engine waited for its audio thread to finish before telling it to finish. The fix moves one line.
---

One of the bugs fixed in the engine of the
[Fate/stay night & Fate/hollow ataraxia](/projects/fate-stay-night-hollow-ataraxia/)
port was in the most ordinary action there is: quitting. This post explains
it for readers who have never looked inside the engine. The short version:
at shutdown, the engine waited for its audio thread to stop before asking it
to stop, so it waited forever. The fix moves one line.

## What the player saw

In either game, choosing Quit from the game's menu saved the system
variables (the progress shared by all saves) and then left the app frozen
instead of closing it. I ran into it on my phone.

## How the engine shuts down

The port runs on [krkr2](https://github.com/2468785842/krkr2), a
cross-platform reimplementation of the Kirikiri engine. When a game quits,
the engine first shuts down its script interpreter, then runs a list of exit
routines. Each part of the engine registers its own routine with a priority;
at the end, they are sorted and called one after the other. A routine that
never returns stops the whole shutdown, and that is what a frozen app at
exit looks like.

One of these routines belongs to the sound system. It deletes the sound
buffer thread, `tTVPWaveSoundBufferThread`: a background thread that keeps
the sound buffers filled. Its main loop, abridged, looks like this:

```cpp
void tTVPWaveSoundBufferThread::Execute() {
    while(!GetTerminated()) {
        // fill the sound buffers, post pending sound events...
        Event.WaitFor(sleep_time); // sleeps at most 60 ms
    }
}
```

The thread leaves this loop only when its "terminated" flag is set.

## Finding the routine that never returned

The exit routines are stored as bare function pointers, so a log line in
that loop sees addresses, not names. To find which one hung, a temporary log
line was added before each routine, in the hollow ataraxia app; the last
address printed was the one that hung. That address was turned into an offset
inside the engine's native library, and the offset was matched to a function
name with the library's debug symbols. It was the routine that deletes the
sound buffer thread. The log lines were removed once the cause was found.

## The cause

Deleting the thread runs its destructor. In the upstream code this fork
started from, it read:

```cpp
tTVPWaveSoundBufferThread::~tTVPWaveSoundBufferThread() {
    SetPriority(ttpNormal);
    Resume();
    Event.Set();
    WaitFor();
    EventQueue.Deallocate();
    Terminate();
}
```

Three calls matter here:

- `Event.Set()` wakes the thread if it is sleeping.
- `WaitFor()` waits until the thread has finished. On this engine it is a
  plain `join` on the underlying thread.
- `Terminate()` only sets the "terminated" flag.

In that order, the thread is woken, checks its flag, finds it unset, and
starts another pass of its loop. The destructor waits for it to end, which
never happens, and the line that would have set the flag is never reached.

## The fix

Set the flag first:

```diff
 tTVPWaveSoundBufferThread::~tTVPWaveSoundBufferThread() {
     SetPriority(ttpNormal);
+    // Ask the loop in Execute() to stop before waiting for it: the other
+    // order made every shutdown wait forever for this thread.
+    Terminate();
     Resume();
     Event.Set();
     WaitFor();
     EventQueue.Deallocate();
-    Terminate();
 }
```

The engine's timer, watch and v-sync timing threads already did it in this
order. The timer thread, for example:

```cpp
tTVPTimerThread::~tTVPTimerThread() {
    Terminate();
    Resume();
    Event.Set();
    WaitFor();
    EventQueue.Deallocate();
}
```

The sound buffer thread was the exception.

The change is commit
[`ba767a6`](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/commit/ba767a69afc734ccd811a878d2e7e1a2afff2414)
in the project's repository, in
[`cpp/core/sound/win32/WaveImpl.cpp`](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/cpp/core/sound/win32/WaveImpl.cpp).
Despite the folder's name, that file is built into the Android app too. The
chapter
[Stop the audio thread before waiting for it](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/blob/main/docs/port/engine-changes.md#stop-the-audio-thread-before-waiting-for-it)
of the engine changes gives the same record in short form.

## What was checked, and what was not

Checked on the phone, for both games: after the quit dialog is confirmed, the
process exits, the home screen comes back, and the progress is saved.

Not checked: no other Kirikiri game was part of that test, and no test on
another platform is recorded. The fix is not specific to Fate, since every
game on this engine goes through the same shutdown, but it was only verified
with these two.

The upstream project fixed this independently: krkr2 commit
[`9dfcf4b`](https://github.com/2468785842/krkr2/commit/9dfcf4b55cda3c34a65354d420d4fb46fddd9402)
(23 November 2026) also moves `Terminate()` ahead of the wait in this
destructor. It goes further than this fork: it makes the "terminated" flag
atomic and closes a race in how threads are started and resumed. This fork is
based on an earlier upstream commit, `c8d0e38` (7 November 2026), and has only
the reordering, written on 15 November.

## Who did what

As with the rest of this project, I reported the problem from the phone and
made the decisions; an AI assistant did much of the investigation and wrote
the change, under my direction. The [About](/about/) page says more about
how I work.

If you port another Kirikiri game with this fork and see something like
this, the repository's
[issues](https://github.com/voyevoda-atelier/fate-stay-night-hollow-ataraxia/issues)
are open.

The games on VNDB: [Fate/stay night](https://vndb.org/v11),
[Fate/hollow ataraxia](https://vndb.org/v50).
