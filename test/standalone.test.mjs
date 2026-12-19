import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const preset = JSON.parse(readFileSync(new URL('../VOHAD V5 Standalone.json', import.meta.url)));
const scripts = preset.extensions.regex_scripts;
const byId = new Map(preset.prompts.map(p => [p.identifier, p]));
const order = preset.prompt_order.find(o => o.character_id === 100001).order;
const enabled = order.filter(o => o.enabled).map(o => byId.get(o.identifier));
const instructions = enabled.map(p => p.content).join('\n').replaceAll('{{user}}', 'Rowan');
const classes = ['NORMAL BATTLE', 'MINI-BOSS', 'BOSS', 'CLIMAX BATTLE', 'BATTLE OF HOPES AND DREAMS'];

function compile({ findRegex }) {
    const end = findRegex.lastIndexOf('/');
    return new RegExp(findRegex.slice(1, end), findRegex.slice(end + 1));
}

// Model the built-in Regex passes on an AI reply. Preset scripts have no trim strings or dynamic patterns.
function run(input, { prompt = false, depth = 1, placement = 2 } = {}) {
    let text = input;
    for (const s of scripts) {
        if (s.disabled || !s.placement.includes(placement) || !(prompt ? s.promptOnly : s.markdownOnly)) continue;
        if (s.minDepth != null && depth < s.minDepth || s.maxDepth != null && depth > s.maxDepth) continue;
        text = text.replace(compile(s), (...args) => s.replaceString.replace(/\$(\d+)/g, (_, n) => args[Number(n)] || ''));
    }
    return text;
}

const history = (text, depth = 1) => run(text, { prompt: true, depth });
function example(name) {
    const start = '<!-- VOHD_' + name + '_START -->';
    const end = '<!-- VOHD_' + name + '_END -->';
    assert.ok(instructions.includes(start) && instructions.includes(end));
    return start + instructions.split(start)[1].split(end)[0] + end;
}
const player = example('PLAYER');
const defense = example('DEFENSE');
const result = example('RESULT');
const sheets = Object.fromEntries([...instructions.matchAll(/<!--\n\*\*([\w-]+)\*\*:[\s\S]*?-->/g)].map(m => [m[1], m[0]]));

test('standalone order, toggles and regexes have no Companion dependency', () => {
    assert.equal(byId.size, preset.prompts.length);
    assert.equal(new Set(order.map(o => o.identifier)).size, byId.size);
    for (const item of order) assert.ok(byId.has(item.identifier));
    assert.deepEqual(Object.keys(preset.extensions), ['regex_scripts']);
    assert.doesNotMatch(JSON.stringify(preset), /VOHAD (?:Companion|rules|ENGINE|WORLD)|YOUR JOB THIS REPLY|VOHD_(?!(?:PLAYER|DEFENSE|RESULT)_(?:START|END))\w+|<script\b/i);
    assert.equal(new Set(scripts.map(s => s.id)).size, scripts.length);
    for (const s of scripts) {
        assert.equal(s.disabled, false);
        assert.equal(s.substituteRegex, 0);
        assert.deepEqual(s.trimStrings, []);
        assert.ok(s.markdownOnly || s.promptOnly);
        assert.ok(compile(s));
    }
    assert.equal(enabled.filter(p => p.content?.includes('#### Rule: random encounters')).length, 1);
    for (const p of preset.prompts.filter(p => p.content?.includes('#### Rule: random encounters'))) {
        assert.equal(p.content.match(/\{\{roll 1d100\}\}/g).length, 1);
        assert.match(p.content, /\{\{random::1 enemy/);
    }
    assert.match(instructions, /#### Rule: battle classes/);
    assert.match(instructions, /2–6 words per action/);
    assert.match(instructions, /remove them immediately/);
    assert.match(instructions, /below 100% or when disabled/);
    assert.doesNotMatch(instructions, /SPARE reaction \(adults only\)/);
    assert.match(preset.prompts.find(p => p.content?.includes('#### Rule: DOL Mode')).content, /SPARE reaction \(adults only\).*once/);
});

test('player, defense and result examples render for every class and line ending', () => {
    for (const cls of classes) {
        for (const newline of ['\n', '\r\n']) {
            for (const [phase, raw] of [['player', player], ['defense', defense], ['result', result]]) {
                const html = run(raw.replace('NORMAL BATTLE', cls).replaceAll('\n', newline));
                assert.ok(html.includes('class="vohd-c-ui vohd-c-' + phase + '" data-class="' + cls + '"'));
                assert.doesNotMatch(html, /VOHD_|\$\d+|GM reminder/);
                assert.match(html, /Jimble/);
                if (phase !== 'result') {
                    for (const field of ['HP 20/20', 'LV 1 | Kills 0 | 5 G', 'Jimble | HP 15/15', 'Fizzy Plum x1', 'slippery floor']) {
                        assert.ok(html.includes(field), field);
                    }
                }
            }
        }
    }
    for (const ending of ['VICTORY', 'ESCAPE', 'TRUCE', 'DEFEAT']) {
        const html = run(result.replace('VICTORY', ending) + '\n' + sheets.pc);
        assert.ok(html.includes('class="vohd-c-result-outcome">' + ending + '</div>'));
        assert.match(html, /class="vohd-pc"/);
    }
});

test('solo and party fields stay in the correct menus, including legacy screens', () => {
    const party = player.match(/\[PARTY\]\n[\s\S]*?(?=\[ENEMIES\])/)[0];
    const solo = player.replace(party, '').replace('[TURN]\nCONTROLLING: Rowan\n', '');
    assert.match(run(solo), /data-turn=""/);
    assert.match(run(solo), /data-party=""/);
    assert.match(run(player), /CONTROLLING: Rowan/);
    assert.match(run(player), /AVAILABLE ACTIONS[\s\S]*?Sing a duet/);
    assert.match(run(player), /SPARE STATUS[\s\S]*?0% \| LOCKED/);
    assert.match(run(defense.replace('[ENEMIES]', party + '[ENEMIES]')), /Ari \| HP 18\/18/);
    assert.match(run(defense), /OPPONENTS[\s\S]*?Jimble \| HP 15\/15 \| MERCY 35%/);
    assert.match(run(defense), /ATTACK[\s\S]*?TARGET: PC/);
    const legacy = defense.replace(/\nLV [^\n]+/, '').replace(/\[ENEMIES\]\n[^\n]+\n/, '');
    assert.match(run(legacy), /class="vohd-c-ui vohd-c-defense"/);
    assert.match(run(legacy), /TARGET: PC/);
    const broken = player.replace('[MENU]', '[MISSING]');
    assert.doesNotMatch(run(broken), /vohd-c-player/);
    assert.equal(run(broken + '\n' + player).split('<style>')[0].trim(), broken);
});

test('all six story sheets, game over, and the paused world render from their own markers', () => {
    assert.deepEqual(Object.keys(sheets).sort(), ['a-life', 'location', 'news', 'npc', 'pc', 'scene']);
    const html = run(Object.values(sheets).join('\n') + '\nThe bell rings.');
    for (const key of ['alife', 'location', 'news', 'npc', 'pc', 'scene']) assert.ok(html.includes('class="vohd-' + key + '"'), key);
    assert.match(html, /PLAYER STATUS[\s\S]*?HP 20 \/ 20/);
    assert.match(html, /The bell rings/);
    assert.doesNotMatch(html, /<!--|\$\d+|GM reminder/);
    assert.match(run('<!-- game_over -->'), /vohd-gameover/);
    assert.match(run('Weird Route\nTime stops.'), /vohd-wr/);
});

test('context-only rules select one current tier and the matching reply phase', () => {
    for (const [lv, tier] of [[1, 'Hopes & Dreams'], [2, 'Unease'], [4, 'Unease'], [5, 'Tainted'], [8, 'Tainted'], [9, 'Dread'], [12, 'Dread'], [13, 'Desolation'], [19, 'Desolation'], [20, 'Genocide'], [100, 'Genocide']]) {
        for (const raw of [player, defense, sheets.pc, result + '\n' + sheets.pc]) {
            const changed = raw.replace('LV 1 |', 'LV ' + lv + ' |').replace('* lv: 1', '* lv: ' + lv);
            const prompt = history(changed);
            assert.equal(prompt.match(/\*\*LV /g)?.length, 1);
            assert.ok(prompt.includes('(' + tier + ')'));
            assert.doesNotMatch(history(changed, 3), /GM reminder/);
            assert.doesNotMatch(run(changed), /GM reminder/);
            assert.equal(run(changed, { prompt: true, placement: 1 }), changed);
        }
    }
    assert.match(history(player), /current actor once/);
    assert.match(history(defense), /judge all listed attacks/);
    assert.match(history(result), /rewards are settled/);
    assert.doesNotMatch(history('She reads LV 10 on a sign.'), /GM reminder/);
});

test('history retains battle events and recent numbered options without changing the UI', () => {
    const choices = 'The bell rings.\n\n**What will you do?**\n1. Wait.\n2. Ask Ari.\n3. Duck.\n4. Sing.\n5. Eat the bell.';
    assert.equal(history(choices, 1), choices);
    assert.equal(history(choices, 5).trim(), 'The bell rings.');
    assert.equal(run(choices, { depth: 20 }), choices);
    assert.equal(history('Stock:\n1. Plums\n2. Tea', 10), 'Stock:\n1. Plums\n2. Tea');
    for (const text of [player, defense, result]) {
        assert.equal(history(text, 3), text);
        assert.match(history(text, 9), /Jimble/);
        assert.doesNotMatch(history(text, 9), /VOHD_|\[PC\]|\[MENU\]|\[OPTIONS\]/);
    }
    assert.match(history(result, 9), /VICTORY[\s\S]*?12 G/);
    assert.match(history(result + '\n' + sheets.pc, 9), /\*\*pc\*\*/);
    assert.equal(history(sheets.pc + '\nHello.', 30).trim(), 'Hello.');
});
