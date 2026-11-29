---
title: "Sometimes it’s time to sort through what you’ve saved in ZupZup"
date: "2026-11-22"
excerpt: "A ZupZup 1.17 development note: we’re building a Cleanup Helper so you can review duplicates, items you haven’t opened in a while, and large items, then decide what to keep."
status: "approved"
---

Saving everything you come across in ZupZup isn’t always the answer. There’s an article to read later, a link worth coming back to, a screenshot you took so you wouldn’t forget something. Save them one at a time and, before you know it, there’s quite a pile. Letting go of a few things you no longer need makes it easier to find the ones you do.

But going through your entire collection is a chore. That’s why we’re building Cleanup Helper for ZupZup 1.17: a place to start with duplicates, items you haven’t opened in a while, and items that take up a lot of space.

> **The Tools, Duplicates, and Unopened screenshots are from a development build of ZupZup 1.17.** The photo size instructions have been updated to match the released app.

![The Tools tab lists Cleanup Helper separately, below Screenshot Cleanup.](/media/zupzup-guides/cleanup-helper/01-tools.png)

*The development build showed Cleanup Helper in the Tools tab, separate from Screenshot Cleanup.*

## When you save the same thing twice

Sometimes you forget you’ve saved something and save it again. Duplicates groups items that look like copies. The idea is to open one group at a time and decide what to keep, rather than jumping around the whole list.

![The Duplicates tab in Cleanup Helper groups items that appear to be copies.](/media/zupzup-guides/cleanup-helper/02-duplicates-redacted.png)

*In Duplicates, review the groups instead of hunting for individual copies. One sample item title has been hidden.*

## When “read later” turns into much later

In Unopened, you can look back 30 days, 90 days, 180 days, or a year. Not opening something for months doesn’t mean you don’t need it. We’re making it possible to use the tags you’ve already added to keep important items out of the cleanup list.

![The Unopened tab with 180 days selected and the Excluded Tags control above the list.](/media/zupzup-guides/cleanup-helper/03-unopened.png)

*Choose a time range in Unopened. Use Excluded Tags above the list to choose which tagged items to leave out.*

## When you want to keep something that takes up space

In the Items tab, open the More (···) menu, choose Cleanup Candidates, then tap Large to see which items take up the most space. Open a large item and choose a photo to compare with the original. If you’re happy with the result, tap “Replace This Photo” to replace only that photo.

![Before: the photo row shows the original JPEG file size.](/media/zupzup-guides/cleanup-helper/photo-size-before.webp)

*Before: the photo row shows the original JPEG file size.*

![Comparison: the original and HEIC version of the same photo appear side by side.](/media/zupzup-guides/cleanup-helper/photo-size-compare.webp)

*Comparison: the original and HEIC version of the same photo appear side by side.*

![After: the same row shows completion and the saved HEIC file size.](/media/zupzup-guides/cleanup-helper/photo-size-after.webp)

*After: the same row shows completion and the saved HEIC file size.*

These are the file sizes of the same synthetic test image before and after replacement. The savings are specific to this example and do not indicate how much device storage was freed. The app screenshots are in Korean.

Cleanup Helper doesn’t decide what to throw away. It gives you somewhere to start; you choose what to keep and what to let go of. Finding an unread article again is as much a part of tidying up as clearing out something you no longer need.
