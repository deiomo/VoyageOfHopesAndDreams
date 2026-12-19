# Checkout the latest Reddit post
https://www.reddit.com/r/SillyTavernAI/comments/1yi3ga4/preset_update_voyage_of_hopes_and_dreams_v4/

# Check out the Companion Extension!
https://github.com/deiomo/VOHADCompanion

# ❤️ Voyage Of Hopes and Dreams

**A whimsical, Undertale/Deltarune-inspired RPG preset for [SillyTavern](https://github.com/SillyTavern/SillyTavern).**

Hiya! 👋

Welcome to **Voyage Of Hopes and Dreams (VOHD)**, a preset built on **u/Kahvana's Voyage** and modified to capture the goofy spirit of Toby Fox's games.

VOHD combines turn-based **FIGHT, ACT, ITEM, and MERCY** combat with Voyage's **A-Life** and **Nemesis** systems to make a living world where NPCs have lives of their own—and might challenge you to a fight because they don't like your shoes.

With the latest **VOHAD V5** preset and **VOHAD Companion**, the model gets the rules for the current turn and LV. Exploration keeps the examples needed to open a fight. Battles skip story choices and hidden sheet templates. Attack and defense turns share guidance on difficulty and repeated moves.

> **Status: Playable WIP.** The core experience is ready to try, but some features still need polishing. Feedback is welcome!

## 📋 Requirements

- **SillyTavern 1.19.1 or newer.** Tested on 1.19.1. Older versions are untested.
- **Chat Completion API.** Text Completion is not supported.
- **Standalone Basic:** nothing else.
- **VOHAD V5** requires [VOHAD Companion](https://github.com/deiomo/VOHADCompanion) 1.13.0 or newer, with **Combat Engine** turned on.
- **A model that follows long instructions.** Allow room for the preset, character, world info and chat history. The exact token count depends on your model and enabled prompts.

## ✨ What's Inside?

- **Undertale/Deltarune-inspired combat:** FIGHT, ACT, ITEM, MERCY, and alternating PLAYER/DEFENSE phases.
- **Encounters that don't require villains:** Friends, strangers, and otherwise decent people might fight you for ridiculous reasons—or no apparent reason at all.
- **An evolving world:** A-Life gives NPCs activities, goals, relationships, and offscreen developments.
- **Consequences:** Nemesis lets characters remember what happened, change their attitudes, and develop rivalries.
- **LV (Level of Violence):** Your power grows with confirmed kills, while the world becomes increasingly distrustful, quiet, and dark.
- **Actions Lists:** Occasional CYOA-style suggestions, including options that are completely stupid.
- **Optional HTML/regex interfaces:** Battle screens, player status, NPC profiles, scene information, location discoveries, news, and world activity.

## ⚙️ VOHAD V5

[**VOHAD V5.json**](./VOHAD%20V5.json) uses the [VOHAD Companion](https://github.com/deiomo/VOHADCompanion) extension's **Combat Engine**. The extension tracks HP, MERCY, items, currency, kills, LV and party turns in code, draws a clickable battle HUD, and the AI only writes the story and judges your actions. Use it if you're tired of the AI forgetting HP or MERCY.

Update Companion and re-import **VOHAD V5.json** to use the latest filters. **Send only the rules each reply needs** is on by default under **Combat Engine**. Turn it off to send all enabled rules.

- Import this preset instead of the classic one, then enable **Combat Engine** in **Extensions → VOHAD Companion**.
- Don't use the battle-screen regex scripts with it; the extension draws the HUD.
- **World Trackers (optional):** if your model struggles to write the scene, A-Life, NPC, location and news sheets, enable **World Trackers** in the extension. A separate AI call (it can use a cheaper model) keeps them in a scene bar and a codex instead. In the preset, turn off **Scene Sheet**, **A-Life World Tracker** and **NPC, Location & News Sheets**, and turn on **🛰️ World Trackers by VOHAD Companion**.
- **Random encounters** are rolled by the extension, not the AI: pick how often in **Extensions → VOHAD Companion → Random Encounters** (Normal, Fight anywhere, Chaos or Custom). The AI is only told to start a fight when the roll hits, so it can't skip or invent encounter rolls, and there's a short rest after each fight. Fights NPCs start for their own reasons still happen any time. The VOHAD V5 preset's single **⚔️ Encounters** prompt replaces the three frequency toggles.
- **Story choices** are optional. Enable **❤️ CYOA Suggested Actions ❤️** for five short actions after *What will you do?* in suitable story scenes. Click a button or enter your own action. World Trackers ignore unchosen suggestions.
- **Horny Enemies / DOL mode:** the theme and the foe's gender are rolled once per random encounter and kept for the whole fight (they used to change every reply). Turn on **NSFW Battles (18+)** in the extension: the theme list is built in (untick any you don't want, or add your own), and a slider sets the male/female mix. Also turn on **No game over on party wipe**. **Check my setup** in the extension reminds you of each step.
- The basic preset (**VOHAD v4 Standalone Basic.json**) is unchanged and still works without the extension.

## 🚀 Getting Started

1. Open **SillyTavern** and import `VOHAD V5.json` or `VOHAD v4 Standalone Basic.json` using its preset import option.
2. Select the imported preset and start an adventure with your preferred character and scenario.
3. Optionally import the accompanying **Regex** scripts through **Extensions → Regex** to enable the RPG-style visual interfaces.
4. Choose your preferred encounter-frequency toggle. **Frequent** is the intended default. (In VOHAD V5, encounter frequency is set in VOHAD Companion instead.)
5. Start playing!

**Note:** The preset controls the AI's behavior. The visual interface scripts are a separate display layer; importing the preset JSON alone may not enable the HTML panels. The exact setup depends on the files included with the release.

## ⚔️ Combat

Combat is a major part of VOHD, and an encounter doesn't automatically mean you've met a bad guy. A friendly NPC might challenge you for a laugh, a misunderstanding, or no reason whatsoever.

### Encounter Frequency

Choose **one** of these optional settings:

| Mode | What to expect |
| --- | --- |
| **Balanced** | A mix of combat, exploration, conversations, and peaceful moments. |
| **Frequent** *(default)* | Lots of battles, including silly and unexpected challenges. |
| **Extremely Frequent** | Near-constant opportunities to fight, including rapid-fire absurd encounters. |

### PLAYER Phase

On your turn, the combat menu offers four commands:

| Command | What it does |
| --- | --- |
| **FIGHT** | Attack an opponent to reduce their HP. |
| **ACT** | Interact with an opponent through words, gestures, tricks, jokes, and other creative actions. **CHECK** reveals clues about how to pacify them, but uses your turn. |
| **ITEM** | Use something from your inventory. |
| **MERCY** | **SPARE** an opponent once their individual MERCY meter reaches **100%**. Sparing takes a turn; reaching 100% alone doesn't end their participation. |

ACT options are **suggestions**, not a restricted command list. You're welcome to invent your own actions and see what happens.

### DEFENSE Phase

After your action, surviving enemies get their turn. The PLAYER menu is replaced by **DEFENSE MODE**, offering:

- **DODGE** — avoid the incoming attack.
- **BLOCK** — reduce or prevent damage.
- **ITEM** — use an appropriate item defensively.

You can describe *how* you defend. Success depends on plausibility, timing, the environment, and your character's abilities.

> **Vague:** “I dodge.”
>
> **Better:** “I duck beneath the horizontal sword swing.”
>
> **Creative:** “I dive behind the stone pillar to avoid the fireball.”
>
> **Not automatically effective:** “I do seventeen backflips and become invincible.”

After the enemy's attack is resolved, the GM gives some enemy flavor text and returns to the PLAYER phase.

### Winning and Rewards

Win by **defeating opponents** or **sparing them**. Each enemy has their own MERCY percentage, and you must spend an action to SPARE them at 100%.

Winning grants **currency and a chance at items**, whether you use FIGHT or MERCY. The currency's name depends on your setting; it doesn't have to be G.

## ❤️ LV — Level of Violence

LV isn't a traditional experience-point system. It increases when the PC causes **confirmed kills**, not when enemies are spared or nonlethally defeated.

**Every 3 kills increases LV by 1.** LV never decreases.

As LV rises, the PC becomes stronger, but the world gradually changes. Whimsical scenes become less common, NPCs grow more suspicious or afraid, and once-lively places may become deserted.

| LV | Atmosphere |
| --- | --- |
| **1** | Innocence — colorful, lively, and absurd. |
| **2–4** | Unease — subtle tension and growing distrust. |
| **5–8** | Tainted — darker narration and increasingly visible power. |
| **9–12** | Dread — fear spreads; familiar places grow quieter. |
| **13–19** | Desolation — a lonely, oppressive world. |
| **20+** | **The Hollow World** — eerie silence and profound consequences. |

High LV **does not force your character to act violently**. You can still show mercy or try to make amends, but what happened before doesn't simply vanish.

## 🌎 A Living World

### A-Life

Inspired by **S.T.A.L.K.E.R.**'s A-Life system, the world continues beyond your immediate scene. NPCs pursue goals, build relationships, travel, and participate in events that can unfold offscreen.

### Nemesis

Inspired by **Middle-earth: Shadow of Mordor / Shadow of War**, NPCs remember what you do. Their relationships, traits, rivalries, reputation, and positions in the world can change over time.

### Actions Lists

Sometimes the GM will offer a short list of possible actions, ranging from sensible to absolutely ridiculous.

**You're standing in a swimming pool. What will you do?**

1. Swim around.
2. Dive underwater.
3. Splash someone nearby.
4. Relax by the poolside.
5. **Drink all the water in the pool.**

You're free to ignore every option and do something else. These are prompts for creativity, not limits on what you can attempt.

## 🖥️ Optional Visual Interfaces

VOHD includes optional HTML/regex presentation for:

- PLAYER, DEFENSE, and combat result screens
- PC status, HP, LV, kills, currency, equipment, and inventory
- NPC character profiles
- Location discovery sheets
- Scene information
- News bulletins
- A-Life/world activity
- Game Over

The interfaces are primarily **display-only**. Expanding a menu shows information; it does not automatically send an action to the AI. Type your chosen action into the chat as usual.

## ⚠️ Known Limitations / Work in Progress

**Standalone Basic (no extension)**
- **The AI is the game engine.** It tracks HP, MERCY, items and LV itself, and it makes mistakes.
- **Combat is built for one player against many enemies.** Companions don't reliably get their own turns.
- **The visual interfaces need the Regex scripts.** The preset alone shows plain text.

**VOHAD V5 + VOHAD Companion**
- **The engine tracks HP, MERCY, items, gold, LV and party turns in code.** Every companion gets a turn, and the AI can't lose track of the numbers.
- **The AI still decides some things:** what happens in the story, how well an action or defense works, which enemies appear, and what items do. A weak model makes weak calls there.
- **The AI must write small hidden tags at the end of each reply.** If it skips or mangles one, the engine ignores the tag and notes it under the reply. Fix the state with `/vohad` commands, or swipe.
- **Mostly tested with a scripted test AI.** Real models vary. If something breaks, use **Copy debug info** in the extension and include the report in your bug report.

**Both**
- **Balance is still being tuned.**

If you run into bugs or have ideas, feel free to share feedback!

## 🙏 Credits

**Huge thanks to u/Kahvana** for creating the original **Voyage** preset. Without it, there would be no Voyage Of Hopes and Dreams. I also really enjoyed talking with them on Discord! 👋

VOHD takes creative inspiration from **Undertale** and **Deltarune** by Toby Fox, alongside **S.T.A.L.K.E.R.**'s A-Life and **Shadow of Mordor / Shadow of War**'s Nemesis systems.

This is an unofficial, fan-inspired preset and is not affiliated with or endorsed by those games' creators or publishers.

---

**I hope you enjoy the voyage!** ❤️
