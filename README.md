# Carol & Mina – desktop pets (Windows + macOS)

Two pixel-art cats that live on your screen: they walk, run, jump, stretch, groom, nap on the
taskbar/Dock edge, chase your cursor, play with a ball and with each other.
They sit in a transparent, click-through, always-on-top overlay, so they never block your work –
the window only becomes clickable while your mouse is directly over a cat.

![Carol and Mina on the desktop, with Mina's care card open](docs/preview.png)

**Configurable in English and Română** — switch any time from the menu
(*Language / Limbă*): menus, care card, status lines and speech bubbles all follow.

## What you can do with them

* **Just let them live there** — they roam, sprint, jump, stretch, groom and nap on the
  taskbar/Dock edge, get the zoomies, and sometimes sit under your cursor looking up at it.
* **Pet them** — click a cat for a happy hop and hearts (four quick clicks and she gets
  annoyed and runs off); hover to make her purr.
* **Pick them up** — drag a cat by the scruff, perch her on an icon or window edge, or
  flick her across the screen.
* **Open the care card** — double-click a cat for her food / water / happy / energy stats
  (energy is an iPhone-style battery above each cat; sleeping recharges it).
* **Play** — throw a ball, bring out a toy mouse, a laser dot or a feather wand that
  follows your cursor, or trigger zoomies for both cats.
* **Feed them** — put out a dinner bowl or a water fountain, or drop treats; hungry and
  thirsty cats say so and walk over to eat and drink.
* **Teach tricks** — jump, high five, follow me, stretch, groom, nap.
* **Let them play together** — play-fighting, tag, grooming each other and cuddle naps,
  started by you or by the cats themselves.
* **Listen** — real cat recordings (meows, mews, trills, purrs, hisses, yowls) with
  Off / Quiet / Normal volume; each cat has her own voice, panned to her side of the screen.
* **Start automatically with your computer** — optionally configure the app to launch
  itself at startup/login, so Carol and Mina are already on your desktop when you sign in
  (right-click the tray/menu-bar icon → *Start automatically when I log in*; works on
  Windows and macOS, both for the built app and when running from source).
* **Make it yours** — cat size, which cats show, cursor-chase frequency, which display
  they live on, and hide/show anywhere with **Ctrl+Alt+P** (Cmd+Alt+P on Mac).

## Screenshots

**Playing** — chasing the ball and hunting the laser dot.
![Carol running after the ball while Mina hunts the laser dot](docs/screenshot-play.png)

**Food & water** — the care card's Food tab, dinner bowl and water fountain.
![Carol's care card on the Food tab, with dinner bowl and water fountain](docs/screenshot-food.png)

**Nap time** — sleeping recharges the energy battery.
![Carol and Mina asleep, energy batteries recharging](docs/screenshot-nap.png)

**În română** — the whole interface in Romanian (Tricks tab shown).
![Interfața în română: cardul Minei pe tab-ul Trucuri](docs/screenshot-ro.png)

## Run it
Needs [Node.js](https://nodejs.org) (LTS) once.

* **Windows:** double-click `start-windows.bat`
* **macOS:** double-click `start-mac.command` (first time: right-click → Open)
* or in a terminal: `npm install` then `npm start`

A cat-face icon appears in the system tray / menu bar. Right-click it (or right-click a cat) for the menu.
**Start at login:** right-click the tray / menu-bar icon → *Start automatically when I log in*. It works both for the built app
and when you run from this folder (on a Mac it adds `~/Library/LaunchAgents/com.carolandmina.deskpets.plist`; on Windows a
Startup entry). Untick it to remove. If you move the folder later, open the app once from the new place so it updates the path.

**Language:** menu → *Language / Limbă* → English or Română (menus, care card, status lines and speech bubbles).

Hide/show cats anywhere with **Ctrl+Alt+P** (Cmd+Alt+P on Mac).

## Make a standalone app (no Node needed afterwards)
* Windows: `npm run dist:win`  → `dist/Carol and Mina*.exe` (portable)
* macOS:   `npm run dist:mac`  → `dist/*.dmg` (build this on a Mac; unsigned, so right-click → Open the first time)

## How to play
| You do | Cat does |
|---|---|
| Click a cat | Happy hop + hearts. Wakes a sleeping cat. 4 quick clicks = annoyed, runs off |
| Drag a cat | Picks it up (swings from the scruff). Place it gently on an icon or window edge and it perches there; flick it and it is thrown to the floor |
| Hover on a cat | Purrs (hearts) |
| Shake/move the cursor fast near a cat | May chase it and pounce |
| **Double-click a cat** | Opens her **care card**: food / water / happy / energy, plus Play, Food, Tricks and Me tabs |
| Drag the card's top (roof, name or stats) | Moves the card anywhere; each cat's card remembers its spot |
| Care card → Play | Throw ball, toy mouse, laser dot, feather wand (follows your cursor), zoomies for both cats |
| Care card → Food | Dinner bowl, water bowl, a treat for her, or a treat dropped at your cursor |
| Care card → Tricks | Jump, high five, follow me, stretch, groom, nap (recharges energy) |
| Right-click a cat / tray icon | Pet, Come here, Chase cursor, Jump, Stretch, Groom, Nap, Toss a ball, size, which cats, chase frequency, start at login, display |

### Care stats
Each cat has **food, water, happy and energy** (shown as paws + % on the care card, saved between runs).
Energy is an iPhone-style **battery** above each cat and on her care card: red up to 20%, yellow to 50%, light grey to 80%, green above. A yellow ⚡ means she is asleep and charging. Turn it off in the menu: *Show energy battery*.
They drift down slowly: food in ~1.5 h, water in ~1 h, happiness in ~2 h. Running and playing use energy;
**sleeping recharges it** (a ~4 minute nap fills it up). Tired cats nap on their own, and with an empty battery
they refuse toys ("too sleepy...") until they have slept. Hungry or thirsty cats say so, and walk to any bowl you put out.

### Playing together
Carol and Mina play with each other on their own: **play-fighting** (taking turns pouncing, then a swatting tussle),
**tag** (one runs, the other chases, roles swap on every catch), **grooming each other**, and **cuddle naps** side by side
when they are both tired. Start any of these yourself from the care card or the menu (*Play together*). Grabbing either cat ends the game.

### Sounds
They meow, mew, trill (mrrp), chirp, chatter at the laser dot and toy mouse ("ek-ek-ek"), purr when you pet or hover them,
growl during play-fights, hiss when annoyed, yowl when they are really hungry, and yawn when sleepy. Carol's voice is a bit lower than Mina's,
and sounds come from the side of the screen the cat is on. Meows, mews, trills, purrs, hisses and yowls are real cat recordings
(freely licensed, from Wikimedia Commons; credits in `assets/sounds/CREDITS.md`), with a few takes of each so they don't repeat.
Mina plays them slightly higher. Growls, chattering and yawns are still generated live.
Volume: menu → *Sounds (meows & purrs)* → Off / Quiet (default) / Normal.

### Running around
Both cats roam and sprint across the whole screen, get the zoomies (often together, one chasing the other),
and sometimes come and sit under your cursor looking up at it, like Pickle.

Cats rest on the top edge of the taskbar / Dock (the work-area edge), nap there, and visit each other.

## Files
* `assets/carol`, `assets/mina` – 32 transparent frames per cat (8 animations x 4 frames), cut from the high-res sheets in `assets/sheets` (drawn with smooth scaling, so they stay crisp on Retina screens)
* `renderer/pet.js` – animation + behaviour engine · `main.js` – overlay window, tray, menus
* Settings are saved automatically in your user profile.

## Notes
* Perching is by position: the cat stays where you put it (it does not read other windows' geometry), so if you move that window, the cat stays put and later hops down on its own.
* Multi-monitor: the cats live on one display; pick it in the menu → Display.

## Prebuilt apps (if you downloaded them)
* **Windows:** unzip `Carol-and-Mina-windows-x64.zip`, run `Carol and Mina.exe` (SmartScreen: More info → Run anyway; it is unsigned).
* **macOS:** unzip the arm64 (Apple Silicon) or x64 (Intel) zip. These were built on Linux so they are not code-signed. In Terminal run:
  `xattr -cr "Carol and Mina.app" && codesign --force --deep --sign - "Carol and Mina.app"` then open it.
  If that is any trouble, `start-mac.command` (run from source) is the reliable route.
