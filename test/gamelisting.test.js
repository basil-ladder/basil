import { describe, expect, it } from 'vitest';
import { $, $$, loadPage } from './helpers.js';

const bots = [
    { name: 'Alpha', race: 'PROTOSS', rank: 'A' },
    { name: 'Bravo', race: 'TERRAN', rank: 'B' },
    { name: 'Charlie', race: 'RANDOM', rank: 'C' },
];

const now = Math.floor(Date.now() / 1000);

const game = (i, a, b, extra = {}) => ({
    botA: { botIndex: a, winner: false, crashed: false },
    botB: { botIndex: b, winner: true, crashed: false },
    mapIndex: 0,
    gameHash: 'hash' + i,
    endedAt: now - 86400 + i * 60,
    frameCount: 24 * 125,
    ...extra,
});

const block = (results, blockBots = bots) => ({ games: { results, maps: ['Benzene'], bots: blockBots } });

// Files not given are empty; null makes a file fail to load.
async function showBlocks(blocks) {
    const data = {};
    for (let i = 0; i < 14; i++) {
        if (blocks[i] !== null) data[`stats/games_block_${i}.json`] = blocks[i] || block([], []);
    }
    const { default: renderGameListing } = await loadPage('../src/gamelisting.js', { html: '<div id="gamesTable"></div>', data });
    renderGameListing();
    await expect.poll(() => $$('table.games tbody tr').length).toBeGreaterThan(0);
}

const showGames = results => showBlocks({ 0: block(results) });
const rows = () => $$('table.games tbody tr');

describe('game list', () => {
    it('lists the winner first, in bold, with the game time as m:ss', async () => {
        await showGames([game(1, 0, 1)]);
        const [first, second] = $$('td.bot .name');
        expect(first.textContent).toBe('Bravo');
        expect(first.classList.contains('winner')).toBe(true);
        expect(second.classList.contains('winner')).toBe(false);
        expect($('td.time').textContent).toContain('2:05');
    });

    it("links the other bot's replay when the winner crashed", async () => {
        const crashed = game(1, 0, 1);
        crashed.botB.crashed = true;
        await showGames([crashed]);
        const download = $('td.actions a[title="Download replay"]');
        expect(decodeURIComponent(download.getAttribute('href'))).toContain('bots/Alpha/Alpha vs Bravo Benzene hash1.rep');
    });

    it("marks a random bot with a dice and the race it played", async () => {
        const g = game(1, 2, 0);
        g.botA.race = 'ZERG';
        await showGames([g]);
        const cell = $$('td.bot').find(td => td.textContent.includes('Charlie'));
        expect(cell.classList.contains('race_zerg')).toBe(true);
        expect(cell.querySelector('.race-dice').getAttribute('title')).toBe('Random race, played Zerg');
    });

    it('shows 100 games until asked for more', async () => {
        await showGames(Array.from({ length: 720 }, (_, i) => game(i, 0, 1)));
        expect(rows()).toHaveLength(100);
        $('button.show-more').click();
        expect(rows()).toHaveLength(600);
        $('button.show-more').click();
        expect(rows()).toHaveLength(720);
        expect($('button.show-more')).toBeNull();
    });

    it('searches all games, not only the rows shown', async () => {
        await showGames([game(0, 0, 2), ...Array.from({ length: 150 }, (_, i) => game(i + 1, 0, 1))]);
        const search = $('.game-filters input');
        search.value = 'Charlie';
        search.dispatchEvent(new Event('input'));
        expect(rows()).toHaveLength(1);
    });

    it('merges the files newest first, each with its own bot list', async () => {
        await showBlocks({
            0: block([game(3, 0, 1)]),
            5: block([game(1, 0, 1)], [bots[2], bots[0]]),
            13: block([game(2, 0, 1)], [bots[1], bots[2]]),
        });
        expect(rows().map(tr => tr.querySelector('.name').textContent)).toEqual(['Bravo', 'Charlie', 'Alpha']);
    });

    it('leaves out games older than 7 days', async () => {
        await showGames([game(1, 0, 1), game(2, 0, 1, { endedAt: now - 8 * 86400 })]);
        expect(rows()).toHaveLength(1);
    });

    it('shows the other games and a note when a file fails to load', async () => {
        await showBlocks({ 0: block([game(1, 0, 1)]), 4: null });
        expect(rows()).toHaveLength(1);
        expect($('#gamesTable').textContent).toContain('Some games could not be loaded');
    });
});
