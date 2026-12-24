import { formatMinutes } from "./common.js";

// The preview is not part of this repository: .github/workflows/pages.yml adds it to the published page.
const playerUrl = "/assets/preview/preview.js";
// Moving the mouse across the list must not start a download for every row it passes.
const delayMs = 200;
// The canvas and the caption below it, as in the styles.
const popupHeight = 292;

let close = () => {};

export const hidePreview = () => close();

export function showPreview(event, replayUrl) {
    hidePreview();
    // Touch screens cannot hover; their taps should just open the viewer.
    if (event.pointerType !== "mouse") return;
    const link = event.currentTarget;
    const timer = setTimeout(() => open(link, replayUrl), delayMs);
    close = () => clearTimeout(timer);
}

function playerName({ name, color }) {
    const element = document.createElement("span");
    element.className = "player";
    element.textContent = name;
    element.style.setProperty("--player-color", color);
    return element;
}

function unitRow(unit) {
    const row = document.createElement("div");
    // Unused places stay, so that a unit type keeps its row.
    if (!unit) return row;
    const icon = document.createElement("img");
    icon.src = unit.icon;
    icon.alt = "";
    row.append(icon, unit.count);
    return row;
}

function showUnits(side, { supply, workers, units }) {
    const total = document.createElement("strong");
    total.textContent = supply;
    side.replaceChildren(total, ...[workers, ...units].map(unitRow));
}

function open(link, replayUrl) {
    const popup = document.createElement("div");
    popup.className = "replay-preview";
    popup.setAttribute("aria-hidden", "true");
    const canvas = document.createElement("canvas");
    const sides = [0, 1].map(() => {
        const side = document.createElement("div");
        side.className = "units";
        return side;
    });
    const caption = document.createElement("div");
    caption.className = "caption";
    const clock = document.createElement("span");
    clock.className = "clock";
    clock.textContent = "Loading…";
    caption.append(clock);
    popup.append(sides[0], canvas, sides[1], caption);

    const { left, top } = link.getBoundingClientRect();
    popup.style.right = document.documentElement.clientWidth - left + 8 + "px";
    popup.style.top = Math.max(8, Math.min(top - popupHeight / 2, window.innerHeight - popupHeight - 8)) + "px";
    document.body.append(popup);

    let closed = false;
    let stop = () => {};
    close = () => {
        closed = true;
        stop();
        popup.remove();
    };

    const fail = error => {
        console.error(error);
        caption.replaceChildren("No preview available");
    };
    import(playerUrl).then(({ playPreview }) => {
        if (closed) return;
        stop = playPreview(canvas, replayUrl, {
            onStart: ([first, second]) => {
                caption.prepend(playerName(first));
                caption.append(playerName(second));
            },
            onUnits: players => sides.forEach((side, i) => showUnits(side, players[i])),
            onTime: seconds => clock.textContent = formatMinutes(Math.floor(seconds)),
            onError: fail,
        });
    }).catch(fail);
}
