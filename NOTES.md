# Kopitiam horror: project notes

## Core idea
A short, story-based 3D horror game set in a Malaysian kopitiam. The player lives five days of a normal routine that slowly goes wrong. The voice outside the shutter is the real world trying to reach the player; their grief makes it sound like Atuk. Atuk died years ago. Tone: grief and a mind stuck in a loop, not "the player is crazy". The end screen carries a gentle line ("If this felt close to you, talk to someone you trust").

## Five-day plan
- Day 1: warm and full. Customers chat, chores, Atuk gives the rule "don't open the shutter at night until I knock three times". The rules note is in the player's own handwriting.
- Day 2: fewer customers, one repeats yesterday's line, clock stuck at 3:07. Night: first knock, voice in Atuk's voice.
- Day 3: customers quiet, old dates on order slips, Atuk forgets things. Radio "order forty-two". Night: voice gets one habit wrong, wrong knock count.
- Day 4: nearly empty, dust, altar with photo and incense appears in the kitchen. Pale figure scare. Night: voice begs, says the player's real name.
- Day 5: grey, empty, dusty. Three knocks and a real person's voice: "Atuk's gone. I've been knocking for weeks. Come out." Choice: open the shutter (let go, dawn, call someone) or stay (loop back to Day 1).

## Ideas added later (01:13, Nov 27)
- Do not close the shutter first. Open the world instead: build the shoplots outside, an empty city street, and the player's house.
- Mock up the player's house.

## Story details (agreed direction, Nov 27)
- Atuk: stern outside, caring inside. Reads his newspaper, says "Makan dulu" first, saves the best kopi for the player.
- Player: Atuk's grandchild, raised in the kopitiam.
- Backstory: every dawn Atuk came back from the market and knocked three times on the shutter. One morning there was no knock. The clock stopped at 3:07 AM. The player keeps living the same day in their head and keeps the rule.
- The voice outside at night is family (aunt, neighbour) calling the player out; the player's mind turns it into Atuk's voice.
- Day 5: three knocks in the aunt's real voice. Open = dawn, aunt hugs the player, end line "Atuk won't come through that door again. But you can." Stay = back to Day 1.
- Build one day at a time, test, then next day.

## Set-piece idea (Nov 27)
- One short scripted chase on Day 4 night: something follows the player along the empty street, run for the house door. Fixed path, no enemy AI. No game over: if caught, lights cut and the player wakes at the start of that night. Do after Days 1 to 3.

## Built so far
- Landscape two-thumb controls, fullscreen, installable.
- Shop floor, kitchen, hall, bathroom, Atuk's table. Customers and Atuk exist but are hidden until the Day 1 story.
- Outside world: five-foot-way walkway, empty road, closed neighbour shoplots (KEDAI RUNCIT, FARMASI, GUNTING RAMBUT, KEDAI EMAS), dark empty city blocks, lamps, stars and moon. Shutter now starts open.
- A-frame chalkboard beside the door: 阿公茶餐馆 / ATUK KOPITIAM / Kopi Teh Roti Bakar / 7am - 5pm. Chalk fades by day (function drawBoard(day); hours vanish on Day 3, blank by Day 5).
- Your house across the road: living room with altar and photo, bedroom, kitchen. Ending now triggers at the house door.
- The original 3:07 AM closing-night scene (radio, blackout, fuse box, pale figure, hatch, shutter ending).

## Day 1 (built Nov 27)
- Plays by default. The old 3:07 AM night scene is still at `?night`.
- Flow: wake in bedroom 6:55 AM → cross the road → three knocks from inside the shutter → lift it → customers + Atuk → 4 chores (wipe table, clear cups, make kopi + serve, refill sugar) → Atuk sends you to the bathroom light (the tap is running) → evening fade, dusk → Atuk's rule (don't open at night, only three knocks) → he walks home → read the rules note (optional), lower the shutter from outside → go home → End of Day 1.
- Daylight/dusk/night via setTime(). Customer chatter by proximity (Manglish). Tiny wrong things: the knock from inside a locked shop, the running tap, jar never empties, "Even the ones you do not see", Atuk's room dark.
- Test script idea: __lo.setState / __lo.setTime / __lo.D hooks exist for scripted runs.

## NPCs + graphics (Nov 27)
- NPCs rebuilt as rounded low-poly people: faces drawn on the head, two-segment arms and legs, seated pose for customers, walk cycle for Atuk (singlet + grey trousers, glasses, white hair).
- Title screen has a Graphics switch: Sharp (100%) / Normal (70%) / Light (50%). Saved in localStorage `lo_res`; the game still auto-lowers on slow phones.

## Talking NPCs (Nov 27)
- NPCs now turn their head to you within ~4.5m, mouths open/close in time with a synthesized mumble voice (speak()). Atuk's voice f0 92Hz, customers 98-185Hz. Voice gets quieter with distance. Plan if wanted later: swap in recorded lines per subtitle (file per line), keep speak() as fallback.

## Friendlier interactions (Nov 27)
- Yellow diamond markers float over whatever you can do right now (only enabled interactables, hidden within 2.2m and beyond 14m); edge arrow points to the nearest when off-screen.
- Prompt button reaches 3.4m with a looser facing angle; pressing it (or tapping the object) turns your view toward the object.
- Gotcha: three.js needs sprite.visible to be a real boolean (visible=0 still renders).

## First-person hands (Nov 27)
- Hands are hidden normally; slide up only while interacting (go() → handAct). Modes: wipe, reach, kopi (cup), serve (cup), lift (shutter, both hands), knock (fist during the 3 knocks). No hands when talking to Atuk. Hands use depthTest=false so they never clip into walls.
- Hands v2: arms now come up from below the screen with long sleeves and every action aims them at a target (aim()). The shutter has a handle bar; both hands grip it and follow it while the view tilts to track it.

## Colourful street (Nov 27)
- Painted shophouse facades (Atuk cream; neighbours mint/blue/pink/orange with matching shutters + bright signs), terracotta five-foot-way tiles, red lanterns, potted plants, parked motorbikes, trees, coloured far buildings, sky dome with clouds (day/dusk textures; hidden at night). Dusk/night lighting tints it automatically.

## Street v3 (Nov 27)
- Shophouses have upper floors (windows, AC units, laundry, parapet, water tanks) and the shop row runs x -65..65. Far side of the road: generated non-overlapping painted row (fixes z-fighting glitch seen on phone) + tall back skyline, hills, utility poles with wires, parked cars (with simple collision), zebra crossing. Camera near plane .12.
- Gotcha: coplanar overlapping boxes flicker on phone GPUs; never overlap building faces.

## House v2 (Nov 27)
- Player's house now two-storey: cream upper floor with windows + balcony door, terracotta hip roof + eave, balcony with railing/plants, porch roof + pillars (collision), gate plants, "No.7" plate, warm lit upstairs window (visible at dusk). Exterior only; interior/ZONES unchanged.

## Modern UI (Nov 27)
- Glass-pill clock + OBJECTIVE box, rounded subtitle bubble with amber speaker name (say() parses "NAME: text"; dataset.k replaces textContent compare), pill interact button with ring icon, segmented Graphics switch, solid amber start button, light wide day card. CSS block "modern UI" at end of <style>.

## Day 1 story logic + glitch fixes (Nov 27)
- Fixed: house ceiling z-fight (house ceiling plane y 3 vs upper-floor box bottom) -> ceiling at 2.97. Fixed: sky slit above shopfronts (upper facade now 3.0..6.7, five-foot-way ceiling extends to z 6.6).
- Day 1 flow: Atuk's bed empty -> 3 customers queue outside closed shutter -> you knock 3x, Atuk answers inside ("Three knock. That means is us. Anybody else, don't open") -> lift shutter -> queue walks in, regulars appear when you step inside -> chores... -> evening rule (don't open the door to anyone; only three knocks) -> lock shop -> knock 3x at house door, Atuk opens -> END OF DAY 1.

## Smooth city (Nov 27)
- ctex() now renders canvas textures at 4x with linear/mipmap filtering, plaster grain, wall-bottom dirt + streaks; textured asphalt road + stone curbs; lighter scanlines, smoothed canvas upscaling (html.sm). Title has "Smooth city / Basic" switch (localStorage lo_smooth, reloads page). Default ON unless navigator.deviceMemory<=2. Texture memory ~16MB vs ~1MB.
- GOTCHA: when patching one-line functions with python, check the replacement text is complete (multi-line) and never use s.index('return t}') across functions.

## Hotfix (Nov 27)
- Interact prompt was always visible (CSS display:flex!important from modern UI overrode JS none). Removed !important; JS now toggles 'flex'/'none'.

## Hand-gesture interact (Nov 27)
- Interact prompt = label pill + 58px round amber button with a hand icon; world markers are hand-icon discs. ICONS table (touch/grab/knock/wipe) drives both canvas marker textures (mkTexFor) and the CSS button (--ic data-URI). ICF maps interactable id -> icon; default touch.

## Walk-to waypoint (Nov 27)
- Ground ring (r .6, dim amber) + faint thin beam + small spinning arrow. Table WPS by state: d1_go (trigger: knock cutscene starts only when you step inside the ring in front of Atuk's shutter), d1_bath, d1_lock, d1_home (guidance only; hidden when you arrive). Objective box appends distance ("· 5 m"). OBJB holds base objective text; wpTick() runs from d1tick. Tests: d1.py now teleports to (0.9,5.5) for the knock.

## Cinematic cutscenes (Nov 27)
- CINE system: letterbox bars (#cbt/#cbb via body.cine), HUD/markers hidden, input locked (cineIn clears stick/look), camTo() eased auto camera, tap = skip current line (csleep), subtitles sit above bars.
- Walk-to rings now trigger scenes (WPS[state].fn): d1_go -> d1Knock (knock, Atuk answers, shutter opens by itself, queue walks in, crowd revealed 2.3s later); d1_greet/report/back/rule ring inside shop -> cineAtuk (camera frames Atuk, atukAct lines, greet adds glance at customers, rule follows him toward the door). Atuk hand-button still works (calls cineAtuk).
- Test: d1.py waits for state + !busy + no body.cine.

## Knock scene v2 (Nov 27)
- d1Knock choreography: you walk up to the shutter (camTo .3,4.6) and knock with hand; Atuk answers (muffled); camera cuts to the queue customer who turns to face you and speaks; camera swings back; Atuk explains the rule; you lift the shutter with the 'lift' hand animation; queue walks in.

## Home layout v2 (Nov 27)
- Dining/living x3..7.2 (smaller): dining table with tabletop clock + chairs, sofa, phone, wall clock above sofa. Atuk's room x7.2..11.2 and My room x11.2..15 (z15..19.4) beside the front door, each with a doorway frame onto the back hall (z19.4..23: table, fridge) which connects to the dining room via an opening in the x=7.2 wall. ZONES/AABBs rewritten; start position (13,17.4) is in My room.

## Wake-up opening cutscene
- Day 1 now opens in bed at 6:30 AM: eyelid overlay blinks with blur clearing, alarm clock on bedside table rings and rattles, you slap it (snooze), eyes close, clock jumps to 6:55, you grab the clock to read it ("I'm late!"), then sit up and get control. `?skipwake` skips it. Tap skips dialogue lines.

## No button for Atuk talks
- Talking to Atuk (greet/report/back/rule) has no interact button anymore; walking into the marker ring plays the cutscene only.

## Customers walk in and sit
- The 5 customers waiting outside are the same people who sit in the shop (no more vanishing/pop-in). After the shutter opens they walk through the door, around the tables, turn and sit at their seats, staggered 1s apart.

## Day 1 ending cutscene
- Walk into the marker at your house door (no button): knock x3, Atuk opens ("Three knock. Okay. Masuk."), you step in, door shuts, camera turns to the door, two shadows of feet block the light under it, one slow fourth knock, Atuk: "Jangan buka. Go sleep.", fade to end card. Tap skips lines.

## Bathroom light cutscenes
- After Atuk says the bathroom light is flickering, camera walks a few steps and turns to the bathroom lamp (visible hanging through the doorway with a glow) while the whole place dims and flickers; lights stay slightly dim until fixed.
- Walking into the bathroom marker (no button) plays a cutscene: lamp flickers, you screw the bulb in, tap starts running by itself (water stream + sound), you turn it off, lights return, objective "Tell Atuk".

## Lock-up cutscene
- End of shift: no shutter button. Walk into the marker outside the shutter; cutscene pulls the shutter down, padlock click, camera turns toward home. Objective "Go home".

## Atuk walks to his room
- In the ending, Atuk walks through the living room, the gap to the back hall, and in through his bedroom doorway (no teleport); camera follows him while he's in the dining room.

## Tidy-up: house
- House ceiling is now warm off-white instead of dark navy; the house light follows you room by room (dining, Atuk's room, your room, back hall) and is a bit brighter.
- Added door leaves (standing ajar) to Atuk's room, your room, and the kopitiam bathroom.

## House lamps
- Hanging cone-shade lamps with a warm bulb + glow in the dining room, Atuk's room, your room and the back hall. House ceiling no longer shows a bright hotspot (unlit ceiling that dims with the lights); the light now reads as coming from the bulb.

## Lamp/ceiling balance
- Lamp glow smaller and softer; house ceiling darker than the walls; house light stronger; small ambient lift when lights are on.

## House light by time of day
- House light and ceiling now follow day/dusk/night: bright in the morning, warm and dim in the evening, dark and cold at night with the lamp as the warm spot. Ambient lift only in the day.

## Atuk's station + auto-walk to talk
- Atuk's small table moved to the south end of the big counter (3.9,2.9), stools removed, Atuk stands behind it (3.9,3.5) facing the shop - no more leg/stool overlap.
- Talk markers moved to (0.9,2.6); walking into one now auto-walks you (with footsteps + bob) to Atuk, then the talk cutscene starts.

## Chores = automatic close-up mini playthroughs
- Chores run in order with a marker each: Refill sugar -> Wipe table -> Clear cups -> Make kopi -> Serve kopi. Walking into the marker plays an automatic close-up (bag pours sugar and the jar fills; cloth wipes the stain away; cups lifted one by one; kopi pours into a cup; you carry the cup and set it down). No buttons. Tap skips lines.

- Cutscene lock: joystick, keyboard, tap-to-walk and look are ignored while any cutscene runs (chores included).
- Wipe chore: camera leans in close over the table (eye lowered), cloth + arm rest on the tabletop and wipe the stain; eye height restores after.

- Talk-to-Atuk marker moved next to Atuk (2.8,3.05): player walks up to him, no door-marker sprint (auto-walk only if >0.9 away).

- Files split: index.html (page), style.css (looks), game.js (all game code), three.module.min.js. Edit game.js / style.css from now on.

- DAY 2 (day2.js, loaded by game.js through the G hook): Day 1 night flows straight into Day 2 (no end card). Same 6:55 alarm; everyone already inside repeating Day 1 lines; Atuk repeats his greeting; chores = wipe table + clear cups (still full, cold); radio cuts at "...lori..."; bathroom tap runs again + cracked mirror; evening rule talk ("especially if they call your name"); lock up; night 2:07 AM knock with a woman voice "Can you hear me? Squeeze my hand." + Atuk "Jangan buka / jangan jawab"; ends with END OF DAY 2 card. Later days: add day3.js the same way.

- Shortcut: add ?day2 to the URL to start straight at Day 2 (index.html?day2).

- Day 2 radio: Atuk lunges in from behind, slaps it off, camera whips to his face (jump scare), then camera drifts down the hall to the flickering bathroom bulb with the tap running (clue to go there). Bathroom door leaf now opens outward into the hall (no longer blocks the sink/mirror); Day 2 bathroom camera is centred on the mirror.

- DAY 3 (day3.js): Day 2 night flows into it. Smoke haze overlay, quiet shop, Atuk asks what day it is; walk-to markers to ask each customer (Mak Cik burn, Ah Seng stopped watch 12:41, Raj one shoe, Mei Ling next-week cake, Pak Hassan page 7), they only answer with their last order; TV (east wall, appears Day 3) shows static + half a news sentence; Atuk forgets things; evening rule talk where he forgets what he was saying; lock-up with a dark figure across the road that vanishes; night 3:07 AM a man crying "maaf" outside the door, then sits against it. End card Day 3. Shortcut: ?day3.

- Fixes: TV is now in the world from Day 1 (only shows news on Day 3). Raj has brown skin. Mak Cik Salmah wears a tudung + skirt, Mei Ling has long hair, lashes, lips, skirt (new person options: long, tudung, lash, lips). Day 3 visible details: burn marks, stopped watch + soot, one shoe, blood stain, smudged newspaper page 7. Lock-up: figure now appears close in the road with a sting + lights cut the moment you turn from the shutter, then vanishes on a blink.

- Day 3 gore pass: blood/burns painted onto faces (face canvas), wrapped on shirts/arms/legs (shell cylinders), pools on floor. Customer subtitles now carry a name tag like YOU/ATUK do (AH SENG, MAK CIK, RAJ, PAK HASSAN, MEI LING).
- Day 3 dialogue now reacts to the wounds (you ask about the blood/burns; they only answer with their order; Atuk deflects "smoke from the kitchen").
- Day 3 reworked (escalation ladder): subtle visible clues only (soot, burn mark, stopped watch, one shoe, smudged page 7), faint pulsing red dream tint, wake-up "just a dream", 3 customer walk-ups (Mak Cik, Ah Seng, Mei Ling), no Atuk-forgets scenes (moved to Day 4). The gore pass is kept as G.gore() for Day 4. Day 5 plan: blood gone, customers calm and clean.
- Day 3 lock-up is now a real jump scare: dim light, heartbeat, a footstep behind you, you spin round and the lorry driver (hunched, wide white eyes, trembling) stands 1m from you with a loud hit, whispers "maaf", then a blink and he is gone.
- Day 4 (day4.js, ?day4): wrecked red shop (RED group: Chinese words, palms, ceiling scorch/hole, toppled stools), full news cutscene (TV 'crash'), collapse, auto-run home through burning street, bedroom door locked, banging, three gentle knocks 'It's us.'. Chains to G.day5 if present. G.unwreck() restores shop.
- Day 4 v2: 5 customer walk-ups (d4_look) before TV, Atuk fades per talk; slower collapse (cracking, falling debris, tube drops, vanish one by one); playable chase (G.spd 1.9x run speed, FIG follows, checkpoints ROUTE) then bedroom door + knocks.
- Day 4 v3: silent turn scene (one marker in the middle, customers slowly turn, no dialogue, heartbeat), TV news now cuts to CCTV footage (clean shop, lorry crash, explosion, SIGNAL LOST) via G.person fake crowd; G.goreVis toggles blood pools.
- Day 3 bathroom: Atuk sends you to wash your face (d3_bath, marker -7.7,2.5); tap gushes and won't turn off, eyes shut, red Chinese words + handprint creep over mirror/walls, blink and they vanish. Cracked mirror persists (G.crack from day2).
- Day 3 bathroom v2: tap already running on the walk there; door closes behind you; tap won't shut and the floor floods; red takeover = red screen, shake, heartbeat, flicker, red water; blink and all gone, door reopens.
- Day 4 v4 (extended): after the banging you hide in the corner, try to wake (beep + nurse 'squeeze my hand'), hear Atuk/customers scream for help, walk back through the dark to the burning shop, find the 5 customers one by one (they fade and leave items: watch, glass, page7, shoe, card in G.d4items), Atuk: 'Not yet. Still one more. Tomorrow.' Replaces the three-knocks ending.
- Day 4 v5: warning before the chase (lights flicker, dark figure closer each time, camera snaps to him, Atuk shouts run); search now scattered: Hassan at table, Ah Seng NW corner (ticking watch), Mei Ling at the entrance (crying), Mak Cik kitchen corner (calling), Raj in toilet (tap running), with sound cues + objective hints.
- Cache fix: index.html loads game.js with ?v=timestamp, day modules inherit it, SW keys by path (ignores query), SW registers even after load; title screen shows 'build N' (BUILD in game.js + CACHE in sw.js, bump both each push).
- Day 4 consistency fixes: clock after 12:41 for the news (12:30/12:48), death count 'elderly owner and five customers', banging at the bedroom door is the driver (crying 'maaf'), screams are Atuk and customers in the shop.
- Day 5 (day5.js, ?day5): clean cast via G.person, wake calm, Atuk greet, five last orders (cup + item on table, warm goodbye, fade), dusk, three knocks on the shutter, driver says maaf, forgiveness, Atuk's goodbye, white hospital overlay (monitor, nurse 'squeeze my hand'), end card. Day 4 now chains into it.
- 202611272640: Family altar (天官赐福, candles, burning joss sticks, offerings) in the house facing the front door; sofa moved west; big wall clock moved to the east living-room wall.
- 202611272735: clock above sideboard photo; soft real coffee-stain texture; bathroom wall z-fight fixed (glitter); balcony/tree greenery no longer shows inside rooms; Atuk's bed in the corner; door cutscene (open, step out, close behind) at start of Day 2-5.
- 202611272820: Ambience system: tension drone + room tone that scale per day (d5 calm), random unseen events (creak, cup clink, footsteps, chair, far knock, murmur, breath) panned L/R, silence dip after every sting.
- 202611272905: Day 4 fire rebuilt: flipbook flame frames (particle-drawn), side tongue, glow, rising embers, smoke per fire.
- 202611272958: Back door (kitchen east wall) + back lane/trash area (close.js). Day 1 closing chores: mop, clear cups into bin, carry bag to lane; each ends with the black figure watching (back of shop / in the street / in the lit kitchen doorway). Atuk now tells you the chores before he leaves.
- Real recorded sounds (sfx/*.mp3, 31 used, ~1MB): piano stingers replace synth sting, metal rumble layer, ambience events (moans, laughs, zombie/growl, distant scream, choir on Day 5), chase growls, room echo. sfx.js loads them after audio starts; falls back to synth if missing. Source pack: github Horror-sound (original wavs, not in game).
- Tap sound now steady soft water + drips (was hissy bursts); mirror crack = sharp snap + ticks; closing chores are manual: walk to each marker (cups at back-left, trash near kitchen), no auto-chain.
- Day 4 smoky look: 3 flames in the burning shop (kitchen door/back corner/shutter) + 2 orange flicker lights + darker haze/fog; chase has 6 flames. Sounds v2 (sfx 79 files ~3MB, 53 used): real footsteps sliced from walking recording, AC room-tone loop, radio static loop, rain loop as tap water + tap drips, shutter drag, house creaks, breathing, distant yell, bell on forgiveness, mop slosh, bag rustle.
- House/office sounds: real door knocks (sliced), door squeak, shutter motor, light-switch click for A.click, can clink for cups, fluorescent buzz loop for lights, fridge loop (kitchen louder), wall clock tick in your house, handle jiggle on lock-up, kitchen chop/drawer/metal-scrape random events.
- Day 5: after the last customer the shutter comes down by itself, three knocks, objective 'Answer the knock'; Atuk already stands by the shutter ('He knocks so softly. He is afraid.'); 'You did well, Atuk is proud' moved to the goodbye. Background hums turned down ~half (drone, air-con, fridge, fluorescent).
- Black figure rebuilt like the NPCs (round head, arms, legs, all black, white eyes, no painted face), walks with real strides; its front is +z at rotation 0; chase/faceFig now actually face the player. New watch.js 'The Watcher' (Days 1-3, max 1/2/2 per day): street (D1,D2), kitchen doorway (D2,D3), back corner (D3); spawns when you face the spot, ducks the ambience, vanishes when you look away after seeing it, if you get within 3m, or after 16s. Not on Day 4/5 (figure already hunts you / forgiveness).
- Watcher removed from Day 1 (Day 1 stays normal).
- 202611273008: house — memory photo (you + Atuk) in the side-cabinet frame with tap 'Look at the photo'; dining table, chairs and alarm clock moved to the kitchen corner beside the fridge (small side table removed)
- 202611273009: living room re-laid — TV cupboard on west wall (where the photo table was), sofa faces the TV with a clear aisle door→altar, photo table + incense moved beside the altar (photo look camera updated)
- 202611273010: STORY RESTRUCTURE (night shift). Day 1 stays a normal 7AM-5PM day; evening the customers stay (hints from Atuk, far horn), then BLACKOUT (= the crash, unseen, real crash time 5:48 PM), everyone stares, you flip the fuse box (WPS d1_fuse), customers wake and walk out, Atuk leaves, closing chores (close.js clock now 6:05 PM), home, 4th-knock scare, then MIDNIGHT scene: three knocks, Atuk at your bedroom door: shop now 6PM-1AM. Days 2-4: old shop-day clocks are remapped at runtime (setClock -> nightClock; setTime day/dusk -> night for d2-d4; setTime(t,true) bypasses). Board sign shows 6pm-1am. Corner CCTV camera with blinking red light on Day 1; Day 4 TV footage is now the Day 1 evening (17:47-17:48 stamp, dusk look). Ah Seng's watch frozen at 5:48. Day 5 stays daylight; Atuk finishes his sentence ("do not be angry"). WIP branch night-shift-wip kept as backup.
- 202611273011: playtest fixes. (1) Chores are MANUAL now: the ring only guides, a tap button ("Wipe the table" etc.) starts the chore (WPS entries with manual:true, tx/tz/lab; generic interactable 'man' in game.js) for Day 1 morning chores, closing chores and Day 2 chores. (2) Serve-the-kopi marker moved to (-2.45,1.75): the old one sat inside Mei Ling's seat. (3) Cutscene cameras now aim from where the camera ENDS UP (yawFrom) instead of from wherever you stood when it started: fixes breaker cutscene looking at the wall and the off-centre chore close-ups (camTo(...,yawTo()) -> yawFrom everywhere). (4) Day 2/3 "EVENING 5:40 PM" cards now "LATE NIGHT" with night-shift time. (5) Day 2 wake line follows Atuk's midnight words.
- 202611273012: Post-breaker customer lines (BM) + Atuk 'Hati-hati balik'; BM lines show small italic English translation under them (TR table in game.js, mixed lines show "phrase" = meaning); each speaker has own name colour (NCOL).
- 202611273013: Label style C: 'NAME to target' (you/everyone/Atuk), self-talk = (blue italic, no name), narration = dim italic with no box. Explicit target via sp('YOU>ATUK',..).
- 202611273014: Blackout no longer jumps to night sky (stays dusk); lights cut instantly, player turns to face the crowd, thought '(Damn... what happened?)'.
- 202611273015: Midnight: 3 knocks, you get out of bed, walk to the door marker, tap 'Open the door'; Atuk talks then walks back to his own room (no vanish).
- 202611273016: Waypoint marker = small glowing floating dot + faint floor ring (no beam/big arrow); fades when you are close.
- 202611273018: Home: dining table moved away from bedroom door, table clock removed. Day 1: no long idle wait after customers leave. Closing chores now 5 taps: mop, cups, take bag (at bin), open back door (marker), throw bag (lane marker); cameras aimed from destination so cups/bag/door/mop are on screen; closing clock no longer goes backwards.
- 202611273019: Day 1 scares removed (no mop figure, no street figure, no lane black shape). Hints only: lights flicker when you open the back door; after throwing the trash a cup rolls off the stove by itself as you walk back in.
- 202611273020: Playthrough fixes: home clock no longer goes backwards (6:45 PM), objective cleared at each day intro / set at Day 5 door, YOU lines to customers labelled 'YOU to <name>' (Days 3-5), Driver's off-screen maaf labelled.
- 202611273021: Driver is dead (story fix): news says he could not get out of the cabin, 7 died, TV headline 7 MAUT.
- 202611273022: Atuk clinging lines Days 2-4 ("Stay a while, cucu", "Where you want to go?", "Everybody leaves... just not you"); Day 2 walk-home street scare (player in control, driver figure ahead, snaps close when you look, whispers maaf).
- 202611273023: Marker A (small bobbing arrow + thick ring, no beam); fuse box cutscene walks you to the box with torch, breaker switches visible, LED turns green, lights on.
- 202611273024: Midnight knock: bedroom door is closed while Atuk knocks, swings open when you tap Open the door.
- 202611273025: Atuk's bedroom door swings shut after he walks back at midnight.
- 202611273026: Day 1 closing: shadow figure stands in the kitchen when you turn around on the way to lock up; 'We... we are closing.' and it is gone (also fires on arrival if you never turn).
- 202611273027: Wake-up: held alarm clock now centred at eye level, no longer cut off at the top.
- 202611273028: Closing chores: no stray cups left on tables (morning cups hidden, the falling cup only appears when the camera turns to it).
- 202611273029: Closing chores: the served kopi cup left on the table since the morning is now picked up with the other cups at the first stop. Reverted the earlier stray-cup tweaks (falling cup stays on the counter).
- 202611273030: Day 1: after the kitchen figure vanishes you wonder if you slept enough; at midnight Atuk is already standing behind the door and is revealed as it opens (no pop-in).
- 202611273031: Day 1 closing: the kitchen figure is already standing there (placed while you look away, or at cutscene start) so there is no delayed pop-in; it only vanishes after you speak.
- 202611273032: (superseded by 033)
- 202611273033: Photo beside the altar: only the floating arrow and icon disappear after you look once; the Look at the photo button stays.
- 202611273034: Day 1 home front door starts closed (blocks the doorway); tap the door icon (Open the door), walk out, it closes behind you.
- 202611273035: Chapters button on the title screen: jump to Day 1 morning/evening/closing/midnight or Days 2-5 (test aid; remove before public release).
- 202611273036: Store room (option C) west of the kitchen: doorway in the kitchen's west wall, open door, three shelf units, sacks and crates, bare bulb; walkable (store.js).
- 202611273037: Doors are now normal gameplay: tap the door button to open, tap again to close, no cutscene (front door, both bedroom doors, bathroom, store room). Closed doors block you. Autoplay door cutscene on Days 2-5 removed.
- 202611273038: Store room shelf posts no longer poke through the dining room's back wall (three red poles visible from the dining room).
- 202611273039: Back to the old door behaviour (reverted 037): doors play the short door scene again; Day 1 front door still starts closed with the door button. Store room shelf fix kept.
- 202611273040: Store room door only: tap the button to open or close it freely (no scene). Other doors keep the old scenes.
- build 041 (202611281445): Day 1 polish: home-door camera pulled back (Atuk and No.7 fit), feet shot looks down further, midnight ending camera settles on Atuk's closing door, back lane brick/concrete brightened.
- build 042 (202611281500): after the Day 1 blackout the camera turns to face the fuse box instead of ending on the wall.
- build 043 (202611281545): test-only Scenes menu (open the game once with ?dev; ?dev=0 turns it off): play any Day 1 cutscene on its own, Replay / Scenes chips after it. Chapters link replaced; hidden for normal players.
- build 044 (202611281610): fuse box scene: after the lights return the camera steps back to a wide view so customers no longer stand in your face.
- build 045 (202611281650): lamps: warm light pools on floor/ceiling for house, street, kitchen and bathroom lamps (visible from far); the moving zone light now fades between lamps instead of popping; 'Open the door' icon at the front door on Days 2-5 (door blocks until tapped).
- build 047 (202611281735): reverted build 046 (the fixed house light looked chopped); house lighting is back to the lamp-pool version from build 045.
- build 048 (202611281820): Day 1 drinks: after Raj's kopi, four more orders (teh tarik Mak Cik, kopi susu Ah Seng, kopi-O kosong Pak Hassan, Milo ais Mei Ling): make each drink at the counter, walk it over; each customer drops a hint line. Served cups vanish when you report to Atuk.
- build 049 (202611281905): Day 1 restock: fetch the last kopi powder from the store room (Atuk's note about the tired driver), then refill the kopi machine. Clock now runs on to 11:30 AM before reporting to Atuk.
- Build 050 (202611281955): Day 2 gets restock (store room bag + refill, Atuk: "Atuk make extra every night"), the bathroom mirror now shows a live reflection (shadow figure behind you, mirror cracks, figure gone, "I'm just tired"), and Atuk's rules lead into the Day 1 closing chores (mop, cups, trash) before lock-up. Live mirror runs only during that scene.
- Build 051 (202611282010): Day 2 closing: the shadow figure now SITS on a stool at the kitchen opening and stares (Day 1 it stands). After it vanishes: "...What's wrong with me today?"
- Build 052 (202611282045): Day 2 lock-up: no kitchen stare; as the shutter comes down a figure sits sideways at a customer table, head turned to you; line "...Why am I seeing things this frequently?", flicker, gone. Day 2 closing chores skip the falling-cup scene (Day 1 only). Day 2 sitting figure uses the FIG sit pose (day3.js tick honours userData.sit).
- Build 053 (202611282105): Day 2 closing: after the last chore (back door closed behind you) the shadow figure is already standing in the middle of the shop between you and the shutter (free roam, no cutscene). Walk within ~3 steps and the lights flicker and it is gone. Lock-up still has the sitting figure at the customer table.
- Build 054 (202611282120): removed the sitting figure from the Day 2 lock-up (shutter closes plain again). Day 2 closing keeps only the figure standing in the middle of the shop.
- Build 055 (202611282150): Day 2 closing: the throw-trash chore now stops at the bins and gives you control (free roam). As you turn from the bins toward the back door the shadow figure appears at your shoulder, on the side you are turning away from, a low drone plays. Look at it ~1.7s (or get close, or walk inside) and the lane lamp + shop lights flicker and it is gone. The back door closes itself once you are inside. The middle-of-the-shop figure is removed. Day 1 closing unchanged.
- Build 056 (202611282205): Scenes (test) menu now has a "Day 2 (play it)" group: chores + restock, bathroom mirror, Atuk rules then closing chores, closing chores + lane scare, lock up + walk home. Test only (needs ?dev).
- Build 057 (202611282225): Day 2 lane scare moved: the figure is already standing in front of the back door when you turn from the bins (instead of at your shoulder). Walk within ~3 steps and the lamp flickers and it's gone.
- Build 058 (202611282240): fixed the Day 2 test scenes showing daylight; they now use night lighting like the real Day 2 (the real Day 2 was already night).
- Build 059 (202611282255): Day 2 lane scare: no light flicker. The figure stays in front of the back door while you walk or stand still (the old distance trigger removed it before you turned around). It only vanishes, silently, after you look at it for about half a second, or if you go back inside.
- Build 060 (202611282330): Day 3 is longer. New: check the kitchen for smoke (stove burnt black, smoke wisps), wipe soot off the table, make-then-serve a drink for Mak Cik / Ah Seng / Mei Ling and ask each your question, fetch + change the gas tank (store room, stove), then Atuk's rules lead into the Day 1 closing chores (mop, cups, bin, no falling cup). After the last chore the shadow figure is sitting at a table in the shop with its head in its hands, crying (free roam); look at it and it whispers "...maaf..." and is gone. The face-to-face lock-up scare is removed (plain lock-up). Bathroom swearing line cleaned. Scenes (test) has a Day 3 group.
- Build 061 (202611282345): Day 3 toilet scare. After the mop you hear crying in the toilet and glitter spills out (check marker). Slow cutscene leans over the bowl, a black figure stands there with its back to you, you ask who it is, it turns, looks up, lunges and vanishes. Free roam after: turn round at the bathroom door and it is standing in the hall until you look at it.
- Build 062 (202611282352): Day 3 toilet scare simplified: the cutscene only looks at the empty bowl (glitter fades, 'I must have imagined it...'); the figure no longer appears in it. Walk out and it is suddenly standing in the hall.
- Build 063 (202611282358): Day 3 toilet scare: glitter and its light removed (crying + empty bowl only).
- Build 064 (202611290008): Day 3 after the shutter: you stay in free roam (no auto walk home). Turn round and the black figure is standing close beside you in the five-foot way; look at it and it is gone, then 'What do you want from me.' Go home marker stays.
- Build 065 (202611290016): Day 3 after the shutter: the camera no longer spins toward home by itself. You stay facing the shutter and turn yourself; that is what brings the figure out beside you.
- Build 066 (202611290022): Scenes menu: Day 3 'Shutter + figure beside you' jumps straight to lock-up for quick testing.
- Build 067 (202611290041): Day 4 burning-shop search. Darker shop with orange firelight only near the three flames (dark brown air, 3 flame lights). The black figure now stalks you in free roam: after each person you find it stands closer (far corner, between tables, near the table, near you), only placed while you are not looking, and it is gone if you walk up to it. After the fifth it stands in the hall with its back to you, crying; go to it and it turns round: burnt, bloody face, says maaf, vanishes, then Atuk. Scenes menu: Day 4 (play it) has the search and the hall reveal.
- Build 068 (202611290058): Day 4 search: black burn marks (soot above and beside each of the three flames, scorched floor under them). Scenes menu Day 4 test scenes now build the wrecked shop (red Chinese writing, handprints, toppled stools) like the real flow.
- Build 069 (202611290112): Day 5 ending replaced: after the nurse's squeeze you wake in a bright hospital room (blur lifts), Mama and Papa beside the bed talk to you, you ask about Atuk and Mama only holds your hand, then the wall TV runs the news (lorry crash, 7 dead, 1 survivor: the owner's grandson), you say you were there, Mama: you came back to us. Scenes menu: Day 5 (play it) jumps to it.
- Build 070 (202611290124): Day 5 hospital: controls locked (no walking), Mama and Papa now talk like Atuk (mouths open and close, voices) and their lines are spoken by them.
- Build 071 (202611290136): Day 5 hospital TV now shows real in-game aftermath stills (wrecked shop, police tape, evidence markers, seven black body bags) with a breaking-news banner and slow push-in, instead of the drawn placeholder.
- Build 072 (202611290148): Day 5 hospital plays the song "Forgotten Memories" (sfx/forgotten_memories.mp3): fades in as you wake, fades out into the end card; end card credit line. TODO: artist name + licence unknown, add to credit here and README when known.
- Build 073 (202611290156): hospital song now sits low (18%) under Mama/Papa/news voices so they can be heard, then swells to 45% on Mama's last line before the fade.
- Build 074 (202611290208): hospital Mama, Papa and the TV news now speak real words using the phone's built-in text-to-speech (Mama higher/softer, Papa deeper, news anchor neutral), mouths move while speaking; falls back to the old mumble if the phone has no English voice.
- Build 075 (202611290222): sharper picture: anti-aliasing ON, render at up to 1.5x the screen's CSS size (was 1x), auto-quality can no longer drop below 60% (was 40%), and a one-time reset clears any previously saved low auto-quality. Watch frame rate on the phone; if it lags, set the pixel ratio cap to 1.25.
- Build 076 (202611290238): realism pass: soft real shadows inside the shop (one shadow spotlight, small 512 map, only furniture/people cast, only active while you are inside the shop), a cool-shadow/warm-light colour grade overlay (#grade) and light film grain (#grain). No bloom (too costly). If the phone lags: delete the shadow block or set SH.castShadow=false; grain/grade are plain CSS.
- Build 077 (202611290246): film grain no longer moves (static overlay).
- Build 078 (202611290302): lived-in pass: glossy floor tile, table props (sugar jars, napkins, soy sauce, newspaper), damp streaks + calendar on the north wall, slow dust in the shop. Kept props non-removable so cup chores still work. Floor is MeshStandardMaterial (slightly heavier than Lambert): revert in the 'lived-in pass' block if the phone lags.
- Build 079 (202611290310): film grain much fainter (opacity .06 -> .025).
- Build 080 (202611290325): polish everywhere: ALL people (Atuk, customers, parents, Day 5 cast) get cloth folds, collar/buttons/cuffs, belt buckle, shoe soles, eye shine, hair sheen, soft foot shadow (black figure + driver skipped); Day 4 Atuk fade handles textured cloth. Street: puddles that show at dusk/night, bin bags, crates, cardboard, bottles along the five-foot way. Not yet: house interior, bathroom, hospital room props.
- Build 081 (202611290342): full-force pass: people use 16-segment spheres/cylinders (smooth round silhouettes, was 7-9), house floor glossy, soft light shafts in the shop at night, ward details in the hospital (curtain, wall clock, get-well cards, flowers, tissues, plant), auto-lite safety (turns off shadows + shafts if the phone stays below ~19fps at the lowest quality for 5s). Not done: bathroom, 3D bloom, bigger body-shape rebuild.
- Build 082 (202611290358): last pass: character bodies rebuilt (shaped torso with shoulders/waist, real hands with fingers + thumb, chin), lamp glow halos on the shop lights (night/dusk), bathroom details (bucket, brush, toilet roll, towel, puddle) and glossy bathroom/hall floors.
- Build 083 (202611290410): title screen Effects setting: Auto (default, auto-lite safety), Full (never auto-lowers), Off (no shadows, shafts, dust, glow, puddles, grain/grade). Saved in localStorage lo_fx, applies live.
- Build 084 (202611290424): fixed a dark floating slab in the Day 4 burning shop: the soot-decal raycast was sticking soot onto the new decorative planes (light shafts, wall streaks). Soot now ignores transparent meshes and anything marked userData.noSoot. LESSON: any new transparent decor must not be raycast targets.
- Build 085 (202611290448): scary night: on Days 2-3 (and Day 4 outside the burning shop) at night the shop lights run at 55%, fog turns cold dark blue and thickens (to .04). Day 2-3 free-roam ambient figure: every ~55-105s, while you are inside the shop and not in a scene, the black figure may be standing in a far spot outside your view (hall doorway, back corners); look at it ~0.5s (or 28s passes) and it is gone with a quick light flicker. Never overrides scripted scares. Test: window.__ambNow().
- Build 086 (202611290512): thick walls (visual only, collision untouched): street shopfronts get jamb posts, lintel strip, cornice, plinth and pilasters between shops; upper-floor windows get raised frames and sills; inside doorways (hall, bathroom, kitchen), serving hatch and shop entrance get linings + architraves. One merged mesh per colour, marked noSoot. To undo: git revert this commit.
- Build 087 (202611290530): thick walls in your house: architraves on the front door, both bedroom doors, and a full lining + architrave on the dining-to-back-hall doorway. Hospital ward already has solid box walls, so unchanged.
- Build 088 (202611290552): horror cards: title screen now uses the dark shop + figure backdrop with a red glitch title; every day (1-5) opens with a full-screen card (big glitching day number, name: Opening/Again/The Knock/The Fire/Goodbye, hint line, clock). Backgrounds in cards/*.jpg (precached). cover.jpg = landscape game card for sharing (og:image set).
- Build 089 (202611290610): game renamed KOPITIAM HORROR (Last Order was taken): title screen, tab title, share preview, installed-app name, end-card footers, cover.jpg. Tagline 'One last order'. The final ending card still says LAST ORDER on purpose.
- Build 090 (202611290628): lighting consistency: the shop's extra spotlight/shadows, light shafts and dust used to switch on only when you stepped inside (z<4.6), so the room looked flat from the street and shiny inside. Now they are on from the street in front of the shop (z up to 16) and fade smoothly instead of popping.
- Build 091 (202611290700): house lighting: the house used one light that hopped to whichever room you were in (so the room you left went dark and the new one lit up). Now the two shop tube lights are borrowed inside the house too (fade out, hop, fade in on entering/leaving), so every room stays evenly lit. Fog is also thinned indoors in the house so far rooms are not greyed out at night.
- Build 092 (202611290716): kitchen light now stays on across the whole shop (no pop when you walk into the kitchen); bathroom light switches on from the corridor instead of only inside.
- Build 093 (202611290738): dev-only toggle on the title screen ('Random figure: ON / OFF (test)', visible only with ?dev=1) to stop the random standing figure on Days 2-3 while testing. Saved in localStorage lo_noamb; players never see it and it has no effect without dev mode.
- Build 094 (202611290752): Day 3 toilet crying now uses sobbing-breath recordings (injured + breath_fast with room echo) instead of the synth tone; falls back to the tone if samples are missing.
- Build 095 (202611290804): removed zombie and monster growl from the random unseen sounds (Days 3-4); they did not fit the story. Moans, breathing, scream, yell, drones stay.
- Build 096 (202611290824): shop wall clock is now a real clock face with moving hands. Day 1 it follows the shop time; from Day 2 to Day 4 it is stuck at 5:48 (the minute of the crash), a clue that pays off on Day 3 (Ah Seng's watch) and Day 4.
- Build 097 (202611291018): hands no longer get stains, dust or soot drawn over them (hand materials are now drawn last). Seen when lifting the shutter: the interior wall stains and dust showed through the sleeves.
- Build 098 (202611291040): Day 4 lag — shop shadow pass off in Day 4, 3 fire lights merged into 1 (8 lights → 5, ~24% faster in headless test).
- Build 099 (202611291110): general lag — shadows refresh every 3rd frame, render scale cap 1.5→1.25, auto-quality drops resolution sooner (<27fps instead of <23fps).
- Build 100 (202611291125): reverted render-scale cap (back to 1.5) and auto-quality threshold; kept shadow throttle + Day 4 light cuts. Xavier wants full quality.
- Build 101 (202611291150): red haze through raised shutter — sign glow sprite now hidden while shutter is up.
- Build 102 (202611291205): shop ceiling — same grimy plaster as upper walls + dark rail trim (single-sided, noSoot, not tap-pickable).
- Build 103 (202611291215): shop dust motes fewer (80→28) and dimmer.
- Build 104 (202611291235): single Quality control (Auto/High/Low, localStorage lo_q) replaces Graphics + Smooth city + Effects rows. Auto = adaptive res + auto FX; High = full res + full FX; Low = 0.6 res + FX off.
- Build 105 (202611291300): house dressing — plaster-textured ceiling + rail, family/sea pictures, calendar, switch plate, shelf+plant, living-room rug.
- Build 106 (202611291320): hide the old dark shop ceiling plane that sat at the same height as the new ceiling (z-fight risk on phones).
- Build 107 (202611291345): no shop sound in the house — tube-light buzz off and air-con hum quieter at home; only the clock and a quiet room remain.
- Build 108 (202611291430): soundtrack — quiet title ambience; Day 2 hum lowered, low piano + slow sting at 2:07; Day 3 rising doom drone that dies at the knocks, then choir and silence; Day 4 fire roar + heavy drone, choir under the search, two metal groans, piano crescendo on the last survivor; Day 5 song plays through the goodbyes and ends on a clock tick.
- Build 109 (202611291500): Day 4 search — Mei Ling now in the store room, Mak Cik in the back lane by the bins; store-room door and back door open for the search; the fire light follows you into both places.
- Build 110 (202611291530): everyone knows you — each regular has a name for you and a personal line on Day 1 and on Day 4; Raj now gets a Day 1 order (kopi-O kurang manis) so he has a line too.
- Build 111 (202611291600): night shift now starts at 7 PM (Atuk's lines and the clock; clock is stretched so the shift still ends at 1 AM).
- Build 112 (202611291620): night shift is now 8 PM to 2 AM (Atuk's lines + clock); the night cards moved to 3:07 AM (Night 2) and 4:07 AM (Night 3) so they stay after closing.
- Build 113 (202611291650): matched the other clocks to the 8 PM shift — chalk sign says 8pm - 2am, bedside alarm reads 7:55 when you wake, and the living-room wall clock now shows real time (the shop clock stays stopped at 5:48).
- Build 114 (202611291720): Malaysian street details — JALAN BESAR name plates at the junction poles, utility poles with wires, a gutter drain along the kerb, notices on the shop's west wall (price list, JANGAN MEROKOK, ice-cold poster).
- Build 115 (202611291800): Day 1 pre-blackout scene — a lorry rumbles past, customers comment, Pak Hassan steps out to watch it, it brakes and turns away down the road; he returns to his seat, then the existing blackout follows.
- Build 116 (202611291830): pre-blackout lorry reworked — a horn cuts Atuk off mid-sentence, you turn and step back to peek out as the lorry passes, then look back into the shop and watch Pak Hassan get up and walk out; Atuk finishes his line afterwards.
- Build 117 (202611291900): Night 1 — Atuk now gives a reason for the night shift (the ones who come now only come at night; somebody must open for them).
- Build 118 (202611292000): Day 2 opening built slowly — customers repeat yesterday's words, cold cup with a skin, faint static then everyone goes silent and turns to the radio, whispered 'lori hilang kawalan', Atuk walks over slowly and switches it off (no shouting), customers resume as if nothing happened.
- Build 119 (202611292030): Day 2 radio scene — camera pulls back when Atuk reaches the radio so his whole figure shows instead of blending into the table.
- Build 120 (202611292100): Day 2 radio — Atuk no longer walks up to the radio; it cuts out by itself, he says 'Matikan, cucu' from his table, then you turn and see him.
- Build 121 (202611292130): real truck sound (sfx/truck_pass.mp3, from the user's freesound clip, trimmed to the pass-by) replaces the synth engine in the pre-blackout lorry scene; timed so it is loudest as it passes the shop. Synth engine stays as fallback.
- Build 122 (202611292200): hospital scene — removed the phone text-to-speech narrator voice (ttsOk off); lines show as subtitles with the old soft mumble.
- Build 123 (202611292230): Day 3 store room — while fetching the gas tank a cup falls off the shelf and you pick it up; once you are free the black figure is placed in the store-room doorway behind you (only while you are not looking). Turn round and it holds ~1.3s then vanishes (YOU: 'What do you want from me'); vanishes by itself after 10s or if you walk up to it.
- Build 124 (202611292300): home morning table — Day 2: toast, drink and Mama's note ('Eat first. Mama and Papa went out early. Always busy lately.'), tap 'Read the note'; Day 3: same note, cold toast; Day 4: table empty. Also removed the family photo frame on the wall behind the altar that overlapped the plaque.
- Build 125 (202611292330): five family photos (photos/p1-p5.png, made from the game people in real places): Atuk's room = Atuk opening day 1987 + Mama & Papa 1996; your room = you as a baby 2008 + first day of school 2014; whole family 2016 on the south wall above the photo table by the altar. Replaced the placeholder wall pictures in both rooms.
- Build 126 (202611292350): Chinese touches on the house — red couplets beside the front door and either side of the altar plaque, a fu diamond on the front door (moves with the door), two red lanterns hung outside under the porch, house number moved to sit just above the door.
- Build 127 (202611300000): kopitiam tables on the five-foot way — three round tables with red/blue plastic stools, cups and a plate, left of the entrance (instanced meshes: 7 draw calls total; collision boxes added so you walk around them). Entrance and chalkboard sign stay clear.
- Build 128 (202611300010): five-foot way tables now on both sides of the entrance (3 left, 3 right), chalkboard sign stays clear.
- Build 129 (202611300020): Malaysian shophouse row — pediment crests with year plaques (1938/1957/1957/1962), clay-tile lip, vertical Chinese signboards (阿叔茶室/药房/金行); removed potted plants that clung to the five-foot-way tables; morning queue now stands in the open gap in front of the shutter, clear of tables.
- Build 130 (202611300030): street assets — air-con units now proper boxes with fan grille + pipe, cream shophouse pillars with base/cap/red band, fuller tree tops, slimmer motorbikes with cowl/seat/headlight/tail light, 药房 sign moved off the FARMASI sign.
- Build 131 (202611300040): morning crowd scatters along the five-foot way — Raj stays at the shutter, Ah Seng stands apart, Pak Hassan and Mak Cik face each other chatting, Mei Ling stands further right (less cramped).
- Build 132 (202611300050): NPC idle life — slow breathing + weight-shift sway for everyone standing or sitting (additive, skipped while walking); the chatting pair outside nod.
- Build 133 (202611300060): morning crowd moved off the 'Go to the kopitiam' waypoint so nobody blocks the marker; chatting pair now right of the door, Mei Ling right of the chalkboard.
- Build 134 (202611300070): Day 2 closing blackout — after the mop the power cuts (faint outlines only), find the torch in the store room (two duds, then the torch), then the fuse box; lights flicker back and something scrapes; chores continue with the cups.
- Build 135 (202611300080): Day 2 blackout — after taking the torch the store room door slams shut and sticks; two tries bring crying then a growl behind the door, the third opens it by itself (never a soft-lock), then back to the fuse box.
- Build 136 (202611300090): Day 3 toilet-exit jumpscare — turn round and the lights cut, the figure is right in front of you with a loud sting + camera shake; look at it ~1.3 s and it is gone, lights flicker back.
- Build 137 (202611300100): Day 4 strobe — after the second person in the shop search the lights flash dark/lit (~1.2 Hz, 4 cycles, never white); in each dark beat the people in the room step closer and face you, then everyone is back where they were.
- Build 138 (202611300110): Day 4 opening — the shop is normal when you arrive (customers seated, no wounds); 'Why is it beeping?', the beeps speed up into one long tone, lights flicker, red marks/fire come in, then the wounds (the hospital monitor = the dream breaking).
- Build 139 (202611300120): Day 4 opening reworked — Atuk sends you to the store room for kopi powder; you stop in the middle of the shop, the beeping speeds up, voices (Mei Ling/Raj/Atuk) cry out, then the truth shows one person at a time (flicker, their wounds appear, a Chinese word fades onto the wall), one long tone, whole shop goes red, Atuk's lines. gore() now takes person ids.
- Build 140 (202611300130): Day 4 opening — you now walk to the middle of the shop by yourself after Atuk's errand and stop there; each customer snap-turns to face you with a glitch burst (colour-split bars, hue shift, jitter, static) as their wounds + word appear; glitch on the final break too.
- Build 141 (202611300140): removed the screen glitch from the Day 4 reveal (flicker + turn + wounds + word stay).
- Build 142 (202611300150): the 'wrong' temple chant (sfx/chant_wrong.mp3) fades in when the Day 4 transformation starts and fades out after Atuk's last line.
- Build 143 (202611300160): Day 4 reveal — customers' arms drop limp and the head tilts when they turn to face you (no more hands on the table).
- Build 144 (202611300170): Day 4 reveal atmosphere — lights dim step by step with each person, and after the break the shop stays dark (flames + brown smoky air + burn marks) instead of going back to full light.
- Build 145 (202611300180): CCTV is clean (no flames, smoke or red glow before the crash — it's the 3-days-ago footage); Day 4 reveal is now one flash: everyone already transformed, wounded, facing you, with the Chinese words on the walls.
- Build 146 (202611300190): Day 4 — on the way to the store room you trip, black hands grab your legs from the floor then vanish and you stand up; half a second of dead silence (sound cuts, everyone freezes) right before the flash.
- Build 147 (202611300200): Day 4 after the flash — everyone stands (blink hides the pop), you stumble back and fall looking up at them, the shadow figure appears beside the TV and switches it on, and the news plays from the floor (you stand up after). CCTV: removed the red disc (street-lamp glow showing through the front).
- Build 148 (202611300210): Day 4 pacing — post-flash Atuk talk cut from 6 lines to 3, one less camera pan, tighter waits; CCTV red disc was the wall words left visible (now hidden during the footage).
- Build 149 (202611300220): Day 4 — one fall instead of two: you walk to the middle, the black hands pull you down, and you stay on the floor through the voices, the flash and the stand-up (looking up at them), until the news ends and you get up.
- Build 150 (202611300230): Day 4 — when everyone turns you crawl backwards across the floor toward the counter (still facing them), look around the wrecked shop, then ask Atuk. CCTV: extra hiding of far-away glows/tree crowns/torch while it films.
- Build 151 (202611300240): Day 4 — after the news the driver appears at the shutter, it slams shut and jams, he jumpscares you from behind and vanishes; Atuk sends you for the crowbar at the trash area; you pry the shutter open, look back, the figure appears in the shop, Atuk says run, then the collapse and the chase as before.
- Build 152 (202611300250): Day 4 — reveal pre-loaded behind the black intro screen (wounds, words, flames, smoke, TV, figure) so the transformation doesn't hitch; back-lane door opens (and stops blocking) for the crowbar trip; the chase has ONE checkmark at your room instead of one by one.
- Build 153 (202611300260): fix — customers were showing wounds before the transformation (the pre-load painted them early). Wounds are now built hidden in the pre-load and only put on at the flash.
- Build 154 (202611300270): Day 4 fall rework — slow walk down the aisle (stops well short of the customers), the black figure standing right behind you shoves you, you fall to your hands and knees and look back: he stands over you with his arms out, then the lights flicker and he is gone. The two black arms are removed.
- Build 155 (202611300280): Day 4 fall — the black figure is already standing behind you when you turn (was appearing as you turned), closer, and stays 2s before it vanishes.
- Build 156: black figure no longer appears beside the TV before the news (hidden for the whole news scene); look-back figure render verified in full + lite.
- Build 157: shove-fall quicker; you look back at the figure right after you land (no long floor stare).
- Build 158: black figure is drawn once in view during the black-screen warm-up so it no longer stalls the first time it appears.
- Build 159: Day 4 story lines: Atuk answers the news (sorry, only you got out), admits he does not want to be alone, and sends you home to sleep so the day resets.
- Build 160: shove-fall is one smooth move (drop + spin to the figure in 0.9s) so there is no floor stare; figure visible from the start.
- Build 161: FIXED the real cause of the fall freeze: the black figure's raised-arm code replaced an arm object with a number and threw an error every frame. Arms now posed properly.
- Build 162: transformation: black frame is drawn first, then the change is applied in the dark so a phone hitch no longer freezes the bright flash.
- Build 163: you answer each customer when they give you their keepsake (accepting it, not looting).
- Build 164: Day 4 shop is normal (straight fan, lamp, stools, sign with wording) until the flash; wreck + faded sign applied at the flash. TV centred on screen for the news.
- Build 165: Day 5: customers face you; signboard has its wording (normal hours); each goodbye stays with the customer (no walking back to Atuk), they know who you are, longer tearful lines, and fade out while saying their last words; Atuk answers 'afraid to be alone' with 'Atuk is not alone. Thank you for staying.'
- Build 166: Day 5: customers only turn their HEAD to you (bodies stay seated); after Atuk fades the shop is empty, a bright light fills the open shutter, you walk into it and wake in the hospital.
- Build 167: removed the white ECG/arm/nurse scene; after the light you go dark, blink your eyes open and see Mama and Papa.
- Build 168: Day 5 wipes every Day 4 leftover (bloody hand on the newspaper, wounds, wall words, flames).
- Build 169: Day 5 driver is now an ordinary tired man (head up, holding his cap, red wet eyes) with a long sad apology (double jobs, school fees, son's birthday, closed his eyes one second); you forgive him and send him home to his boy.
- Build 170: driver: removed the red eye tint (kept soft tired shadows + faint tears).
- Build 171: Day 5 driver walks in with the normal walking animation and footsteps instead of gliding.
- Build 172: Day 4 transformation: extra Chinese words + palms in the bathroom, kitchen, beside the TV, Atuk's corner and the trash lane.
- Build 173: kitchen words moved off the store room door onto the plain back wall.
- Build 174: compressed 3 big audio files (ending song, chant, truck pass); sfx folder 4.1 MB -> 3.5 MB.
- Build 175: game.js split into 13 parts (core, shop, people, world, fx, story, cine, day1, controls, bridge, look, start, dev); game.js is now only the loader. BUILD lives in game.js. Same behaviour; all 24 dev scenes + Day 5 run matched the old version.
- Build 176: day4.js split into 5 parts (day4_red, day4_flash, day4_news, day4_run, day4_find); day4.js is now the loader. Same behaviour; Day 4 states and scenes matched the old version.
- Build 177: fixed walking through walls while locked in the shop on Day 4 (the CCTV footage left no-clip on until the run home); the front door of the house is now solid whenever it is shut (you could walk back in through a closed door).
- Build 178: landscape title screen after the first tap (cover art, TAP TO BEGIN, title theme sfx/title_theme.mp3 fades in); the next tap starts the game. ?skiptitle or ?day2-5 skips it for testing.
- Build 179: settings gear on the title screens; one Quality choice (Auto / High / Low) with a live 'Now: resolution, effects' line and an Add to Home screen hint (How? opens the steps). The Quality buttons moved off the title card into the panel.
- Build 180: the settings gear is on the landscape title only (not on the first title card).
- Build 181: dread.js, quiet 'look away, look back' moments on the night shifts: Day 2 (TV switches on, a stool pulled out), Day 3 (a customer turns to watch you, a figure in the street, another stool). They only fire while you look the other way and are never during a cutscene; ?dreadfast shortens the waits for testing.
- Build 182: removed the street figure from dread.js (the game already has the random shadow figure); Day 3 keeps the customer turning and a stool.
- Build 183 (202611300560): night lighting for kitchen, bathroom, store room and lane — weaker cooler kitchen light and dimmer general glow in side rooms on scary nights (Day 2-4).
- Build 184 (202611300570): removed the ambient red heartbeat tint on Day 3 and the mild red tint on Day 4 shop scenes (fire / run / climax reds kept).
- Build 185 (202611300580): two story-fitting dread sounds — far-off crash echo (Day 2) and a customer humming that stops when you look (Day 3).
- Build 186 (202611300590): sound clean-up — removed robotic/monster/zombie/gore/demon-laugh sounds that did not fit the story; Day 4 chase now uses breathing, moaning and footsteps; Day 3 door scene uses breath + crying instead of a growl.
- Build 187 (202611300600): shadow figure gets 4 new places (kitchen doorway, street window, bathroom corridor, right behind you); never the same place twice in a row; never in the first minute of a day.
- Build 188 (202611300610): Day 5 opens with three recap lines on black (the crash, seven dead, 'You did.') before the day card.
- Build 189 (202611300620): talking bubble — subtitle floats over the speaker's head (name tag + line, tail pointing at them); falls back to the bottom box for your own lines, narration and speakers who are off-screen.
- Build 190 (202611300630): new title theme — deep monk-style prayer chant climbing low to high, turning wrong, cut dead, one whisper and a low bell (wordless, synthesized; swap for a real recording if one is licensed).
- Build 191 (202611300640): removed the talking bubble (it covered faces in close-ups); back to the bottom subtitle box.
- Build 192 (202611300650): fixed the Day 1-5 title cards being hidden behind the wake-up eyelids (card layer raised).
- Build 193 (202611300660): day cards now show a short loading line then wait for a tap ('TAP TO CONTINUE'); ?notap skips the tap for test runs.
- Build 194 (202611300670): side rooms at night — one small warm pocket of light, near-black corners, shop tubes barely reach in (kitchen, store room, lane, bathroom corridor; Day 2-4 nights). Revert this build if it is too dark.
- Build 195 (202611300680): objective marker toned down — floor ring thinner/dimmer, yellow triangle smaller/softer (world.js wpTick). Revert if too hard to see.
- Build 196 (202611300690): Day 4 — red cast removed (lights, fog, smoke pulled toward grey, red screen glow off, Day 5 gets originals back); more blood on walls/floor; paper amulets stuck on every wall and scattered on the floor (day4.js tick, day4_red.js buildRed). Revert if too busy.
- Build 197 (202611300700): Day 4 amulets/blood cut to about 40% and drawn as 9 instanced meshes (was ~170 separate meshes) — less busy, less lag.
- Build 198 (202611300710): removed the 30 fps cap (frame loop now skips only frames <14 ms, so up to ~60 fps; 90/120 Hz screens run at 60). Auto-quality unchanged. Revert to raw<30 if phones run hot.
- Build 199 (202611300720): Day 4 one lighting look — sky/fog/ambient fully neutral and dark in every part (no orange dusk fog in the crowbar part), tube light capped at 70% so it never blows out white (flash spikes still pass). Revert (fx.js applyLights cap + day4.js block) if worse.
- Build 200 (202611300730): Day 4 search is dark with no fire — flames and fire light off all Day 4, room lights ~off in the search (d4_find/atuk/driver), your torch comes on by itself with a small torch button to switch it off/on (fx.js applyLights cap, day4.js tick). Revert if too dark.
- Build 201 (202611300740): Day 2 blackout hiding scene — after the store room door opens, 'Something is in the shop. Hide under the table': you crawl under the table (torch off), the black figure walks in and stops beside it. Stay still and it leaves; touch the screen while it is close and it bends down and finds you (sting, back to the store room door). Third try it always passes. Then on to the fuse box. (close.js hide(); G.d2hide for testing.)
- Build 202 (202611300750): Day 2 blackout is now free-roam hide and seek (replaces the fixed hiding scene). After the store room door opens the black figure lurks around the shop and only goes by sight (in front of it, close, ~0.6s). Hop between 3 tables (marker follows) to the fuse box; near a table a Hide button puts you under it (eye low, free look, Go out button); every ~10-17s it comes to check your table and stands beside it ~3s. Caught: lunge + sting, back to the store room door; after 3 catches it cannot see you. (close.js stealth*, G.d2stealth for testing.)
- Build 203 (202611300760): hide-and-seek fixes — the figure walks facing forward (it was moonwalking: its front is +z), its sight cone now matches the way it faces, and it cannot see through walls (kitchen / store room are safe).
- Build 204 (202611300770): middle table moved from x -1.7 to -0.7 so the shop is less cramped; its two seats, customers' walk-in route, serve spots, cups, Day 3 stains, Day 2 hide-and-seek table, Day 4 flashback + search and Day 5 goodbye all moved with it.
- Build 205 (202611300780): Day 2 blackout - fuse box is open right away once the figure appears; hiding under tables is optional (no more three checkpoints).
- Build 206 (202611300790): Day 2 hide-and-seek - the wipe table by the counter is now a hiding spot too (4 tables).
- Build 207 (202611300800): Day 2 blackout - the boy now mutters in the dark (hide, figure checking the table, it leaves, it is turning, idle lines).
- Build 208 (202611300810): Day 2 blackout - the boy speaks when the power cuts (calls for Atuk) and when the lights come back (thank god, just the pipes).
- Build 209 (202611300820): Day 2 blackout - after the mop the lights go, he says 'What happened?' and the torch search plays by itself (store room, torch, door slams); next step is Open the door.
- Build 210 (202611300830): Day 2 blackout - torch search is manual again (walk to the store room yourself); he still says 'What happened?' when the lights go.
- Build 211 (202611300840): Day 2 blackout lines trimmed - only 'What happened...?' added, then Atuk keeps a torch in the store room; breaker lines back to original.
- Build 213 (202611300860): Day 2 - back to blackout + hide-and-seek right after the mop (undid the move to the end).
- Build 214 (202611300870): shrine on the back wall of the shop (shrine.js): red cabinet, 福 plaque, incense, red electric candles, oranges; its red glow follows the shop power.
- Build 215 (202611300880): shrine - incense pot, candles and oranges moved onto a deeper shelf in front of the cabinet (they were hidden inside it).
- Build 216 (202611300890): shrine - incense bundle of 7 sticks with 3 light wisps of smoke (smoke hidden in lite mode, fades in the dark).
- Build 217 (202611300900): small shrine hung on the pillar outside the shop (left of the door), with a soft red glow sprite (no extra light). Indoor shrine kept.
- Build 218 (202611300910): warm-up step at game start ('Preparing the kopitiam...'): compiles every material, uploads textures and renders five views (shop, street, kitchen, store room, back) once so nothing freezes the first time it appears.
- Build 219 (202611300920): iPhone sound fix - iOS Safari ignores audio.volume, so the quiet title ambience looped at full volume forever. Added __aud (core.js): uses the Web Audio gain on iOS, skips the title tracks when no quiet play is possible; day 5 song fades through it too.
- Build 220 (202611300930): hidden fps counter (fps.js). Add ?fps to the link to switch it on (?fps=0 to switch off); tap it for average and lowest fps per scene.
- Build 221 (202611300940): warm-up now also prepares the house across the road (outside, living room, bedroom) so passing by it does not stutter.
- Build 222 (202611300950): subtitles in plain English - Malay words (masuk, balik dulu, faham, jangan buka, tolong, maaf, customer chatter, news line etc.) replaced; Atuk, cucu, Mak Cik and food/drink names kept.
- Build 223 (202611300960): customers say each chatter line once only (6 lines each, no repeats); the Wipe the table chore moved from the empty front table to Raj's table (Days 1-3), camera and stain moved with it.
- Build 224 (202611300970): Wipe the table chore back at the front table (Days 1-3); chatter once-only kept; Day 2 closing 'clear the cups' now collects the last two cups at Raj's table (T1) instead of the empty front table.
- Build 225 (202611300980): Day 1-3 closing mop path moved away from the tables (z 0.9 -> 1.9, shorter run) so the mop no longer overlaps the table.
- Build 226 (202611300990): closing chores more manual - mop by swiping left/right (progress bar, mop sways with finger), cups by walking to each table and tapping every cup (gold rings show where); touches go to the chore while it runs.
- Build 228 (202611301010): reverted Build 227 (phone smoothness defaults) - no visible difference; back to full-res start, edge smoothing on, auto step-down 1.8s.
- Build 229 (202611301020): laptop/PC mode (mouse + keyboard detected): no joystick, WASD move, mouse look (click to lock, Esc to free), E or click to interact, interact button becomes a plain '[E] label' text; phones unchanged. Add ?touch to force phone controls.
- Build 230 (202611301030): new subtitle look - serif, soft dark strip, 'Speaker: line' on one row, teal drink names, small arrow on spoken lines; narration grey italic.
- Build 231 (202611301040): explore.html - free explore page (shop, street, house; no story, clock or objectives; starts outside the shop at dusk, lights on, shutter and house door open).
- Build 232 (202611301050): photo-style textures (wall plaster, kopitiam mosaic floor, wet road) from small 512px jpgs in tex/, applied by tex.js onto shop+house walls/floors and the road. No extra effects or draw calls. Off with ?notex or localStorage.lo_tex='0'.
- Build 233 (202611301100): more photo textures - glazed green tile on the shop dado, rusty roll shutters, old wood on tables/doors/counter/TV unit (tex/tile.jpg, shutter.jpg, wood.jpg, still tiny 512px). Off with ?notex.
- Build 234 (202611301110): street walls (peeling plaster + mould added on top of the old colours and windows, no extra objects), stained ceiling panels, worn kaki-lima floor outside the shops, mossy roof tiles (tex/wallout.jpg, ceil.jpg, kaki.jpg, roof.jpg). Off with ?notex.
- Build 235 (202611301120): house walls + ceiling cleaner — new cream plaster (tex/wallclean.jpg) and light ceiling panels (tex/ceilclean.jpg), house ceiling lit brighter; shop unchanged.
- Build 236 (202611301130): kitchen is 2 m deeper (7.5 x 5 m) — back wall, counters, stove, shelf, chore spots, cutscene cameras, decals, collision and NPC zone all moved back by 2 m; shop, store room, bathroom, alley unchanged.
- Build 237 (202611301140): real kopitiam furniture — round marble-top tables on iron pedestals, moulded red stools; same spots, same stool objects, collision slightly smaller.
- Build 238 (202611301150): stools redrawn as round red-seat stools on four splayed legs with a ring.
- Build 239 (202611301200): kitchen objects — kopi machine, steel sink with tap, cups on saucers, glasses, kettle, jars, plates (replaces two grey blocks).
- Build 240 (202611301210): every cup (dirty cups on tables, served drinks, hatch cup, Day 3 moving cup) is now a proper cup on a saucer with a handle (ZS.mkCupG). First-person hand cup unchanged.
- Build 241 (202611301220): price board (Gemini chalkboard, tex/boardraw.jpg) and shopfront sign (Gemini red signboard, tex/signraw.jpg) with sharp text drawn on top; off with ?notex.
- Build 242 (202611301230): shop walls and street buildings use the clean plaster (smooth, light marks); kitchen, store room, bathroom, hall stay dirty.
- Build 243 (202611301240): street upper floors use a real louvre window with open shutters (tinted per building, tex/facewin.jpg) and a plain plaster parapet band (tex/parapet.jpg); old white window trims hidden. Off with ?notex.
- Build 244 (202611301250): panelled wood door (all door leaves), floral fabric on the house sofa, real family photo in one house frame, neighbour signs use pink/green/blue strips with drawn names (tex/doorpanel, fabric, family, sign_*.jpg). Bathroom unchanged. Off with ?notex.
- Build 245 (202611301300): vignette on the grade; from Day 2 the shop gets yellow talismans, corner cobwebs and joss paper on the floor (dressing.js, dims with shop power). No hanging rope strings. Off with ?nodress.
- Build 246 (202611301310): bathroom toilet + sink rebuilt with curved porcelain shapes and a proper tap; PC-only look (pc.js): HDR render with 4x MSAA at 1.5x resolution, bloom on lamps, filmic tone mapping, grade, vignette, grain. Phones unchanged. Off with ?pc=0, force with ?pc=1.
- Build 247 (202611301320): back-wall altar rebuilt as a real 3D altar (table, plinth, cabinet with recessed plaque, pagoda roof, lantern, incense pot, red lamps, oranges), carved frame/wood/plaque cut from a Gemini photo (tex/altar.jpg); glow, smoke and blackout dimming kept.
- Build 248 (202611301330): rear-room wall pieces (store room, kitchen doors, back door) now get the wall textures; every wall piece is mapped by its place in the world so pieces over doors/hatches show plaster, not the tile band; kitchen and store room use the clean plaster (hall and bathroom stay dirty). Off with ?notex.
- Build 249 (202611301340): real Gemini bloody handprints + 救命 pictures used for Day 4 red-shop wall decals (other phrases stay drawn text) and for the Day 3 bathroom overflow (handprint on mirror, 救命 on east wall); images preloaded, vector fallback kept.
- Build 250 (202611301350): Gemini counter (front/top wood, register + biscuit jar cut-outs) and real painted drinks-menu board on back wall (tex.js).
- Build 251 (202611301400): register + biscuit jar rebuilt as real 3D pieces (was flat cut-out); counter top edge uses wood texture.
- Build 252 (202611301410): Gemini kitchen stove (tiled splashback + wok) on cooker cabinet with steel front, marble table tops, scuffed dirt on stool seats; removed the two yellow talismans beside the altar and the white price-list notice on the west wall.
- Build 253 (202611301415): removed no-smoking and ICE COLD notices on the west wall.
- Build 254 (202611301425): stove rebuilt as real 3D cooker (box + burners + 3D wok, splashback flat on wall) instead of a flat card; ceiling rail pulled 4cm off the walls to stop z-fighting strip at the wall top.
- Build 255 (202611301440): drinks fridge added (west wall, collision), ceiling fan rebuilt (shaped rusty blades, hub, dome, rod), TV glass sheen + standby LED, bathroom stained cement floor + painted rusty stall partition.
- Build 256 (202612041640): new ceilings from user pictures — tex/ceil_shop.jpg (kopitiam, kitchen, store room; mirrored repeat, color d0d0d0) and tex/ceil_home.jpg (house). Old ceil.jpg/ceilclean.jpg kept as fallback.
- Build 257 (202612041700): street from user pictures — photo shop lots (upper storey + ground floor, neighbours only), road with centre line + drain, rain-tree and street-lamp cutout sprites (dimmed by ZS.TIME), five-foot-way mosaic floor. Hides old clutter boxes on the neighbour upper floors.
- Build 258 (202612041720): trees + street lamps are now fixed crossed planes (3 for trees, 2 for lamps) instead of camera-facing sprites; edge colours cleaned (no white speckle).
- Build 259 (202612041815): street decluttered — removed walkway plants, parked motorbikes, rubbish bags, crates, cardboard boxes and bottles (world.js, look.js).
- Build 260 (202612041850): kitchen filled — exhaust hood + duct over stove, pan rail over counter, steel pot rack on west wall (AABB, clear of store-room door and bin corner), one gas cylinder in the counter/stove gap.
- Build 261 (202612041905): house ceiling lights are now Malaysian batten tube lights (flat on ceiling, cool-white glow) instead of hanging bulbs (world.js).
- Build 262 (202612041915): door handle now on the opening edge from both sides (outside face of each door leaf uses a mirrored panel texture) (tex.js).
- Build 263 (202612041930): house floors — cream ceramic tiles in living room + back hall, dark wood planks in the bedroom (Atuk's room unchanged) (tex.js, tex/floor_tile.jpg, tex/floor_wood.jpg).
- Build 264 (202612041945): house dressing — slow-turning ceiling fan in living room, shoe rack by front door, bedroom wardrobe, food cover + thermos on dining table (tex.js; rack + wardrobe have collision).
- Build 265 (202612041955): removed the street tree at x=14 whose crown poked through the front wall into the bedroom (tex.js).
- Build 266 (202612042020): night sky dome (tex/sky_night.jpg: town glow, clouds, stars, crescent moon, night only) + removed the pasted paper notice from the street-lamp pole picture (tex.js, tex/st_lamp.png).
  (Build 266 also hides the flat pale 'lit window' rectangle on the house front, the glowing square sticker.)
- Build 267 (202612042035): street walk limit cut from 24.5 m to 14 m each way (world.js ZONES); street ends fade into thick dark mist (tex.js fog ramp). DESIGN NOTE (Xavier): this is a confined horror game, NOT open world — keep spaces tight, no extra roaming room.
- Build 268 (202612042050): parked cars are proper sedans (extruded profile, glass cabin, roof, wheel arches, lights, bumpers) instead of stacked boxes (world.js).
- Build 269 (202612042110): removed the white eye-shine dots from all people (people.js).
- Build 270 (202612042215): indoor distance darkness (shop, kitchen, house): fog goes near-black so far corners sink into the dark and brighten as you walk toward them, plus a faint warm glow around the player. Streets unchanged. Off during Day 4/5 scripted fog. ?nodark turns it off (tex.js).
- Build 271 (202612042240): indoor darkness made even everywhere inside (no light change near walls or at the shop/kitchen doorway); stronger, wider glow around the player.
- Build 272 (202612042300): lighter indoor darkness; removed the extra light that followed the player (suspected cause of fps drop to ~13 in the shop).
- Build 273 (202612050650): Day 2 blackout store-room door now locks only once: first try is stuck (crying outside), second try opens (close.js).
- Build 274 (202612051420): kitchen cabinets (wood doors with handles, white counter top) and a proper fridge replace the grey blocks (tex.js, block 'KITCHEN_FURN'). Wall grime, bin and warm light pool were dropped.
- Build 275 (202612051615): far-side shoplots rebuilt with real shape: front wall with windows set back (arched on the green/yellow ones, square on the cream/blue ones), pillars, floor bands, cornice and stepped top, a balcony that sticks out (green, blue, yellow), framed roller shutter. Surfaces are crops of four Gemini shophouse photos (tex/fz_*.jpg) on tinted wallout plaster. Each building is merged into 5 meshes for fps. ?nofz turns it off (tex.js, block 'FAR_SHOPLOTS'). Gaps between buildings, awnings and house are unchanged.
- Build 276 (202612051650): fixed grey flicker on the house west wall top (ceiling slab was overlapping the wall, tex.js) and the sky slit between the photo shophouses and the cafe building (upper-floor photo planes cropped to their solid area, tex.js).
- Build 277 (202612051700): dusk sky replaced: calm slate-blue sky with warm horizon haze and soft clouds instead of the pink/purple blob; dusk fog and ambient light are less orange/pink (tex.js block 'dusk sky', fx.js SKY.dusk). Day and night skies unchanged.
- Build 278 (202612051715): moodier look: grey overcast day sky with thicker grey fog and dimmer light (replaces the blue sky and white circle), film-style tone mapping, slightly dirty whites, and a lower ambient light indoors so the shop/kitchen/house corners fall into shadow (tex.js blocks 'day sky' and 'grade', fx.js SKY.day). ?nograde turns the grade off.
- Build 279 (202612052310): Day 4 news: the player now clearly works out the truth after the news (4 short lines: the crash, the blackout was the crash, the smoke smell and stopped clock, everyone is gone and I am in a hospital bed) instead of one line (day4_news.js).
- Build 280 (202612052350): subtitles rewritten in formal English (no 'ah/eh/go go', fixed broken grammar, leftover Malay words replaced) across Days 1-5 and the story lines; story is unchanged.
- Build 281 (202612060015): back lane / trash area was almost pitch black at night because the lane lamp was only a glow sprite; it now has a real warm light (close.js, flickers with the lamp).
- Build 282 (202612061230): the shop and the home are now two separate places (new places.js). Only one place is drawn at a time (less for the phone to draw) and the shop is never seen from the home or the house from the shop. Static pieces of the shop side and of the house get a camera layer; the lights, road, sky, people and anything built later stay shared, so every story script is unchanged. The merged thick-wall meshes (look.js) are cut in two at z 9.5. In Day 1, Day 2 and free explore, walking to the end of the shop street (z>9.5) or the end of the home lane (z<12) fades to black for a moment and puts you in the other place (home lane z 12.7, shop front z 7.2); the road between is no longer walkable in those states (ZONES street z end 9.6 + a home-lane zone). Cutscenes and Days 3-5 keep the continuous road and the place just swaps at z 10.5. Tapping uses the same layers (controls.js ray.layers). To switch the jump off, make jumpMode() in places.js return false. Not done yet: Days 3-5 street scenes still walk the full road.
- Build 283 (202612061330): places.js now has a placeholder motorbike parked at the shop front (-2.2,8.2) and at the home lane (3.4,12.3). Tap it ("Ride home" / "Ride to the shop") in Day 1, Day 2 and free explore: fade + engine sound, then you stand at the other place (doorstep or shop front). Waypoint ring points at the bike when the goal is in the other place (ZS.wpFix, used in world.js wpTick). Edge-walk jump still works. Xavier chose to KEEP the buildings, trees and cars across the street (no mountains). I built mountains in a test and removed them. TODO: Xavier will upload a .glb motorbike: add a GLTFLoader (three.module.min.js has none) and replace makeBike() in places.js.
- Build 284 (202612061345): across the road from the shop is now one unbroken row of plain grey shop lots (places.js lots(), one long box with a repeating canvas facade, shop place only). The old buildings, trees and poles there show only from home. Cars stay. Mountains stay dropped.
- Build 285 (202612061410): Xavier's real motorbike is in. models/bike.glb (his 9.4 MB file shrunk to 0.5 MB: 4096 textures to 1024/512 jpeg, mesh simplified to ~12k tris, meshopt). gltf-loader.js is GLTFLoader + MeshoptDecoder bundled from three r160 (imports ./three.module.min.js). places.js loadBikeModel() swaps it in for the placeholder shapes (kept as fallback). Length set by BIKE_LEN=2.0. Original file is not in the repo.
- Build 286 (202612061425): walking to the end of the road no longer travels between the shop and home (Xavier asked). The ends are walls. The bike is the only way in Day 1, Day 2 and free explore. The old jump() in places.js is no longer called.
- Build 287 (202612061450): shop side cleaned up (Xavier picked option B). In the shop place the old neighbour shops and the coloured upper floors are hidden or cut away (places.js tidy()), and plain grey lots stand in their place: beside the kopitiam and as grey floors above it (lots(), lotBox()). The kopitiam keeps its colour. Home side unchanged.
- Build 288 (202612061520): shop side back to the old coloured style (Xavier did not like the grey lots beside and above the kopitiam: they looked like they floated). Fix: the coloured upper floors were half a lot (5 m) off from the shops under them, so places.js align() slides them +5 m, and the dark ceiling now runs the whole row. The grey row across the road stays. The grey-lots-beside/above code (tidy) was removed.
- Build 289 (202612061545): the thin dark ceiling sheet above the shop signboards is replaced by a thick cream beam with two thin trim lines (places.js beam(), option D picked by Xavier). The old sheet is hidden, not deleted.
- Build 290 (202612061610): the home side is now a Malaysian terrace-house neighbourhood (taman): rows of two-storey pastel houses with red-tile roofs, car porches, gates and drains, a side street with a junction, street lamps, power poles with wires and street trees (places.js taman(), home place only, layer 2). Built from one row() helper, about 12 meshes.
- Build 291 (202612061640): the red parked car (x -6, z 12.2) is replaced by Xavier's blue Perodua Bezza (models/car.glb, his 8.7 MB file shrunk to 0.5 MB: 1024/512 textures, about 12k tris, meshopt). places.js loadCarModel() hides the old car parts and adds the model; CAR_LEN=4.4, CAR_FLIP=0 (nose faces +x like the old car). The white, blue and yellow cars are unchanged. Original file is not in the repo.
- Build 292 (202612061710): alive shop in FREE EXPLORE only (new life.js, after places in PARTS). 2-3 customers sit inside; every 7-14 s one more walks in from the street through the open front (path DOOR + QROUTE) and sits; sitters leave after 35-70 s (only if 2+ are sitting) and walk out to the street. Atuk stands at the counter. Uses the story's own CROWD people and HOME seats. Inert in Days 1-5: the story scripts place the customers (showCrowd/HOME/pose) and life.js never touches them. To turn off: remove 'life' from PARTS in game.js. Not done: fewer customers in the story days (scripts need all five seated).
- Build 293 (202612061748): kitchen remap. The steel prep table is now in the middle of the kitchen (x 1.25, z -6.3) with the sugar jar (moved in from the dining area; the sugar chore now happens here), a Milo tin, an ice bucket with cubes, a toaster, a bread bag and a plate. New tea machine on the back counter (x 1.75) for teh. mkDrink now has stations (ST in day1.js): kopi machine, tea machine (teh tarik), prep table (Milo ais). New ice step (cubes drop into the glass; the served glass shows ice) and new roti bakar step (bread into the toaster, slot glows, toast on the plate with butter; served on a plate next to the cup). DRINKS flags: st ('teh'/'tab'), ice, toast. Mak Cik: teh at the tea machine. Ah Seng: kopi susu AND roti bakar. Mei Ling: Milo ais with ice. Day 3 uses the same flags (G.stOf in bridge.js). Story lines unchanged.
- Plan talked about (NOT built): regulars walk in one by one, order at a kitchen hatch, you make it and deliver; Day 1 = 3 regulars, Day 2 = 2 (one missing), Day 3 = busy; one "wrong thing" per day (warm cup on an empty table, backwards clock, ...). Story: Day 1 normal, Day 2 a bit scary, Day 3 scary, Day 4 the customer who died in the crash (blackout link), Day 5 goodbye.
- Build 294 (202612061815): NEW DAY 1 MORNING (only this part changed). No three-knock scene at the shutter any more: you say you are here, the first customer asks if you are open, Atuk talks the rules (shutter at six, nobody after dark, kopi for everyone) and lifts the shutter. Only 2 customers wait outside (Ah Seng, Mak Cik); they walk to a new KITCHEN HATCH (serving window in the z -4 wall, built in shop.js). Chore order: sugar (kitchen table), wipe table, get kopi powder, refill machine, TAKE ORDER at the hatch for each customer (order line, ORDERS notebook card top-left fills in e.g. "Ah Seng: kopi susu + roti bakar", you say "Coming right up", they walk to their seat), then make + serve each. Making a drink now needs taps (round button): Scoop 1 of 2, Scoop 2 of 2, Pour hot water / Add cold water, Add ice; toast has its own step. The finished drink goes on a TRAY that rides in front of the camera; it is set down at the table and the notebook line is struck out. Day 3 uses the same make/serve code (so it has the taps and tray too). Evening of Day 1: all 5 regulars are placed at their seats (the other 3 'came during the day'). Atuk's night rule line no longer says 'same as this morning'. Chatter ignores hidden customers. Days 2, 4, 5 untouched.
- Build 295 (202612061818): kitchen tidy. The pan rail moved right (x .95) and up (y 2.28, pans y 1.83) so it no longer crowds the jar shelf; the tea machine now stands right beside the kopi machine (x -.95; ST.teh in day1.js moved with it). Day 1 evening: Atuk now says to open the shop at seven tomorrow and that he will NOT be around for the next two days (short holiday, you run the shop alone). NOTE: Day 2 and Day 3 scripts still have Atuk on screen (e.g. day2.js 184, day3.js 365 night rules); they have not been changed yet.
- Build 296 (202612061844): NEW DAY 2. Atuk is on holiday: the shop is CLOSED when you arrive (shutter down). Walk to the front (d2_go), you talk to yourself, then lift the shutter yourself (new 'd2_open' branch in story.js shutterAct), go inside (d2_in), self-talk, then the 4 kitchen chores (Atuk lines turned into YOU lines). Then the 5 regulars walk in ONE BY ONE (order Ah Seng, Mak Cik, Raj, Pak Hassan, Mei Ling), each: take order at the hatch (takeOrder now walks them in from the door), make (taps + tray), serve, then a scare: 1 radio (+tap starts running), 2 bathroom tap/mirror/crack (old scene without Atuk), 3 an unmade hot cup on the hatch counter, 4 flicker + dark figure behind the hatch window, 5 all five face the wall. Evening: Atuk phones the shop (landline appears on the hatch counter; walk to it), repeats the three-knocks rule over the phone, line goes dead, then close-up as before. DRINKS now have ci/hx/ord/note for all 5 (day1.js); seatWalk uses a per-seat route table SVIA. Old Day 2 scenes (greet, radioScene, bathScene, atukDay, atukRule) were removed/rewritten in day2.js. dev.js s2_* jump points still use the old states and may not match. Day 3 still has Atuk in the shop (not changed yet).
- Build 297 (202612061849): hatch/menu board flicker fixed. The wall stain overlays sat at z -3.93, the same plane as the hatch frame front, so they z-fought. Moved them to z -3.94 (look.js). Hatch itself unchanged.
- Build 298 (202612061910): NEW DAY 3. Atuk is gone from Day 3 (no rules, no TV talk). You lift the shutter yourself (d3_open), smoke in the kitchen and the red bathroom stay, then wipe soot, swap the gas tank, and the 5 regulars come one by one at the hatch (order, make, serve) in the order Mak Cik, Raj, Ah Seng, Pak Hassan, Mei Ling. Each serve has a wrong thing: wet cold hand, Raj orders twice with one shoe, frozen watch 5:48, Pak Hassan asks where Atuk is, TV turns on with the lorry news. Then a 6th slip on the pad in your handwriting (table 6), you make it, the cup is empty. Evening: phone call is only static and a whisper. Home: nobody opens the door. Bridge now exports padAdd/padDone.
