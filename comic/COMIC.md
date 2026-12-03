# Daily wordless comic Shorts (Xoji's plan from 2026-11-28; replaces the history videos)

Xoji (2026-11-28): history videos got few views, so the channel switches to funny cartoon Shorts.
1 Short every day since 2026-12-03 (was 5), best quality, NO long videos. Every Short has NEW original characters and a NEW funny scenario,
and NO words (no speech, no on-screen text), so people in every country understand it.
Style reference Xoji liked: an AI-made clip of two dogs cooking (setup -> trick -> backfire -> laugh).
We cannot make photo-real AI video for free, so we make 2D cartoons in code (free, original, no copyright risk).

## Lock
If `out/<date>/WORKING.lock` exists and is less than 3 hours old, another session is making that day's episodes right now:
do NOT make or upload anything for that day (that session uploads them itself); only handle older days.
The session that made the lock deletes it when done.
If `out/<date>/upload.json` already exists, that day's episodes are made: do NOT make new ones, only upload the "pending" ones (one at a time).


## Quality mode (1 Short a day) — Xoji's rule from 2026-12-03
Xoji: "post every day 1 short video ... most ideal one ... modern techniques ... interesting, funny and more natural".
So: ONE episode per day, made slowly and carefully. Quality over speed.
- Idea: run the be-creative skill (5+ very different candidates), pick the one with the clearest universal situation
  (everyday frustration everyone knows: machines, queues, alarms, pets, food) + a surprise twist + a final button gag.
- Red-team it (red-team skill, lightweight, no subagents): Is it clear with no words? Hook in the first 1.5 s
  (open IN the problem, not before it)? Are the 3-5 escalation beats each different? Is the twist a real surprise?
  Fix the weak spots before writing code.
- Natural acting: anticipation before every big move (lean back / crouch), overshoot ('back' ease), follow-through
  (`swing()` for things that wobble), a deadpan pause to camera after a failure, reactions held ~0.5 s so they read.
- Give objects a personality when it helps (ep16: the machine's LED pixel face mocks the hero).
- Engine PRO mode: put `const PRO=true; window.PRO=true;` at the top of the episode. It turns on auto blinking, breathing,
  smooth camera shake, and in the final render 60 fps + motion blur + light grade + film grain (render ~3 min).
  PRO helpers: `layer(key,blur,fn,x0,y0,w,h)` (cache static scenery once, optionally blurred for depth of field),
  `glow(x,y,r,col,a)`, `softShadow(x,y,rx,ry,a)`, `grade(topCol,bottomCol)`, `swing(t,t0,amp,freq,damp)`.
  Blur the background wall, keep the floor and characters sharp; light the scene with a glow from the main prop.
- Camera: slow push-ins on reactions, a close-up hook shot, eased pans (no hard cuts unless it is a gag).
- Review: contact sheets of 20+ preview frames, then stills of the final mp4. Fix overlaps (characters standing inside each other),
  things off screen, unreadable faces. Example to copy: `episodes/ep16-snack-machine.js`.
- A session may make the next day's episode ahead of time in `out/<next date>/` with status "pending"; the daily run then only uploads it.

## Make one episode
1. Write `episodes/epNN-<slug>.js` (copy the shape of `episodes/ep01-last-slice.js`). It defines:
   `DUR` (20-40 s), `THUMB_T`, `CUES` [[time,'sfx'],...], `MUSIC` {bpm, duck:[[from,to],...]}, and `scene(t)`.
2. Check frames: `node engine/render.js episodes/epNN.js preview /tmp/pv 1,3,5,...` and LOOK at them (contact sheet).
   Fix overlaps, things off screen, characters drawn behind/in front wrongly.
3. Sound: `node engine/render.js episodes/epNN.js meta > /tmp/meta.json && python3 engine/sfx.py /tmp/meta.json /tmp/epNN.wav`
4. Video: `node engine/render.js episodes/epNN.js /tmp/epNN.mp4 /tmp/epNN.wav` (~1 min for 28 s) and
   thumb: `node engine/render.js episodes/epNN.js thumb /tmp/epNN.thumb.jpg`. Extract 10+ stills of the final mp4 and look.
5. Save to `out/<YYYY-MM-DD>/` (mp4, thumb.jpg, upload.json), push to the repo (see Upload).

## Engine (engine/comic.html) cheat sheet
- `drawChar(spec, pose, t)`. spec: body color, w, h, legLen, armLen, hat (cap|top|bow|tuft|beanie|crown|none), hatColor,
  stache, cheeks, shoe. pose: x, y (feet), lift, rot, sx/sy (squash), flip, look [dx,dy], blink, eyes (normal|squint|big|x|spiral),
  brow (none|up|angry|sad), mouth (smile|grin|o|frown|flat|wide|laugh|chomp|whistle), armL/armR (degrees, + is up),
  reachL/reachR (rubber-arm extra length), bendL/bendR (arc), holdL/holdR (function that draws a prop at the hand), walk (phase).
- Props: pizza, crust, bird. Effects: sparkle, burst (impact star), mark('!'/'?'), sweat, heart, dizzy, speedLines, iris (ending),
  vignette, halftone. Camera: `withCam({x,y,z,rot,shake}, t, fn)`. Tween: `key(t,[[t0,v0],[t1,v1,'out'|'back'|'bounce'|'elastic']])`.
- New props/characters (cat, robot, granny, chef, dog, alien...) are drawn in the episode file with the same primitives (ell, rrect, line, path).
  If a new prop is reusable, add it to comic.html and list it here.
- SFX names (engine/sfx.py, all synthesized): ding whoosh sting creep tick alert whistle question suspense stretch pop clack boing pow bonk
  slideup slidedown thud flap zip tweet chomp snap laugh sadtrombone. Add new ones in sfx.py when a gag needs them.

## Skills to use every run (Xoji connected them 2026-11-28)
- anthropic-skills:be-creative: generate many scenario ideas, pick the strongest and most different from the episode log.
- anthropic-skills:red-team: attack the chosen script before animating (is the twist surprising? is any beat confusing without words?).
- anthropic-skills:youtube-shorts-uz: hooks, titles, descriptions, hashtags (keep the video itself wordless; titles in English).
- If upload.json status starts with MANUAL, Xoji uploads it by hand: never upload it.

## What makes it funny (rules for every episode)
- First 1 s: something already happening (zoom-out, flash, motion). No slow start.
- Structure: setup (want) -> trick 1 -> counter-trick (escalation) -> big physical gag -> twist ending (a third party wins, or a backfire) -> 1 s button.
- Big expressive faces, squash and stretch, anticipation before every jump, a sound on every action, camera shake on impacts.
- Every episode: new main characters (new body shapes, colors, accessories) and a new setting and situation.
  Ideas: gym, barber shop, exam, birthday cake, elevator, photo booth, cooking show, fishing, dentist, magic trick, wedding, airplane seat,
  bus stop, last parking spot, phone battery 1%, haunted house, snowball fight, robot vacuum, plant that grows, superhero landing fail.
- Rotate 3 formats so the channel never feels repeated (Xoji's 2nd example, 2026-11-28: a mole with a tiny camera goes down a hole
  and finds a secret underground neon party; hook = curiosity, payoff = surprise reveal):
  A) Rivalry slapstick (like ep01): two characters want one thing, tricks escalate, a third party wins.
  B) Secret-world reveal: "what really happens when nobody watches": follow something into a hidden place (inside a fridge at night,
     behind the washing machine, inside a piggy bank, under a sofa, inside a snowman) and reveal a surprising world (party, office, gym,
     tiny city). Use a POV/peek shot, slow tension with low sound, then a loud colorful reveal (neon lights, beat drop), then a twist when it gets caught.
  C) Backfire experiment (like the dog-wok example): a character tries a clever shortcut, it goes wrong in an unexpected way, a friend laughs.
  Do not copy the examples' exact ideas (no mole+camera, no dogs cooking with a battery); take the structure only.
- Keep it clean (no violence beyond cartoon bonks, no gross-out, no real brands/characters). Never copy existing cartoon characters.
- Title: short hook + 1-2 emoji + #shorts #funny #cartoon. Description: one-line story, a comment question with two emoji choices,
  "Follow for a new wordless cartoon every day." Category 23 (Comedy), made_for_kids false.

## Upload (Windsor.ai; see videos/daily/DAILY.md "Posting now goes through Windsor.ai")
- Push files to the session's claude/* branch of Sarvardev035/history-videos under `comic/<date>/`, check the raw URL returns 200.
- execute_action connector youtube, account 127147, action upload_video, privacy_status "public" (never private/scheduled).
- YouTube's free API quota is about 6 uploads a day for the whole channel (each upload costs 1,600 of 10,000 units).
  So 5 Shorts a day fits only if nothing else is uploaded. Upload after 08:10 UTC (13:10 Tashkent) when the quota resets.
- LEARNED 2026-11-28: YouTube may allow only ~1 upload, then "rate-limited" again for hours. Upload one at a time, oldest first; if refused, leave the rest pending for the next run (don't loop).
- Write the video id into upload.json "status". Never upload a file twice. If rate-limited, leave "pending" and the next run retries first.

## Episode log (never repeat a character set or scenario)
- 2026-11-28 ep01 "The Last Slice": Bun (round orange, blue cap) vs Stretch (tall teal, mustache, hair tuft); last pizza slice; distraction trick,
  rubber-arm steal, tackle, a pigeon steals it, crust bonk, they share the crust, a gang of pigeons arrives. Kitchen. 28 s.
- 2026-11-28 ep02 "Midnight Fridge" (secret world): Pip (small green, blue beanie) sneaks to the fridge at night; food throws a neon party (eggs in sunglasses, cheese DJ, jelly, broccoli); Mama (big purple, pink bow) turns the light on, everyone freezes; party resumes. 23.6 s.
- 2026-11-28 ep03 "Balloon Gains" (backfire): Twig (skinny pink, red headband) can't lift a barbell, ties balloons to it, floats away; Brick (wide blue, black cap) laughs and gets the falling plates. Gym. 23.2 s.
- 2026-11-28 ep04 "The Only Shade" (rivalry): Melo (round yellow) vs Chili (tall red, green top hat) squeeze into one lamp-post shadow; umbrella escalation, Melo melts, Chili flies off on a giant umbrella, the sun moves the shade, rain cloud, they share the umbrella. Hot street. 24.4 s.
- 2026-11-28 ep05 "The Magic Hat" (backfire): Zibo (purple magician, mustache) pulls a fish, a sock, an angry chicken, then a giant glove pulls him into the hat; a bunny with his mustache pops out and pulls out a tiny Zibo. Theater stage. 23.4 s.
- 2026-11-29 ep06 "Trick Candles" (rivalry): Bobo (blue party hat) vs friend (lime) can't blow out relighting candles; fan, bucket, extinguisher foam; the flame ends up on Bobo's hat. Party room. 23.4 s.
- 2026-11-29 ep07 "Lost Socks" (secret world): Mop (orange) opens the washing machine and finds a sock village inside; spin cycle; the machine swallows his shoe. Laundry room. 23.6 s.
- 2026-11-29 ep08 "Snooze Wars" (rivalry): Sleepy (peach, purple beanie) vs alarm clocks: slap, pillow, window throw, three clocks march back, earmuffs, the clocks fall asleep, he wakes them with a pot and spoon. Bedroom. 24.0 s.
- 2026-11-29 ep09 "Selfie Crab" (backfire): lavender bean (orange cap) tries beach selfies; a crab photobombs each one (polaroid freeze frames), steals the phone, takes a selfie with its crab family; final group selfie. Beach. 24.0 s.
- 2026-11-29 ep10 "Barber Sneeze" (backfire): mint barber (mustache, brown quiff) sneezes and shaves a stripe in a pink customer's afro, shaves it all; the shiny head reflects the sun, blinds him, he shaves his own stripe; customer finishes the job, both bald. Barber shop. 23.6 s.
- 2026-12-03 ep11 "Remote Wars" (rivalry): Gus (wide magenta, purple mustache) vs Rin (tall sky-blue, yellow bow) fight over the TV remote on a couch; window-point trick, rubber-arm banana swap, dust-cloud fight, an orange cat sits on the remote (fish channel), hisses, a fish jumps out of the TV to the cat. Living room. 22 s.
- 2026-12-03 ep12 "Piggy Bank Disco" (secret world): Toki (small brown, gold crown) drops a coin in a pink piggy bank, hears a beat, peeks into the slot: coins throw a neon disco (DJ coin in sunglasses). He shakes it upside down; one coin falls out, frowns and jumps back in; the pig winks and hops away. Bedroom. 22 s.
- 2026-12-03 ep13 "Grow Juice" (backfire): Indy (indigo blue, straw hat) is impatient with his sprout, pours a whole bottle of glowing grow juice; a giant smiling flower shoots up, sneezes him away in pollen, waters him with a leaf, a tiny flower grows on his head and sneezes on him too. Garden with fence. 22 s.
- 2026-12-03 ep14 "Snowball Showdown" (rivalry): Puff (round red, green beanie) vs Long (tall purple, yellow cap) behind a snow-block fort; Puff gets hit three times, rolls a giant snowball, Long jumps over it, it smashes the fort, rolls back bigger and swallows both into a snowman; a pigeon adds the carrot nose. Snowy hills. 22 s.
- 2026-12-03 ep15 "Fishing Trip" (backfire): Olli (dark teal, white mustache, orange beanie) in a rowboat catches a boot, then a tiny fish that laughs and jumps back, then baits a whole sandwich; a giant blue fish yanks him into the lake, sits in the boat wearing his beanie and fishes with Olli as the bobber; the boot lands on his head. Lake. 22 s.
- 2026-12-04 ep16 "The Snack Machine" (rivalry + twist, PRO quality): Dex (tall steel-blue office guy, red tie) vs a vending machine with an LED pixel face that mocks him; second coin, shake, kick, rubber arm stuck inside, shoulder charge; a small yellow kid (pink cap) stands ON him to buy a snack, it sticks, she makes sad eyes, the machine shows a heart and pours out everything; Dex tries sad eyes, the machine shoots his coin at his head; the kid shares one candy. Office hallway. 25.6 s.
