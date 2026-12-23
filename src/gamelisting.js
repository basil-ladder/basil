import { html, render } from 'lit-html';
import { dataBaseUrl, formatMinutes, icon, racecol, racename, raceDice, rankcol } from './common.js';
import { hidePreview, showPreview } from './replaypreview.js';

// The server reuses these 14 files in turn, 12 hours of games each, so their order says nothing about their age.
const blockUrls = Array.from({ length: 14 }, (_, i) => dataBaseUrl + "stats/games_block_" + i + ".json");
const maxAgeSeconds = 7 * 86400;
const viewerUrl = "https://dgant.github.io/openbw-replay-viewer/?rep=";
const timeFormat = new Intl.DateTimeFormat(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" });
const fullFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

const botCell = bot => html`
<td class="bot ${racecol(bot.race)}">
    <div>
        <span class="rank ${rankcol(bot.rank)}">${bot.rank}</span>
        <a class="name${bot.winner ? " winner" : ""}" href="/bot.html?bot=${encodeURIComponent(bot.name)}" title=${bot.name + " (" + racename(bot.race) + ")"}>${bot.name}</a>
        ${bot.randomBot ? raceDice("Random race, played " + racename(bot.race)) : ""}
        ${bot.crashed ? html`<span class="crashed" title="Crashed">${icon("car-crash")}</span>` : ""}
    </div>
</td>`;

const unitBadge = (show, name, text) => show ? html`<span title=${text}>${icon(name)}</span>` : "";

const row = game => {
    // Winner first, so the eye finds the result without looking for an icon. Crashes can leave no winner.
    const [first, second] = game.botB.winner ? [game.botB, game.botA] : [game.botA, game.botB];
    const ended = new Date(game.timestamp * 1000);
    // Both replays show the same game, the winner's runs a bit longer. A crashed bot's replay may be missing.
    const replayUrl = (first.crashed && !second.crashed ? second : first).replayUrl;
    return html`
<tr>
    ${botCell(first)}
    ${botCell(second)}
    <td class="map" title=${game.map}>${game.map}</td>
    <td class="ended" title=${fullFormat.format(ended)}>${timeFormat.format(ended)}</td>
    <td class="time">
        <span class="badges">
            ${unitBadge(game.notPlayed, "poo-storm", "Did not start: a bot crashed early")}
            ${unitBadge(game.realTimeout, "fish", "Timed out (real time)")}
            ${unitBadge(game.frameTimeout, "stopwatch", "Timed out (in-game)")}
            ${unitBadge(game.nukes > 1, "radiation", game.nukes + " nukes")}
            ${unitBadge(game.mm >= 400, "biohazard", game.mm + " Marines + Medics")}
            ${unitBadge(game.cruisercarrier >= 20, "fighter-jet", game.cruisercarrier + " Battlecruisers + Carriers")}
            ${unitBadge(game.arbiter >= 10, "user-secret", game.arbiter + " Arbiters")}
            ${unitBadge(game.lurkers >= 100, "spider", game.lurkers + " Lurkers")}
            ${unitBadge(game.queens >= 80, "chess-queen", game.queens + " Queens")}
            ${unitBadge(game.guardians >= 10, "pastafarianism", game.guardians + " Guardians")}
            ${unitBadge(game.defilers >= 10, "smog", game.defilers + " Defilers")}
        </span>
        <span class="duration" title="Game length">${icon("hourglass-half")}</span>${game.gameTime || "–"}
    </td>
    <td class="actions">
        ${game.validGame ? html`
        <a href=${viewerUrl + encodeURIComponent(replayUrl)} target="_blank" aria-label="Watch replay"
            @pointerenter=${e => showPreview(e, replayUrl)} @pointerleave=${hidePreview} @click=${hidePreview}>${icon("eye")}</a>
        <a href=${replayUrl} title="Download replay">${icon("download")}</a>` : ""}
    </td>
</tr>`;
};

const filterControls = (maps, state, update) => html`
<div class="game-filters">
    <input type="search" placeholder="Search bot" .value=${state.search}
        @input=${e => update({ search: e.target.value })}>
    <select @change=${e => update({ map: e.target.value })}>
        <option value="">All maps</option>
        ${maps.map(m => html`<option ?selected=${m === state.map}>${m}</option>`)}
    </select>
</div>`;

// A week has over 7000 games; building all their rows at once would block the page.
const moreRows = 500;

const view = (games, maps, state, update, hideFilters) => {
    const search = state.search.trim().toLowerCase();
    const matches = games.filter(g => (!state.map || g.map === state.map) &&
        (!search || g.botA.name.toLowerCase().includes(search) || g.botB.name.toLowerCase().includes(search)));
    const remaining = matches.length - state.rows;
    return html`
${hideFilters ? "" : filterControls(maps, state, update)}
<table class="games">
    <thead>
        <tr>
            <th colspan="2">Bots</th>
            <th>Map</th>
            <th class="ended">Ended</th>
            <th class="time">Time</th>
            <th class="actions"><span class="sr-only">Replay</span></th>
        </tr>
    </thead>
    <tbody>${matches.slice(0, state.rows).map(row)}</tbody>
</table>
${matches.length === 0 ? html`<p class="no-games">No games match.</p>` : ""}
${remaining > 0 ? html`
<button class="show-more" @click=${() => update({ rows: state.rows + moreRows })}>Show ${Math.min(moreRows, remaining)} more of ${matches.length} games</button>` : ""}`;
};

function parseGames(data) {
    const { results, maps, bots } = data;
    return results.map(g => {
        const [botA, botB] = [g.botA, g.botB].map(botResult => {
            const bot = bots[botResult.botIndex];
            return {
                name: bot.name,
                winner: botResult.winner,
                crashed: botResult.crashed,
                race: botResult.race || bot.race,
                randomBot: botResult.race && botResult.race !== bot.race,
                rank: bot.rank
            };
        });
        const map = maps[g.mapIndex];
        const events = g.gameEvents && g.gameEvents.reduce((acc, e) => {
            const m = acc[e.unit] = (acc[e.unit] || {});
            m[e.event] = e.amount;
            return acc;
        }, {}) || {};
        botA.replayUrl = dataBaseUrl + "bots/" + botA.name + "/" + botA.name + " vs " + botB.name + " " + map + " " + g.gameHash + ".rep";
        botB.replayUrl = dataBaseUrl + "bots/" + botB.name + "/" + botB.name + " vs " + botA.name + " " + map + " " + g.gameHash + ".rep";
        return {
            botA: botA,
            botB: botB,
            timestamp: g.endedAt,
            gameTime: g.frameCount ? formatMinutes(g.frameCount / 24) : undefined,
            notPlayed: !g.frameCount,
            validGame: !g.invalidGame && !g.realTimeout,
            realTimeout: g.realTimeout,
            frameTimeout: g.frameTimeout,
            map: map,
            nukes: events[14] && events[14][6],
            mm: (events[0] ? events[0][2] : 0) + (events[34] ? events[34][2] : 0),
            cruisercarrier: (events[72] ? events[72][2] : 0) + (events[12] ? events[12][2] : 0),
            arbiter: events[71] && events[71][2],
            lurkers: events[103] && events[103][2],
            queens: events[45] && events[45][2],
            guardians: events[44] && events[44][2],
            defilers: events[46] && events[46][2],
        };
    });
}

const sourceRefText = document.querySelector("#srcRef");
if (sourceRefText) {
    render(html`Source files, 12 hours each: ${blockUrls.map((url, i) => html`<a href=${url}>${i}</a> `)}`, sourceRefText);
}

async function fetchBlock(url) {
    // Without "no-cache" the browser may keep a file for hours after the server replaced it with newer games.
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) throw new Error(url + ": HTTP " + response.status);
    return (await response.json()).games;
}

async function fetchBlocks() {
    const results = await Promise.allSettled(blockUrls.map(fetchBlock));
    const failed = results.filter(r => r.status === "rejected");
    failed.forEach(r => console.error(r.reason));
    if (failed.length === results.length) throw new Error("No game file could be loaded");
    return { blocks: results.filter(r => r.status === "fulfilled").map(r => r.value), incomplete: failed.length > 0 };
}

let blocksRequest;

function renderGameListing({ filter, hideFilters, initialRows = 100 } = {}) {
    const container = document.querySelector("#gamesTable");
    blocksRequest = blocksRequest || fetchBlocks();
    blocksRequest.then(({ blocks, incomplete }) => {
        // After a server downtime some files still hold games from an earlier week.
        const oldest = Date.now() / 1000 - maxAgeSeconds;
        let games = blocks.flatMap(parseGames)
            .filter(g => g.timestamp >= oldest)
            .sort((a, b) => b.timestamp - a.timestamp);
        if (filter) games = filter(games);
        const maps = [...new Set(games.map(g => g.map))].sort();
        const state = { search: "", map: "", rows: initialRows };
        const update = change => {
            Object.assign(state, change);
            render(html`
${incomplete ? html`<p class="no-games">Some games could not be loaded. Reload the page to try again.</p>` : ""}
${view(games, maps, state, update, hideFilters)}`, container);
        };
        update({});
    }).catch(e => {
        console.error(e);
        render(html`<p class="no-games">Could not load the games. Please try again later.</p>`, container);
    });
}

export default renderGameListing;
