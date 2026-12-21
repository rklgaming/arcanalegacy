// The words of the Arcana Legacy student guide. Taken from the server's own scripts and settings (12-20).
// Markup: [F1] a key, {/broom} a command (click copies it), **bold**, lines starting "- " a list, "> " a note, "#### " a small heading.
window.GUIDE = {
  keys: window.GUIDE_KEYS || [],
  houses: [
    { name: "Gryffindor", colour: "#d0494b", t: "Courage, daring and a big heart" },
    { name: "Hufflepuff", colour: "#e2bd4a", t: "Loyalty, patience and hard work" },
    { name: "Ravenclaw", colour: "#5b8be0", t: "Wit, learning and curiosity" },
    { name: "Slytherin", colour: "#3fa56b", t: "Ambition, cunning and pride" }
  ],
  firstDay: [
    "Join **Arcana Legacy** from the ArcaneMP launcher and make your character.",
    "Arrive at school and meet the Sorting Hat. Missed it? Type {/sorting}.",
    "Buy your wand (25 Galleons). Without one you cannot learn a spell. {/handbook} tells you where to shop.",
    "Learn your first spells from a professor ({/learn} when they offer a lesson) or from a first-year textbook.",
    "Press [T] and put your spells on your bar.",
    "Eat in the Great Hall: sit down at your house table and choose Eat or Drink, or type {/eat}.",
    "Take a flying lesson before you ride a broom. {/flying} lists who teaches it.",
    "Look at today's classes with {/classes} or the Classes tab of [F3].",
    "Open [F1] and spend your stat points.",
    "Test your microphone with [F5], then say hello to someone near you."
  ],
  commands: [
    { c: "/help", t: "Help and settings (also F3)", s: "Also /keys, /graphics, /gameplay, /timetable", cat: "Basics" },
    { c: "/status", t: "Your status page (also F1)", s: "Also /talents and /stats", cat: "Basics" },
    { c: "/ui", t: "Move, resize or hide the parts of your screen", s: "Also /hud", cat: "Basics" },
    { c: "/characters", t: "Back to your characters", cat: "Basics" },
    { c: "/handbook", t: "The first-year handbook", s: "Also /guide", cat: "Basics" },
    { c: "/report", args: "what happened", t: "Call staff", s: "Once a minute", cat: "Basics" },
    { c: "/map", t: "The school's map (also M)", s: "/compass turns the compass on or off, /waypoint clear removes your waypoint", cat: "Basics" },

    { c: "/classes", t: "What is on now, and the next class", cat: "School" },
    { c: "/sorting", t: "Meet the Sorting Hat", s: "Only while you have no house", cat: "School" },
    { c: "/learn", t: "Take the lesson a professor offers you", s: "Within 30 m of the professor; new students need a wand", cat: "School" },
    { c: "/quests", t: "Your quests (also in F1)", s: "Pick one and press Show me the way", cat: "School" },
    { c: "/professors", t: "Who teaches what", s: "/flying lists the flying teachers, /classrooms the classrooms", cat: "School" },
    { c: "/points", t: "The House Cup", s: "/points history, /house and a house name", cat: "School" },
    { c: "/wardrobe", t: "Your clothes", s: "Also /outfit", cat: "School" },

    { c: "/spelltree", t: "Your spells and the spell tree", s: "Also /spells, /magic", cat: "Magic" },
    { c: "/wand", t: "Your wands and how worn they are", s: "The Blacksmith mends them", cat: "Magic" },
    { c: "/apparate", t: "Apparate where you are looking", s: "Once you have learned it; 20 mana, every 10 seconds", cat: "Magic" },

    { c: "/w", args: "text", t: "Whisper, 4 m", s: "Also /whisper", cat: "Chat" },
    { c: "/y", args: "text", t: "Shout, 60 m", s: "Also /shout. A plain line carries 25 m", cat: "Chat" },
    { c: "/me", args: "action", t: "Roleplay what your character does", s: "/do describes the scene", cat: "Chat" },
    { c: "/ooc", args: "text", t: "Out of character, to everyone", s: "// works too", cat: "Chat" },
    { c: "/h", args: "text", t: "To your house", cat: "Chat" },
    { c: "/chathelp", t: "Every chat command", cat: "Chat" },
    { c: "/voice", t: "Voice settings (also F5)", s: "/voice whisper, talk or shout; /voice party, house or all", cat: "Chat" },

    { c: "/party", t: "Your party", cat: "Friends" },
    { c: "/invite", args: "name", t: "Invite someone to your party", s: "Up to 10; the invitation lasts 60 s", cat: "Friends" },
    { c: "/accept", t: "Join the party you were invited to", s: "/decline says no, /leave leaves", cat: "Friends" },
    { c: "/p", args: "text", t: "Party chat", cat: "Friends" },
    { c: "/trade", args: "name", t: "Trade with someone within 5 m", s: "/trade alone lists who is near; accept, decline, cancel", cat: "Friends" },
    { c: "/owl", t: "Owl post (also O)", s: "/owl inbox, sent or write", cat: "Friends" },
    { c: "/companions", t: "Your owl and pet", s: "/companions fly sends your owl up, /companions wild tells about wild beasts", cat: "Friends" },
    { c: "/e", args: "emote", t: "Play an emote", s: "/emotes lists them, /emotemenu opens the menu, /emote stop ends it", cat: "Friends" },
    { c: "/sit", t: "Sit down (also H)", s: "/stand gets up; /wheel opens the emote wheel", cat: "Friends" },

    { c: "/eat", t: "A free meal in the Great Hall", s: "Once every 3 minutes", cat: "Daily life" },
    { c: "/jobs", t: "The job board (also F6)", s: "Also /sidejobs", cat: "Daily life" },
    { c: "/fish", t: "Start fishing", s: "/fish stop ends it", cat: "Daily life" },

    { c: "/broom", t: "Get on your broom", s: "After your flying lesson", cat: "Travel" },
    { c: "/mount", t: "Get on your mount", cat: "Travel" },
    { c: "/arena", t: "Go to the Arcana Arena", s: "Every 20 s; not in a match, race or fight, nor in an open PvP area", cat: "Travel" },

    { c: "/duels", t: "The Duel page (also P)", s: "Duels, the arena queue and rankings", cat: "Games" },
    { c: "/duel", args: "name", t: "Challenge someone to a duel", s: "accept, decline, forfeit, rank, top, history", cat: "Games" },
    { c: "/clash", args: "name", t: "A wand clash", s: "Within 12 m; the loser loses a quarter of their health", cat: "Games" },
    { c: "/quidditch", t: "Quidditch", s: "practice, hunt, match, join, leave", cat: "Games" },
    { c: "/race", t: "Broom races", s: "tracks, host, join, start, top", cat: "Games" },
    { c: "/housewars", t: "House Wars", s: "host arcana, join, leave, status, cup", cat: "Games" }
  ],
  tabs: [
    { id: "start", name: "Start", title: "Welcome to Arcana Legacy", icon: "a_home", intro: "A wizard school roleplay server. You live a student's life: classes, houses, magic, friends and rivals. Here is everything you need, from the first minute on.",
      groups: [{ two: true, cards: [
        { title: "Your first day", icon: "a_home", wide: true, widget: "check", body: "Tick each step as you go. This list stays in your browser." },
        { title: "Getting in", icon: "g_door", body: "You need **Hogwarts Legacy** on PC and the free **ArcaneMP** launcher. Open the launcher, find **Arcana Legacy** and join.\n\nYour first time, you make a character. How you arrive depends on your blood status: pure-bloods by Floo, half-bloods by carriage, Muggle-borns by train. After that you start where you left off." },
        { title: "The first keys", icon: "a_hand", body: "- [F1] your status, [F2] your things, [T] your spells\n- [F3] or [Esc] help and settings\n- [Enter] chat, and just speak: people near you hear you\n- [M] the map, [Tab] (hold) the tools wheel: broom, mount, potions and food\n\nEvery key is on the **Keys** page." },
        { title: "Money to start", icon: "a_crown", body: "Every new student gets **250 Galleons** of pocket money, once. Spend it well: a wand is 25, a broom 60 and up, an owl 30 to 80.\n\nShops only sell, they never buy back. The game's own chests and coin pouches are empty here: you earn more with side jobs, quests and trading. Plants and moonstones you find still count for crafting." },
        { title: "Play your character", icon: "e_face", body: "This is a roleplay school: stay in character in nearby chat and voice. Use {/ooc} for anything out of character.\n\nBe kind to new students, and if someone breaks the rules, tell staff with {/report}." }
      ] }] },

    { id: "keys", name: "Keys", title: "Every key", icon: "a_hand", intro: "Blue keys belong to Arcana Legacy, gold ones to the game itself. Press any key on your keyboard while this page is open to see what it does.",
      groups: [{ cards: [
        { title: "Keyboard", icon: "a_hand", wide: true, widget: "keyboard" },
        { title: "All keys in a list", icon: "a_book", wide: true, widget: "keylist" },
        { title: "Keys of your own", icon: "i_tool", body: "In [F3], Keys, you can give up to **eight** free keys a command of your own, such as {/broom} or {/e wave}. Keys the school or the game already uses cannot be taken." },
        { title: "In games and pages", icon: "a_shield", body: "- Quidditch: [E] take or tackle, [Q] or right mouse pass, [R] or left mouse shoot, [J] the Quidditch page\n- Races: [J] the race page\n- Chat: [Tab] next tab, [Up] and [Down] your last lines, [Esc] closes\n- Owl post: [Ctrl] + [Enter] sends\n- Fishing: strike with [Space], [N] or a click" }
      ] }] },

    { id: "commands", name: "Commands", title: "Chat commands", icon: "a_book", intro: "Type these in the chat. Click one to copy it, then press Enter in the game and paste.",
      groups: [{ cards: [{ title: "Commands", icon: "a_book", wide: true, widget: "commands" }] }] },

    { id: "school", name: "School", title: "School life", icon: "a_crown", intro: "Houses, school years, levels and the timetable.",
      groups: [{ cards: [
        { title: "The four houses", icon: "a_crown", wide: true, widget: "houses", after: "The Sorting Hat chooses your house when you arrive: it asks you five questions and keeps the houses even. You join the house with the fewest students, and your answers decide between houses that are tied. Houses earn points in House Wars and from staff. See the House Cup with {/points}." },
        { title: "Classes now", icon: "a_book", wide: true, widget: "clock", after: "Class and meal times are announced in the game too. Type {/classes} for the same at any time." },
        { title: "How school time runs", icon: "s_speed", widget: "clockfacts" },
        { title: "School years and levels", icon: "a_heart", wide: true, widget: "years", body: "Levels go from 1 to 99, and each school year has its own levels. When you reach the top level of your year, the experience you keep earning is saved, and you move up a year by yourself after a day." },
        { title: "Earning experience", icon: "l_fast", body: "- Beating monsters and dark wizards\n- Quests: {/quests}\n- Crafting potions and food\n- Side jobs: fishing, herbs and parcels\n\nEach level gives **2 stat points** for Vitality, Recovery, Endurance, Wisdom, Meditation, Haste, Power, Protection and Flying. Spend them in [F1]. To take them back you need a **Draught of Unlearning**, which only staff give. **Endurance** also lets you carry more. Stats do not count in duels, House Wars, matches and races." },
        { title: "Quests", icon: "g_quest", body: "Open your quests with {/quests} or in [F1], under Quests. Pick one: the **Next** box says the step to do now, where it is and how far away.\n\nPress **Show me the way** and follow the gold trail and the marker on your screen. **Hide from screen** takes them away again." }
      ] }] },

    { id: "magic", name: "Magic", title: "Wand and spells", icon: "a_wand", intro: "New students start with no spells at all. Here is how you learn them and use them.",
      groups: [{ cards: [
        { title: "Learning spells", icon: "a_book", body: "You need a **wand** first (25 Galleons). Then:\n\n- **Professors** teach every spell in class: type {/learn} when they offer you a lesson.\n- **First-year textbooks** teach the first spells and are never used up.\n\nEvery spell needs a school year and sometimes other spells first. Dark curses are not taught." },
        { title: "Wand wear and the Blacksmith", icon: "a_wand", body: "Every cast wears your wand a little. A wand has **500 points**: a spell takes 1, a simple cast a quarter, Avada Kedavra 5, Crucio and Imperio 4. You get a warning at 25% and at 10%.\n\nA **broken** wand cannot cast. Your next wand in the bag takes over, so a spare one helps. {/wand} shows how your wands are.\n\nThe **Blacksmith** beside the Hogsmeade road mends wands for 2 to 30 Galleons; a broken wand costs 20.\n\nThe game's waits between spells are switched off here, except for Avada Kedavra, Crucio and Imperio, and during fights: duels, the arena, open PvP, matches and races." },
        { title: "Your spell bar", icon: "a_wand", body: "Press [T] to choose your spells. Cast them with [1] to [4], and the fifth with [5]. The mouse wheel shows the next set.\n\n[Left mouse] is the basic cast, [Right mouse] aims, [Q] is Protego (hold it for Stupefy)." },
        { title: "Getting better", icon: "l_fast", body: "Every spell grows to **level 5**. Practice fills its meter: each cast and each hit counts, and a professor's lesson counts most (about once a day).\n\nWhen the meter is full, upgrade the spell in your spell tree in [F1]. That takes one **spell point** and the spell's advanced book, or a **Tome of Spellcraft** from the school's Trials quests. You get a spell point for every level you gain." },
        { title: "Mana", icon: "a_drink", body: "Every spell costs mana. You have 100, plus a little more each level, and it comes back after a short rest.\n\nMana potions are sold at J. Pippin's: Small 15 G, Mana 30 G, Grand 60 G (fills it all). A Focus Potion gives 60." },
        { title: "Say your spells", icon: "e_head", body: "Hold [Caps Lock] or [Mouse 4] and say the spell out loud, like **Lumos** or **Expelliarmus**. Your wand casts it, if your character knows the spell." },
        { title: "Apparition", icon: "s_speed", body: "Once you have learned Apparition, type {/apparate} while you look where you want to go. It costs 20 mana and needs 10 seconds of rest between jumps." }
      ] }] },

    { id: "life", name: "Daily life", title: "Daily life", icon: "a_food", intro: "Eating, money, work, crafting, trading and letters.",
      groups: [{ cards: [
        { title: "Food and drink", icon: "a_food", body: "Hunger empties in about two hours, thirst in an hour and a half. When either runs out, your mana comes back at half speed and your health slowly drops, but never below 40%.\n\n- A **free meal** in the Great Hall: sit down at a house table and choose **Eat**, **Drink** or **Just sit**, or type {/eat} (every 3 minutes)\n- When you are full, food and drink stay in your bag\n- Food and drink at the **Three Broomsticks** and the **Hog's Head** stall, 2 to 13 Galleons\n- Keep some in your quick slots [6] to [0]" },
        { title: "Your things", icon: "a_cloak", body: "[F2] opens your inventory: items, gear and mounts. Fill the quick slots there.\n\nEverything you carry has a **weight**. You can carry 60 to start, and 2 more for every point of Endurance. When your bag is full, new things are refused until you sell or drop some. Galleons, your gear, brooms and mounts weigh nothing.\n\nTo give something to a player within 5 m, choose it and press **Give**. Your clothes are in {/wardrobe}.\n\nThe **Owl** and **Pet** slots choose your companions: your owl sits on your shoulder and now and then flies round you, and a beast from your Nab-Sack walks behind you (tame one out in the wild: see **Wild beasts**). {/companions} says what is out, {/companions fly} sends your owl up. They are new and not tested in game yet." },
        { title: "Side jobs", icon: "i_tool", body: "Earn Galleons and experience. Press [F6] or type {/jobs} for the job board; at the water, [N] fishes.\n\n- **Fishing**: buy a rod (30 G), stand at the water, press [N] to cast and strike with [Space]. Ten kinds of fish, worth 2 to 90 G.\n- **Herbs**: eight kinds, worth 3 to 9 G. They grow back after 10 minutes.\n- **Parcels**: carry them on foot, 10 G plus 6 G for every 100 m." },
        { title: "Crafting", icon: "a_drink", body: "Twenty recipes at a **cauldron**, a **kitchen** or a **workbench**: walk up and press [F]. You can make up to ten at once. Some recipe books cost Galleons. Nothing is used up until it is finished." },
        { title: "Trading", icon: "a_groups", body: "Type {/trade} and a name, within 5 m. Both put in items and Galleons, press **Ready**, then **Confirm**. Walking further than 8 m away ends it.\n\nWands, owls, school books, quest items and clothes cannot be traded." },
        { title: "Owl post", icon: "g_owl", body: "Press [O] or type {/owl}. Write to any student, even one who is not online.\n\nYou need an owl to send letters (30 to 80 Galleons). A letter arrives in 15 to 45 seconds and can carry one food, drink or potion as a gift. Owl treats (3 G) speed up your next three. Once you have an owl, your letters are also in a tab of [F1]." },
        { title: "Wild beasts", icon: "i_mount", body: "There is no beast shop: you **tame** your pet out in the wild.\n\nOut in the open, not in towns or indoors, a wild beast now and then shows up near you, about once every eight minutes. Go close and throw your **Nab-Sack** at it. How often that works depends on how rare it is:\n\n- **Common**, 30 %: Puffskein, Mooncalf, Kneazle, Jobberknoll, Fwooper, Diricawl\n- **Uncommon**, 20 %: Niffler\n- **Rare**, 10 %: Hippogriff, Graphorn, Thestral, Unicorn\n- **Legendary**, 5 %: Phoenix\n\nA happy beast, fed or petted first, is easier to tame. A miss makes it run a little way; after 3 misses it runs off for good, and one that nobody tames leaves after a while. Wild beasts cannot be ridden.\n\nA tamed beast goes into your Nab-Sack: put it in the **Pet** place of your bag [F2] and it walks with you. Rare and legendary tames are told to everyone on the server. {/companions wild} explains it in game. New and not tested in game yet." },
        { title: "Emotes and sitting", icon: "a_hand", body: "Hold [Y] for the emote wheel with every emote: scroll for more pages and let go on one to play it. Tap [Y] to keep it open and click, or press [1] to [8]. Or type {/e} and its name, {/emotes} for the list. [X] stops an emote.\n\nPress [H] near a chair, a bench or a bed to sit down. Some emotes, like waving and sipping tea, work while you sit." }
      ] }] },

    { id: "travel", name: "Travel", title: "Getting around", icon: "i_mount", intro: "Brooms, mounts, the map and the arena.",
      groups: [{ cards: [
        { title: "Brooms", icon: "i_mount", body: "Take a **flying lesson** first: {/flying} tells you who teaches it. Then hold [Tab] and choose your broom, or type {/broom}. [Left mouse] flies faster, [B] gets you off.\n\nBrooms cost 60, 140, 220 or 320 Galleons." },
        { title: "Mounts", icon: "i_mount", body: "Hold [Tab] and choose your mount, or type {/mount}. Your mounts are in [F2], under Mounts. [B] gets you off." },
        { title: "The map", icon: "g_map", body: "[M] opens the school's map. A gold **!** on the compass points to your quest when it is in the same area. Land you have not seen yet stays hidden until you go there. Set a waypoint on it; {/waypoint clear} removes it, and {/compass} turns the compass on or off." },
        { title: "The Arcana Arena", icon: "a_shield", body: "Our own stone arena stands on posts over the **Black Lake**, near the boathouse. Type {/arena} to go there, or follow the Arcana Arena mark on the map. Steps lead from every gate down to the water. You cannot go there during a fight or from an open PvP area." },
        { title: "Getting hurt", icon: "a_heart", body: "If you die outside a duel, a match or a race, you wake up in the **Hospital Wing**, healed. [G] drinks a health potion before it comes to that." }
      ] }] },

    { id: "games", name: "Games", title: "Games and duels", icon: "a_shield", intro: "Quidditch, races, duels and House Wars.",
      groups: [{ cards: [
        { title: "Quidditch", icon: "a_crown", body: "Type {/quidditch} to start or join a game: **Practice** (20 minutes), **Snitch Hunt** (10 minutes) or a **Full Match**, seven a side. Press [J] when Quidditch calls.\n\nIn the air: [E] take or tackle, [Q] or right mouse pass, [R] or left mouse shoot." },
        { title: "Broom races", icon: "l_fast", body: "Three tracks, alone or with up to 12 riders. {/race tracks} lists them, {/race host} and a track opens one, {/race join} joins. {/race top} shows the best times." },
        { title: "Duels", icon: "a_wand", body: "Press [P] or type {/duels} for the Duel page: challenge players near you, queue for the **arena** (1 against 1 up to 10 against 10, teams made fair by rating, at most 5 minutes) and see the rankings.\n\n**Open PvP:** in the forests everyone may fight everyone. Hogwarts and Hogsmeade stay safe. Your hits only count with a working wand.\n\n{/duel} and a name challenges someone; they have 30 seconds to accept. Nobody dies: the loser kneels. Your rating starts at 1000, see it with {/duel rank}.\n\nA **wand clash** ({/clash} and a name, within 12 m) locks your wands: tap [E] fast to push. The loser loses a quarter of their health." },
        { title: "House Wars", icon: "a_shield", body: "House against house in the Arcana Arena. {/housewars host arcana} opens one, {/housewars join} joins.\n\nThe winning house gets **50 points**, every house that took part 10, up to 200 points a day. Saturday is House Wars day in the timetable." }
      ] }] },

    { id: "voice", name: "Voice", title: "Voice and chat", icon: "e_head", intro: "Talk the way your character would.",
      groups: [{ cards: [
        { title: "Voice chat", icon: "e_head", body: "Just speak: people near you hear you, and only them.\n\n- [Right Ctrl] changes your voice: **whisper** 8 m, **talk** 25 m, **shout** 60 m\n- [F5] voice settings: test your microphone, mute someone for yourself\n- {/voice party}, {/voice house} or {/voice all} chooses who hears you\n\nKnocked down, you can only whisper." },
        { title: "Chat", icon: "a_book", body: "[Enter] opens the chat. Tabs: all, nearby, house and out of character; [Tab] switches.\n\n- A plain line is heard 25 m away\n- {/w} whispers (4 m), {/y} shouts (60 m)\n- {/me} and {/do} for roleplay\n- {/ooc} to everyone, {/h} to your house, {/p} to your party\n\nAt most 5 lines in 5 seconds, 200 letters each." }
      ] }] },

    { id: "help", name: "Help", title: "Something is wrong?", icon: "a_heart", intro: "The quick fixes. If none helps, tell staff with /report.",
      groups: [{ cards: [
        { title: "Quick fixes", icon: "a_heart", wide: true, faq: [
          ["My mouse or keys are stuck", "Press [Ctrl] + [Shift] + [F10] together. That gives them back."],
          ["A key does nothing", "A page or the chat is still open. Press [Esc] once and try again."],
          ["Nobody hears me", "Open the voice settings with [F5] and test your microphone there. Check you are not whispering: [Right Ctrl] changes it."],
          ["The game stutters", "Open [F3], Graphics, and choose **Performance**. Then set a frame limit your computer can hold."],
          ["A part of the screen is in the way", "Type {/ui}: move it, make it smaller or hide it."],
          ["I cannot cast any spell", "You need a working wand ({/wand} shows if it broke; the Blacksmith mends it), and you need to have learned the spell. Check your mana, too."],
          ["Where do I go for my quest?", "Open {/quests}, pick the quest and press **Show me the way**: a gold trail and a marker lead you there."],
          ["My broom does not come", "New students need a flying lesson first. {/flying} tells you who teaches it."],
          ["My health keeps dropping", "You are hungry or thirsty. Eat in the Great Hall with {/eat}."],
          ["Somebody breaks the rules", "Type {/report} and what happened. Staff will see it."]
        ] }
      ] }] }
  ]
};
