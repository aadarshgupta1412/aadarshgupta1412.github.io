# Design notes

**The idea.** Sleep recordings, agent traces and ridgelines are all squiggly lines that somebody has to read. The hero draws the three as one line, and the rest of the site uses the same pen.

**Colour.** Day comes from the Devprayag photo (green river, pale silt). Night comes from Kuari Pass (blue-black sky, village lights). Marigold marks the thing to look at: a mistake, the current page, a light in the valley.

**Type.** Figtree for everything you read, bold for headings, with near-normal letter spacing so big text stays easy to read. Kalam for handwritten notes. Handwriting is for captions and labels only.

**Copy.** First person and plain words, with a real detail wherever there is one (names, numbers, what went badly). Say each thing once. Give teammates credit by name. Avoid slogans, neat threes and “it’s not X, it’s Y”. Technical terms live on the Experience page. Recent work comes first and gets the most room.

**Motion.** Content is never hidden waiting for an animation. Nothing slides in. Photos hold their space with their own average colour while they load. The hero line draws once; everything else answers something the reader did. `prefers-reduced-motion` turns all of it off.

## The bird

It walks a trail as you scroll (right margin on wide screens, top bar on small ones), unpacks a tool for each page, watches the cursor, says something when poked, casts a spell when you switch day and night, and naps after 25 quiet seconds.

- `components/bird/BirdArt.tsx`: the drawing
- `components/bird/TrailBird.tsx`: what it does and says
- `components/bird/useTrailPosition.ts`: scroll and gaze
- `app/bird.css`: how it moves
