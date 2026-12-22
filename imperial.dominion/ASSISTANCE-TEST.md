# Request Assistance

In single-player, visit your primary base in the tactical view. Open Air and select Request Assistance beside Orbital.

| Request | Credits | Who arrives |
| --- | ---: | --- |
| Imperial Forces I | 1,000 | 8 stormtroopers |
| Imperial Forces II | 3,000 | 16 stormtroopers |
| Sith Advisor | 8,000 | Advisor with a red saber and 2 death troopers |
| Darth Vader | 10,000 | Vader with a red saber and 4 death troopers |

The troops are spawned through the game's own Ground Forces spawner, so they behave as base defenders that you do not control. Death troopers carry the light machine gun, have extra health and armour, and use the Drop Leader's four original voice lines. Vader has three times the first available Dropnaut's maximum health and a 25% chance to deflect a hit. He requires completion of a highest-tier ship research project. The panel asks for confirmation before spending credits, and a failed deployment spends nothing and shows its reason.

Reinforcements leave after 15 simulation minutes or when all are lost. Deployment state is session-only and may not survive a save and reload. Co-op is disabled for these requests.

Tuning numbers (health multiples, weapons, armour) are in the `roles` table in `main.js`.

This feature has automated logic checks and has not been verified inside the game. Back up your save before testing.

## Faction tiers

The panel shows the tiers for the megaship the campaign uses. Imperial Star Destroyer (and Bulwark) use the table above.

| Faction | Request | Credits | Who arrives |
| --- | --- | ---: | --- |
| Trade Federation | Droid Forces I | 1,000 | 8 B1 battle droids |
| Trade Federation | Droid Forces II | 3,000 | 16 B1 battle droids |
| Trade Federation | Droid Forces III | 8,000 | 8 B1 and 3 super battle droids |
| Trade Federation | Droid Forces IV | 10,000 | 16 B1 and 8 super battle droids (B2); needs the top ship research |
| Rebel Alliance | Rebel Forces I | 1,000 | 8 Rebel troopers |
| Rebel Alliance | Rebel Forces II | 3,000 | 16 Rebel troopers |
| Rebel Alliance | Rebel Forces III | 8,000 | An original Jedi Master (blue lightsaber), an original Jedi Knight (green lightsaber) and 2 troopers |
| Rebel Alliance | Rebel Forces IV | 10,000 | A small original Jedi Elder (green lightsaber), the Master, the Knight and 4 troopers; needs the top ship research |
