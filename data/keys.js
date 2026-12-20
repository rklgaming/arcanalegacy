// Every key of Arcana Legacy, as the F3 menu's Keys tab lists them (rkl-settings client/keys.js) with the server's own settings.
// ids: keys on the drawn keyboard. ours: a key of this school, not of the game itself.
window.GUIDE_KEYS = [
  { ids: ["f1"], label: "F1", t: "My status", s: "Your level, talents, spell tree and party", group: "This school", ours: true },
  { ids: ["f2"], label: "F2", t: "Inventory", s: "Your things, your clothes and the quick slots", group: "This school", ours: true },
  { ids: ["f3", "escape"], label: "F3 or Esc", t: "Help and settings", s: "Esc again closes it", group: "This school", ours: true },
  { ids: ["t"], label: "T", t: "Spells", s: "Choose which spells stand on your bar", group: "This school", ours: true },
  { ids: ["6", "7", "8", "9", "0"], label: "6 to 0", t: "Quick slots", s: "Use what lies in them (fill them in F2)", group: "This school", ours: true },
  { ids: ["f5"], label: "F5", t: "Voice settings", s: "Your microphone and the people near you", group: "This school", ours: true },
  { ids: ["rctrl"], label: "Right Ctrl", t: "Whisper, talk or shout", s: "Each press changes how far your voice goes", group: "This school", ours: true },
  { ids: ["capslock", "mouse4"], label: "Caps Lock or Mouse 4", t: "Hold and say a spell", s: "Say the incantation out loud and your wand casts it", group: "This school", ours: true },
  { ids: ["enter"], label: "Enter", t: "Chat", s: "Tabs: all, nearby, house, out of character", group: "This school", ours: true },
  { ids: ["m"], label: "M", t: "Map", s: "The school's own map: the land you have not seen stays hidden", group: "This school", ours: true },
  { ids: ["o"], label: "O", t: "Owl post", s: "Write to any student, read your letters", group: "This school", ours: true },
  { ids: ["n"], label: "N", t: "Side jobs", s: "At the water: cast and reel in. Elsewhere: the job board", group: "This school", ours: true },
  { ids: ["h"], label: "H", t: "Sit down or stand up", s: "Near a chair, a bench or a bed", group: "This school", ours: true },
  { ids: ["y"], label: "Y (hold)", t: "Emote wheel", s: "Hold it, point at an emote, let go", group: "This school", ours: true },

  { ids: ["1", "2", "3", "4"], label: "1 to 4", t: "Cast a spell of your bar", group: "Wand and spells" },
  { ids: ["5"], label: "5", t: "Cast the fifth spell of your bar", group: "Wand and spells", ours: true },
  { ids: ["mouse1"], label: "Left mouse", t: "Basic cast", group: "Wand and spells" },
  { ids: ["mouse2"], label: "Right mouse", t: "Aim", group: "Wand and spells" },
  { ids: ["wheel"], label: "Wheel", t: "Next set of spells", group: "Wand and spells" },
  { ids: ["q"], label: "Q", t: "Protego", s: "Hold it for Stupefy", group: "Wand and spells" },
  { ids: ["lctrl"], label: "Left Ctrl", t: "Dodge", group: "Wand and spells" },
  { ids: ["r"], label: "R", t: "Revelio", group: "Wand and spells" },
  { ids: ["x"], label: "X", t: "Ancient magic", group: "Wand and spells" },
  { ids: ["z"], label: "Z", t: "Throw something near you", group: "Wand and spells" },
  { ids: ["capslock"], label: "Caps Lock", t: "Lock on to a target", s: "The game's own use of the key", group: "Wand and spells" },
  { ids: ["g"], label: "G", t: "Drink a health potion", group: "Wand and spells" },

  { ids: ["w", "a", "s", "d"], label: "W A S D", t: "Walk", group: "On your feet" },
  { ids: ["lshift"], label: "Left Shift", t: "Sprint", group: "On your feet" },
  { ids: ["c"], label: "C", t: "Slow walk on or off", group: "On your feet" },
  { ids: ["space"], label: "Space", t: "Jump", group: "On your feet" },
  { ids: ["f"], label: "F", t: "Use, open, talk", s: "Doors, people, cauldrons, kitchens and workbenches", group: "On your feet" },
  { ids: ["tab"], label: "Tab (hold)", t: "Tools and potions", s: "Your broom and your mounts too", group: "On your feet" },
  { ids: ["k"], label: "K", t: "Photo mode", group: "On your feet" },

  { ids: ["b"], label: "B", t: "Get off your broom or mount", group: "In the air" },
  { ids: ["mouse1"], label: "Left mouse", t: "Broom: faster", group: "In the air" },

  { ids: ["e"], label: "E", t: "Wand clash: push", s: "Tap it fast when two wands lock in a duel", group: "Games" },
  { ids: ["j"], label: "J", t: "Quidditch or race page", s: "Join when Quidditch calls", group: "Games", ours: true },
  { ids: ["e"], label: "E", t: "Quidditch: take or tackle", group: "Games" },
  { ids: ["r"], label: "R", t: "Quidditch: shoot", group: "Games" },
  { ids: ["q"], label: "Q", t: "Quidditch: pass", group: "Games" },
  { ids: ["f10"], label: "Ctrl + Shift + F10", t: "Mouse or keys stuck", s: "Gives them back", group: "If something is stuck" }
];
