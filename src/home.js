import { html, render } from 'lit-html';
import { dataBaseUrl, isRecentUpdate, prepareRankingBot, racecol, racename } from './common.js';

const node = document.getElementById("recentUpdates");
const day = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
const time = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

const item = bot => html`
<li>
    <span class="when">${day.format(bot.lastUpdated)}</span>
    <span class="when time">${time.format(bot.lastUpdated)}</span>
    <a class="name-cell ${racecol(bot.race)}" href="/bot.html?bot=${encodeURIComponent(bot.botName)}"
        title=${racename(bot.race)}>${bot.botName}</a>
    <span class="new">${bot.won + bot.lost <= 50 ? "new bot" : ""}</span>
</li>`;

fetch(dataBaseUrl + "stats/ranking.json").then(r => r.json()).then(bots => {
    const recent = bots.map(prepareRankingBot).filter(isRecentUpdate).sort((a, b) => b.lastUpdated - a.lastUpdated);
    render(html`
<h2>Recent bot updates</h2>
${recent.length ? html`<ul class="recent-updates">${recent.map(item)}</ul>`
        : html`<p><small>No bot was updated in the last 5 days.</small></p>`}`, node);
}).catch(e => {
    console.error(e);
    render(html`<p><small>Could not load the recent bot updates.</small></p>`, node);
});

// Twitch is contacted only after this click, so visitors who don't watch are not tracked.
const stream = document.getElementById("stream");
stream.addEventListener("click", e => {
    // Twitch requires 400x300 for its player: in a smaller box the link opens Twitch instead.
    const tooSmall = stream.clientWidth < 400 || stream.clientHeight < 300;
    if (tooSmall || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const player = document.createElement("iframe");
    player.className = "stream";
    player.title = "BASIL live stream on Twitch";
    player.allow = "autoplay; fullscreen";
    player.src = `https://player.twitch.tv/?channel=basilladder&parent=${location.hostname}&autoplay=true`;
    stream.replaceWith(player);
    player.focus();
});
