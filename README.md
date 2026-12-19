# Checkout the latest Reddit post
https://www.reddit.com/r/SillyTavernAI/comments/1yi3ga4/preset_update_voyage_of_hopes_and_dreams_v4/

# ❤️ Voyage Of Hopes and Dreams

**A whimsical, Undertale/Deltarune-inspired RPG preset for [SillyTavern](https://github.com/SillyTavern/SillyTavern).**

Hiya! 👋

Welcome to **Voyage Of Hopes and Dreams (VOHD)**, a preset built on **u/Kahvana's Voyage** and modified to capture the goofy spirit of Toby Fox's games.

VOHD combines turn-based **FIGHT, ACT, ITEM, and MERCY** combat with Voyage's **A-Life** and **Nemesis** systems to make a living world where NPCs have lives of their own—and might challenge you to a fight because they don't like your shoes.

Both editions use Voyage MD, the expanded five battle classes, short optional story choices and individual party turns. In either edition, a successful SPARE removes the target before enemies attack.

> **Status: Playable WIP.** The core experience is ready to try, but some features still need polishing. Feedback is welcome!

## Choose your V5 preset

| Preset | What you need | How it plays |
| --- | --- | --- |
| [**VOHAD V5 Standalone.json**](./VOHAD%20V5%20Standalone.json) | SillyTavern’s built-in Regex and the scripts bundled in the preset | Type actions in chat. The GM tracks the game in each reply and Regex displays the menus and sheets. |
| [**VOHAD V5.json**](./VOHAD%20V5.json) | [VOHAD Companion](https://github.com/deiomo/VOHADCompanion) with Combat Engine on | Use a clickable HUD. Companion calculates combat results and tracks the party. |

## 📋 Requirements

- **SillyTavern 1.19.1 or newer.**
- **Chat Completion API.** Text Completion is not supported.
- **VOHAD V5 Standalone** uses the included preset scripts and SillyTavern’s built-in roll and random macros. No separate game extension is required.
- **VOHAD V5.json** requires [VOHAD Companion](https://github.com/deiomo/VOHADCompanion) 1.13.0 or newer, with **Combat Engine** turned on.
- **A model that follows long instructions.** Allow room for the preset, character, world info and chat history. The exact token count depends on your model and enabled prompts.

## ✨ What's Inside?

- **Undertale/Deltarune-inspired combat:** FIGHT, ACT, ITEM, MERCY, and alternating PLAYER/DEFENSE phases.
- **Encounters that don't require villains:** Friends, strangers, and otherwise decent people might fight you for ridiculous reasons—or no apparent reason at all.
- **An evolving world:** A-Life gives NPCs activities, goals, relationships, and offscreen developments.
- **Consequences:** Nemesis lets characters remember what happened, change their attitudes, and develop rivalries.
- **LV (Level of Violence):** Your power grows with confirmed kills, while the world becomes increasingly distrustful, quiet, and dark.
- **Actions Lists:** Occasional CYOA-style suggestions, including options that are completely stupid.
- **Optional HTML/regex interfaces:** Battle screens, player status, NPC profiles, scene information, location discoveries, news, and world activity.

## 🚀 Getting started with V5 Standalone

1. Import [**VOHAD V5 Standalone.json**](./VOHAD%20V5%20Standalone.json) under Chat Completion presets and select it. This is the upgrade from v4 Standalone Basic.
2. Allow the preset’s 25 bundled regexes when prompted. In **Extensions → Regex**, check that the preset scripts are enabled. Disable any duplicate global copies of the old battle and tracker regexes.
3. If you have VOHAD Companion installed, switch it off for standalone play. Start a chat and type your action. Opening a menu reveals its contents. For suggested story actions, you can also type the choice number.
4. Keep the PC sheet, combat screen formats and status rules enabled. Select one encounter frequency, or disable all three for story-driven encounters only.

**Quick check.** In an ordinary scene you should see Player Status and the scene sheet. Challenge an NPC to a friendly duel to bring up the player menu. During defense, the incoming pattern, targets, remaining enemies and items should be visible. If you see raw `[CLASS]` and `[MENU]` fields, check the active preset and Regex permissions.

**How state works.** The GM writes the numbers and resolves moves. Each battle screen carries HP, LV, kills, currency, gear, items and enemy MERCY. A result includes an updated PC sheet. The preset’s prompt-only regexes add LV and phase reminders from the previous GM reply, shorten older screens to their narration and remove old suggestion lists. These edits leave the visible chat intact.

## ⚙️ Getting started with V5 and Companion

[**VOHAD V5.json**](./VOHAD%20V5.json) uses the [VOHAD Companion](https://github.com/deiomo/VOHADCompanion) extension's **Combat Engine**. The extension tracks HP, MERCY, items, currency, kills, LV and party turns in code, draws a clickable battle HUD, and the AI only writes the story and judges your actions. Use it if you're tired of the AI forgetting HP or MERCY.

Update Companion and re-import **VOHAD V5.json** to use the latest filters. **Send only the rules each reply needs** is on by default under **Combat Engine**. Turn it off to send all enabled rules.

- Import this preset instead of the classic one, then enable **Combat Engine** in **Extensions → VOHAD Companion**.
- Don't use the battle-screen regex scripts with it; the extension draws the HUD.
- **World Trackers (optional):** if your model struggles to write the scene, A-Life, NPC, location and news sheets, enable **World Trackers** in the extension. A separate AI call (it can use a cheaper model) keeps them in a scene bar and a codex instead. In the preset, turn off **Scene Sheet**, **A-Life World Tracker** and **NPC, Location & News Sheets**, and turn on **🛰️ World Trackers by VOHAD Companion**.
- **Random encounters** are rolled by the extension, not the AI: pick how often in **Extensions → VOHAD Companion → Random Encounters** (Normal, Fight anywhere, Chaos or Custom). The AI is only told to start a fight when the roll hits, so it can't skip or invent encounter rolls, and there's a short rest after each fight. Fights NPCs start for their own reasons still happen any time. The VOHAD V5 preset's single **⚔️ Encounters** prompt replaces the three frequency toggles.
- **Story choices** are optional. Enable **❤️ CYOA Suggested Actions ❤️** for five short actions after *What will you do?* in suitable story scenes. Click a button or enter your own action. World Trackers ignore unchosen suggestions.
- **Horny Enemies / DOL mode:** the theme and the foe's gender are rolled once per random encounter and kept for the whole fight (they used to change every reply). Turn on **NSFW Battles (18+)** in the extension: the theme list is built in (untick any you don't want, or add your own), and a slider sets the male/female mix. Also turn on **No game over on party wipe**. **Check my setup** in the extension reminds you of each step.
- For a game using only the preset’s regexes, choose **VOHAD V5 Standalone** above.

## ⚔️ Combat

Combat is a major part of VOHD, and an encounter doesn't automatically mean you've met a bad guy. A friendly NPC might challenge you for a laugh, a misunderstanding, or no reason whatsoever.

### Encounter Frequency

In Standalone, choose one frequency in the prompt list. With Companion, use **Random Encounters** in its settings.

| Mode | Roll | Where | Story replies before the next roll |
| --- | --- | --- | --- |
| **Normal Frequency** (default) | 30% | Dangerous zones | 2 |
| **Fight Anywhere** | 30% | Safe or Dangerous zones | 1 |
| **Chaos Mode** | 50% | Dangerous zones | 0 |

A story fight can happen in any zone. A random roll never interrupts an active battle.

### PLAYER Phase

On your turn, choose a command or use the surroundings listed under **ENV**.

| Command | What it does |
| --- | --- |
| **FIGHT** | Attack an opponent to reduce their HP. |
| **ACT** | Interact with an opponent through words, gestures, tricks, jokes, and other creative actions. **CHECK** reveals clues about how to pacify them, but uses your turn. |
| **ITEM** | Use something from your inventory. |
| **MERCY** | **SPARE** an opponent once their individual MERCY meter reaches **100%**. Sparing takes a turn; reaching 100% alone doesn't end their participation. |

ACT options are **suggestions**, not a restricted command list. You're welcome to invent your own actions and see what happens.

### DEFENSE Phase

Once all conscious party members have acted, remaining enemies who can attack take their turn. The PLAYER menu is replaced by **DEFENSE MODE**, offering:

- **DODGE** — avoid the incoming attack.
- **BLOCK** — reduce or prevent damage.
- **ITEM** — use an appropriate item defensively.
- **ENV** — use the surroundings or take cover.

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

LV isn't a traditional experience-point system. It increases when the PC or a companion under their command causes **confirmed kills**, not when enemies are spared or nonlethally defeated.

**Every 3 kills increases LV by 1.** LV never decreases.

As LV rises, the PC becomes stronger, but the world gradually changes. Whimsical scenes become less common, NPCs grow more suspicious or afraid, and once-lively places may become deserted.

| LV | Atmosphere |
| --- | --- |
| **1** | Innocence — colorful, lively, and absurd. |
| **2–4** | Unease — subtle tension and growing distrust. |
| **5–8** | Tainted — darker narration and increasingly visible power. |
| **9–12** | Dread — fear spreads; familiar places grow quieter. |
| **13–19** | Desolation — a lonely, oppressive world. |
| **20+** | **Genocide** — eerie silence and profound consequences. |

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

The Standalone preset includes HTML and Regex displays for the following screens.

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

**VOHAD V5 Standalone**
- The GM handles arithmetic, party turns and history. Check the latest screen if a long fight drifts. Correct mistakes in the original reply or regenerate it before continuing.
- The regexes depend on consistent labels and section order. They can display state and add reminders, but the model can still miss a rule. Full reply templates stay in the preset for every phase.
- Swiping can reroll dice. The standalone edition has no external save state or automatic replay of past calculations.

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
