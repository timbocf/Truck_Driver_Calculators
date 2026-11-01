// 34hr Reset Calculator
// 34hr_reset_calculator.js

const nowBtn = document.getElementById("nowBtn");
const calcBtn = document.getElementById("calcBtn");
const timeZoneSelect = document.getElementById("timeZone");

const displayOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short"
};

function getTimeZone() {
    return timeZoneSelect.value;
}

function getTimeZoneOffsetMinutes(date, timeZone) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).formatToParts(date);

    const values = {};
    for (const part of parts) {
        if (part.type !== "literal") values[part.type] = Number(part.value);
    }

    const zonedAsUTC = Date.UTC(
        values.year,
        values.month - 1,
        values.day,
        values.hour,
        values.minute,
        values.second
    );

    return (zonedAsUTC - date.getTime()) / 60000;
}

function parseDateTimeLocal(value, timeZone) {
    if (!value) return null;

    const [datePart, timePart] = value.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hour, minute] = timePart.split(":").map(Number);
    const wallClock = Date.UTC(year, month - 1, day, hour, minute, 0);

    let candidate = new Date(wallClock);

    // Recalculate the offset so DST transitions are handled correctly.
    for (let i = 0; i < 3; i++) {
        const offset = getTimeZoneOffsetMinutes(candidate, timeZone);
        candidate = new Date(wallClock - offset * 60000);
    }

    return candidate;
}

function formatDate(date, timeZone) {
    return new Intl.DateTimeFormat("en-US", {
        ...displayOptions,
        timeZone
    }).format(date);
}

function calculateReset(start) {
    const timeZone = getTimeZone();
    const resetEnd = new Date(start.getTime() + 34 * 60 * 60 * 1000);

    document.getElementById("startTime").textContent = formatDate(start, timeZone);
    document.getElementById("result").textContent = formatDate(resetEnd, timeZone);
}

nowBtn.addEventListener("click", function () {
    calculateReset(new Date());
});

calcBtn.addEventListener("click", function () {
    const start = parseDateTimeLocal(
        document.getElementById("start").value,
        getTimeZone()
    );

    if (!start || Number.isNaN(start.getTime())) return;

    calculateReset(start);
});