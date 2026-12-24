# Changelog

## 3.64.9 — GitHub edition
Clone Venerator faction, new turrets and military buildings for all four factions, faction flags and councils, Trade Federation droid buildings, bounty hunters and a guided tutorial. Every version since 3.62.31 is listed in `imperial.dominion/CHANGELOG.md`.

## 3.62.31 — GitHub edition
Faction update: Trade Federation and Rebel Alliance megaship classes with their own troops, aircraft, buildings, portraits and Request Assistance tiers; droid pilot voice; per-faction squad voice clips. Contains temporary diagnostic overlays and known issues; see the README.

## 3.55.3 — GitHub edition
(Version bump only.)

## 3.55.1 — GitHub edition
(Version bump only.)

## 3.54.5 — GitHub edition
(Version bump only.)

## 3.54.3 — GitHub edition
(No change to the GitHub edition files besides the version.)

## 3.54.1 — GitHub edition
(The GitHub edition keeps the game's own music; the new tracks are in the full edition only. Only the diagnostic dump changed here.)

## 3.53.3 — GitHub edition
Banner emblems re-centred: the star and octagon now sit in the middle of the flag cloth (they had drifted low and sideways), on every banner and on the wall emblems.

## 3.53.1 — GitHub edition
New Imperial restyles: the Corporate Office becomes the Imperial Commerce Tower (dark spire, glowing slit windows, emblem crown, a forecourt with three parked landspeeders and banners). The three vanilla barracks (Militia Barracks, Quonset Barracks, Barracks) are now Imperial barracks with a red band, wall emblem over the door and flanking banners. The banner uses an original star-on-octagon emblem, not the Imperial insignia.

## 3.52.3 — GitHub edition
Collect building text now also dumps the walker table rows and the full mesh tree (names, positions, sizes) of any AT-AT and AT-ST on the map, so the bodies can be rebuilt to match the reference models.

## 3.52.1 — GitHub edition
Walkers: the vanilla AT-AT and AT-ST body, leg and hull meshes are recoloured to Imperial white at runtime (the panel detail is kept), and the squad-panel walker icon is lightened to match. Only walker meshes are changed. Not verified in game.

## 3.51.1 — GitHub edition
Squad-panel portraits now match the new models: medics show the red helmet stripe and red shoulder plate with the ring symbol, machine gunners the black shoulder pad, the Drop Leader the orange shoulder pad. Other roles keep the standard stormtrooper portrait. Recruit previews follow the role too.

## 3.50.1 — GitHub edition
TIE Fighter screech now built from your supplied tie-fighter recording: variant 0 is the full clip (about 5.5 s), variants 1 and 2 are slightly higher and lower pitched, and shortened.

## 3.49.3 — GitHub edition
Kestrel pilot radio lines (vo_kestrel_*) restored to your original recordings. The darker treatment from 3.47 is removed.

## 3.49.1 — GitHub edition
TIE Fighter screech: all three variants are now about 7 semitones deeper and roughly twice as long (about 3 s), with a low rumble and a spacey echo tail.

## 3.48.1 — GitHub edition
Voices: standard troopers (m1-m3) are back to your plain recordings. The deeper vox/radio treatment (deep, static, key-up click) now applies to the Drop Leader only, built from the same trooper clips, and the leader's It's-them line for engage and suppressing. New trooper-medic-coming.wav (Medic on the way!) plays for every standard trooper's medcoming line. The trooper medic and treat calls use the original Medic recording again.

## 3.47.1 — GitHub edition
Pilot voice (the aircraft radio lines, vo_kestrel_*): all 14 clips are now about 3 semitones deeper and slower, with a darker top end and a hollow helmet resonance. Loudness is matched to the old clips.

## 3.46.3 — GitHub edition
Trooper medic line replaced with your new "Medic on the way!" recording, with the same vox/radio treatment.

## 3.46.1 — GitHub edition
Trooper voice: your trooper recordings now run through a vox/radio chain: about 2.6 semitones deeper and slower, heavier low end, narrow radio band, steady static bed, a key-up click at the start and a squelch click and static tail at the end. The unprocessed originals are not in the mod.

## 3.45.3 — GitHub edition
Drop Leader voice: robotic stand-in withdrawn (it did not sound human). Leader lines use your real recordings again; the suppressing line now uses its-them.mp3 like engage.

## 3.45.1 — GitHub edition
Drop Leader voice: all 82 leader (m4) lines now use a synthesised robotic stand-in (files leader-bot-*.wav). Engage and suppressing both say "It's them! Blast them!". The original recordings stay in the folder; point the manifest back at them to revert.


## 3.44.1 — GitHub edition

Medical symbol: the red cross is replaced everywhere by a ring and stylised cross variant (supplied design) on the Field Medical, Medical Centre and Hospital (all walls and roof) and on the medic Dropnaut's chest and backpack, to avoid the protected red cross emblem.

## 3.43.1 — GitHub edition

Drop Leader look: the Drop Leader keeps the stormtrooper skin and wears a large orange shoulder pad with a black underlay and collar plate, added by script like the medic and gunner looks.

## 3.42.3 — GitHub edition

The black shoulder pad is now worn only by machine gunners (the gunner role), not every Dropnaut. It is added by script like the medic look.

## 3.42.1 — GitHub edition

Medical symbol: the Field Medical, Medical Centre and Hospital now carry a red-ringed white disc with a bold red cross on every wall and the roof. Medic Dropnauts get a red helmet stripe, a red shoulder plate and the same symbol on the chest and backpack. All Dropnaut stormtroopers now wear a black shoulder pad. The medic look is added by script, so it needs code allowed.

## 3.41.5 — GitHub edition

Drop Leader voice: the one squad event the leader had no line for (capturing a point) now uses one of the four supplied leader recordings. Every other leader event already used them.

## 3.41.3 — GitHub edition

Serial names: Dropnauts and Imperial reinforcement troopers get Star Wars style serial names (UKM-974, RR-666, AM-760, CR561) instead of ordinary names. The same name is used everywhere the crew member appears. Collect building text also dumps the walker icon elements so the AT-ST and AT-AT pictures can be fixed.

## 3.41.1 — GitHub edition

Motor Pool: the garage opening moved to the front face where vehicles drive out and is now a three-bay front, with the parked truck in the middle bay. Collect building text also dumps the walker paint and material data, for making the AT-AT and AT-ST white.

## 3.40.3 — GitHub edition

Trooper voices: every squad line that used to be silent (grenades, lased, wounded, secure, garrison, last magazine and others, 20 events) now plays one of the supplied male trooper recordings, matched to the situation. Contact-style lines play in combat, and garrison, secure and stand-down lines play when it is quiet.

## 3.40.1 — GitHub edition

Academy gets two tall red banners flanking its columned front. Police Station is now the Imperial Security Post and Government Office is now the Imperial Governor's Office, both restyled with banners. The banner emblem is an original five-point star on a dark octagon, not the Imperial insignia.

## 3.39.11 — GitHub edition

Save and load: Imperial reinforcements now survive a save/load. The mod remembers who was on the field (survivors only) and the time left, and puts them back at the base after loading, with no extra charge. They still get picked up by a shuttle when their time runs out. Loading a save from before the call, or after the time ran out, brings nothing back. The drop ship itself is not restored; the troops simply appear at the base.

## 3.39.9 — GitHub edition

Outer Rim starport pad: the founding landing pad's H marking is repainted in a neutral Star Wars style (hex docking bay, teal chevrons, amber hazard dashes, bold H) instead of the stock helipad. It paints over that tile of the game's own decal texture at runtime, so it needs code allowed.

## 3.39.7 — GitHub edition

Your own Imperial shuttle (Kestrel) now gets the same dark cabin opening behind its rear ramp as the troop shuttle, shown whenever the ramp is lowered.

## 3.39.5 — GitHub edition

Troop shuttle: learns where the game's own ship actually sets down (pad centre and heading) and lands the troop shuttle exactly there, instead of using the approximate landing-zone centre. Falls back to the old estimate until your own ship has landed once on the site.

## 3.39.3 — GitHub edition

Collect building text now exports the pad decal texture at half size with the pad's UV layout, so the H pad can be restyled.

## 3.39.1 — GitHub edition

Imperial Military Academy: the Academy is restyled as a three-storey Imperial hall that keeps its front columns, with a red band, a stepped roof tower, antenna and dish.

## 3.38.9 — GitHub edition

Collect building text also dumps Parasol Table town-prop data and what nearby colonists are doing, to find out why colonists do not sit at the tables.

## 3.38.7 — GitHub edition

Troop shuttle now lands on the founding landing pad and the troopers spawn at the lowered rear ramp, then run out to their positions (and run back to the ramp at pickup). Collect building text also lists umbrellas, tables and seating objects so the Mess Complex seating can be themed. Not verified in game.

## 3.38.5 — GitHub edition

Added an intentionally empty data/11-assistance-outfits.json so that unzipping a new version over an old folder overwrites the stale concept-outfit file that the game reported as a problem. Delete the whole old folder first if you prefer a clean install.

## 3.38.3 — GitHub edition

Troop shuttle now lowers its rear ramp when it lands and shows a dark cabin opening; troopers only walk out once it is down, and the ramp closes before lift-off. The pickup waits for the ramp too. Not verified in game.

## 3.38.1 — GitHub edition

Request Assistance now uses a scripted Imperial shuttle: it flies in, lands on clear ground near the base (wings folded for landing), unloads the troopers, and leaves. After 15 minutes it returns and the surviving troopers walk to its ramp and board before it lifts off. The shuttle is visual only (not targetable). If no clear landing spot or ship model is available, troopers appear at once as before. Not verified in game.

## 3.37.1 — GitHub edition

Motor Pool is now an open-fronted garage: two bays you can see into, with raised roll-up doors, lit interior, service racks and a parked truck. Restyled the Labour Exchange (Imperial Labour Bureau) and Barter Exchange (Imperial Barter Exchange) with Imperial descriptions; the Colony panel says Labour Bureau. Not verified in game.

## 3.36.1 — GitHub edition

Restyled 10 more colony buildings: Worker Hab Block, Hab Pod Row, Container Flats (Trooper Flats), Terrace Row (Quarters Row), Apartment Tower (Hab Tower), High-Rise Habs, Diner (Garrison Diner), Food Hall (Mess Complex), Noodle Bar and Grill Pit (Garrison Grill), each with an Imperial name and description. Not verified in game.

## 3.35.9 — GitHub edition

Removed the unused concept outfits file (data/11-assistance-outfits.json) that the game reported as invalid on the Mods screen. The Vader, death trooper and Sith advisor looks are drawn by the script and are unaffected.

## 3.35.7 — GitHub edition

Collect building text now also dumps how the game's own shuttle landings and colonist deliveries work (for the troop-shuttle drop-in).

## 3.35.5 — GitHub edition

Request Assistance now works at outpost sites (it was limited to the primary base), uses the landing zone as the base centre when there is no base yard, and shows the reason in the dialog when a request is unavailable. Not verified in game.

## 3.35.3 — GitHub edition

Colony status panel (needs and morale text) now uses the Imperial building names: Sanitation Block, Assembly Hall, Academy, Medical Centre, Mess Hall, Quartermaster, Commissary, Officers' clubs and Cantinas. Not verified in game.

## 3.35.1 — GitHub edition

Added the Imperial Motor Pool (new model, name and description). Imperial Shuttle wings now fold out in flight and fold up as it lands (splits the wing panels from the hull at runtime; not verified in game). Building descriptions now capitalise the game's own text. Collect building text also dumps the founding landing-zone decal for the Outer Rim pad restyle.

## 3.34.9 — GitHub edition

Collect building text now also dumps the founding landing-zone / pad data and any pad-like scene objects (for the Outer Rim pad restyle).

## 3.34.7 — GitHub edition

Collect building text now also dumps the shuttle's 3D structure and the air-unit lists (for the folding-wings and TIE sound work).

## 3.34.5 — GitHub edition

Hid the Collect diagnostics, spawn code, troop code and ground forces buttons. Only Collect building text remains until the Motor Pool restyle is done.

## 3.34.3 — GitHub edition

Collect building text now also lists every building's key, name, size and model (and the Motor Pool row) so the Motor Pool can be restyled to fit.

## 3.34.1 — GitHub edition

Removed the parked shuttle from the Landing Pad and Ship Pad so they are plain pads again.

Adds Star Wars descriptions for all 71 restyled buildings (an Imperial line in front of the game's own stats text; Officer Quarters keeps its officers' text), and removes the Imperial Shuttle thumbnail flicker by swapping the card picture the moment the game sets it. Not verified in game.

## 3.33.1 — GitHub edition

Adds an original synthesized TIE Fighter screech that plays now and then while a fighter is flying (three variants, positional, cosmetic only). Not verified in game.

## 3.32.4 — GitHub edition

Adds a Collect building text diagnostic button.

## 3.32.3 — GitHub edition

Landing Pad and Ship Pad show a parked Imperial shuttle.

## 3.32.1 — GitHub edition

More Imperial structures, medical crosses, Officer Quarters description, README and NOTICE updates.

## 3.31.7 — GitHub edition

Request Assistance only in the CAS Planner Orbital tab.

## 3.31.6 — GitHub edition

Craft renames applied once to reduce the Logistics card thumbnail flicker.

## 3.31.5 — GitHub edition

Request Assistance added to the CAS Planner Orbital tab.

## 3.31.3 — GitHub edition

Adds a Collect ground forces diagnostic button.

## 3.31.1 — GitHub edition

Walker crew look, Imperial buildings and new walker heads.

## 3.30.1 — GitHub edition

New looks for Request Assistance troopers, death troopers, Vader and the Sith advisor.

## 3.29.1 — GitHub edition

Stormtrooper armour set to the v3.24 segmented design. groundAssault unchanged.

## 3.19.1 — GitHub edition

Added the four-fin Imperial Cargo Shuttle, matching vehicle-deck previews and English name updates.

## 3.18.1 — GitHub edition

Removed supplied music files, music replacements and title-music forcing. Native game music is used.

# Imperial Dominion 1.1

Adds a procedural stormtrooper-inspired outfit for Imperial roster members and player Dropnauts. The documented squad selector applies to all Dropnauts regardless of gender. It changes in-world models. Custom portrait replacement is unverified.

Copy the imperial.dominion folder into the Mods folder, replacing the older version after backing it up. Enable and restart. In-game testing is still needed.
Version 1.3: Both supplied portraits are cropped to 32x32 and alternated across player squad members by an experimental UI overlay. Enable run code in Mods to use it. This uses current game UI internals and has not been tested in game. It applies to all player squad members, of any gender. Disable run code to restore procedural portraits.

## Version 2.9

Adds an experimental grey, tapered Imperial exterior to the Ship view. The shell is cosmetic. It disappears in the Build tab and when inspecting interiors or zooming close, revealing the original ship and its construction controls. It does not add build slots or change simulation. The shell uses current game rendering internals and needs in-game verification. Enable Run Code and reload mods after updating.

## Version 3.0

Reapplies the Imperial menu artwork and subtitle whenever the title menu is shown. Selects the title music through the game mixer and releases it when leaving the title. Reload mods and approve Run Code again after updating.

## Version 3.1

Peaceful exploration now shuffles between the Cantina track and the Force Theme. Menu and combat music remain unchanged. Reload mods after updating.

## Version 3.2

Reworks the Ship overview exterior to use the Ship view directly. Original geometry is restored when leaving the overview, opening Build, or inspecting an interior. The new shell is cosmetic. In-game rendering still needs verification.

## Version 3.4

All native Kestrel voice slots use the supplied, radio-filtered recordings. Slots without a matching take use a nearby emergency, dispatch, request or lift recording. Other speakers remain unchanged. Native subtitles may differ for substituted slots.

## Version 3.5

Reprocessed the original trooper recordings with a narrower radio tone matched to the four reference clips, clearer midrange and higher normalized loudness. Kestrel audio is unchanged.

## Version 3.6

Reprocessed all 14 Kestrel takes using the same reference-matched radio tone and loudness treatment as the troopers. Increased Kestrel slot volume. Existing slot assignments are preserved.

## Version 3.7

Separates the Drop Leader's original Voicy clips from the other male troopers' recorded lines. Other female squad members retain native voices. See VOICE-GUIDE.md for context restrictions and unmatched events.

## Version 3.8

Player Ground Forces (militia) now wear dark armored helmets with goggles, face coverings, shoulder plates, olive fatigues and backpack equipment. Dropnaut outfits remain unchanged. The militia outfit applies to the player's militia generally.

The blaster effects use three new samples with a low impact, restrained metallic sweep and fading resonance. Existing combat sound replacements remain global, so other units using those sound slots may also sound different.

Reload mods and restart the game to test. In-game appearance and sound balance still need verification.

## Version 3.10

The main menu now uses a unique title-only music entry. Other native title-pool entries are excluded to avoid competing tracks and cached native audio. Reload mods, allow Run Code for this version and restart the game. In-game playback remains unverified.

## Version 3.11

The Destroyer exterior remains visible in the Build tab at the exterior level. Native selection outlines and placement previews render over the shell. Interior level views still reveal the original modular ship. In-game construction and visual verification are pending.

## Version 3.12

Female Drop Leaders retain native female voices. Male Drop Leaders use the original Voicy clips. Earlier saves that already had a voice overwritten may be ambiguous when the game has no female identity hint. Start a new campaign if an affected leader still sounds wrong.

## Version 3.13

Reduced Kestrel dialogue slot volume by approximately 2.5 dB. Other voices and music are unchanged.

## Version 3.14

Drop Leaders are assigned a male identity and the original male Voicy clips. The leader portrait uses the male Imperial variant. Other squad members retain their existing voice routing. Names are preserved. The campaign preview name may remain unchanged until launch.

## Version 3.15

The Kestrel uses a grey Imperial shuttle hull with three upright fins and a matching ramp. The fighter uses a spherical cockpit and dark vertical panels. Both flight and vehicle-deck views use the craft appearance table. Downed crew pilots and squad pilots marked down receive a dark flight suit and helmet while on the ground.

The fighter appearance applies to the player fighter type, including other callsigns of that type. Some scripted crash debris may retain the native model. Reload mods and restart the game to test. In-game rendering has not been verified.

## Version 3.16

The Gunship now has an Imperial patrol craft appearance with a glazed cockpit, swept wings, twin nacelles and canted fins. The same design is supplied for the flight model and vehicle deck. Native model IDs for the Kestrel, fighter and Gunship also have matching GLB replacements for preview paths that bypass the craft table.

These native ID replacements can affect other craft that share the same models, including non-player craft. Reload mods, enable code and restart the game. In-game rendering remains unverified.

The deck card images are replaced when Run Code is enabled. The cards include top, side and angled views for the Kestrel, fighter and Gunship.

## Version 3.17

Player aircraft use green tracer and flash effects in tactical flight. Original synthesized audio includes light, medium and heavy blaster variants, a quieter burst loop and separate rocket launch effects. Aircraft sounds are routed by the active craft and effect position. Native aircraft behaviour and damage remain unchanged. Some separate space-combat effects may still use native visuals and audio. Enable Run Code and restart after reloading mods. In-game playback remains unverified.

## Version 3.19

Added the four-fin Imperial Cargo Shuttle model, vehicle-deck previews and English name updates. Shared native model replacements may also affect other cargo shuttles. In-game appearance remains unverified.

## Recruitment portrait fix

Recruitment Desk and recruit role previews now use the Imperial male and female portraits. Candidate previews follow the game’s recognized first-name voice groups. Reload mods and restart to test.

## Version 3.21

The Recruit dialog’s large loadout preview now displays Imperial helmet and armour styling for all six classes, with class accents and male/female variations. Existing recruited-unit outfits and equipment remain unchanged. Reload mods with Run Code enabled and restart the game.

## Version 3.22 — partial preview

Renames the walker labels to AT-ST and AT-AT. Adds experimental walker crew helmet visuals and a read-only Request Assistance planning preview. Hero outfit concepts are included as unassigned data. Requests do not spawn units or spend credits. No combat behavior or firing changes are included.

## Version 3.23 — noncombat test deployment

Request Assistance now offers single-player noncombat stand-ins at the primary base. Requests cost credits and expire after 15 simulation minutes. Vader has triple the first available Dropnaut’s maximum health and requires a highest-tier ship research project. Stand-ins use civilian behavior and do not defend the base. Deployment is session-only and unverified in game.


## Version 3.24 — diagnostics

Adds a Collect diagnostics button to the Request Assistance panel. It lists the game's spawn-related functions, sample unit fields and weapon, archetype and gun names so real armed troopers can be built. No gameplay change. This edition ships without music files and uses the native game music.


## Version 3.25.1 — spawn code collector

Adds a Collect spawn code button to the Request Assistance panel. It reads the running game's spawn and combat functions and the soldier, weapon and walker rows, shows them in the panel and saves them as a text file, so armed troopers, the lightsaber and walker weapons can be written against the real code. No gameplay change.


## Version 3.26.1 — building list in the collector

The Collect spawn code file now also lists every building with its footprint and model, plus the colony prop table, so Imperial-styled structures can be built to fit. No gameplay change.


## Version 3.27.1 — walker weapons and troop-code collector

The AT-ST and AT-AT now fire green laser bolts with new original firing sounds: a sharp twin-pulse chatter for the AT-ST and a deep, ringing boom for the AT-AT, including its coaxial gun. They use their own weapon rows, so other vehicles keep their sounds and tracer colours. Adds a Collect troop code button for the friendly-defender and hit-handling code that armed troopers and the lightsaber deflect need. Request Assistance units are unchanged.


## Version 3.28.1 — armed reinforcements

Request Assistance now deploys armed units through the game's own Ground Forces spawner, so they defend the base like militia. Stormtroopers carry carbines. Death troopers carry the light machine gun, have extra health and armour and use the Drop Leader voice lines. Vader and the Sith advisor carry a new red lightsaber weapon with its own model, and Vader has a 25% chance to deflect a hit with a saber clash sound. Reinforcements still leave after 15 minutes or when all are lost. A failed deployment shows its reason and spends nothing. In-game behaviour has not been verified.
