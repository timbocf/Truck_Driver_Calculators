// split_sleeper_calc.js

const maxTotalDailyHours = 14;
const maxTotalDailyDrivingHours = 11;
const submitBtn = document.getElementById("submitBtn");

// End of first break / start of second break
const firstBreakEndInput = document.getElementById("firstBreakEnd");
const secondBreakStartInput = document.getElementById("secondBreakStart");

// Round to 2 decimal places and drop trailing zeros for display,
// e.g. 8 -> "8", 8.5 -> "8.5", 8.25 -> "8.25".
function formatHours(hours) {
    return String(parseFloat(hours.toFixed(2)));
}

// Work out the elapsed hours between the end of the first break and
// the start of the second break. Returns:
//   null  - neither time is entered (use the typed total instead)
//   NaN   - only one time is entered, or the second break does not
//           start after the first break ends
//   a number of hours otherwise
function hoursBetweenBreaksFromTimes() {
    const endValue = firstBreakEndInput.value;
    const startValue = secondBreakStartInput.value;

    if (endValue === "" && startValue === "") return null;
    if (endValue === "" || startValue === "") return NaN;

    const end = new Date(endValue);
    const start = new Date(startValue);

    if (Number.isNaN(end.getTime()) || Number.isNaN(start.getTime())) return NaN;

    const hours = (start.getTime() - end.getTime()) / (1000 * 60 * 60);
    return hours > 0 ? hours : NaN;
}

// When both times are entered, fill the Total Hours Between Breaks
// box in automatically so the driver can see the number being used.
function updateTotalFromTimes() {
    const hours = hoursBetweenBreaksFromTimes();
    if (hours !== null && !Number.isNaN(hours)) {
        document.getElementById("totalHoursBetweenBreaks").value = formatHours(hours);
    }
}

firstBreakEndInput.addEventListener("change", updateTotalFromTimes);
secondBreakStartInput.addEventListener("change", updateTotalFromTimes);

// Continue button
submitBtn.addEventListener("click", function () {
    calculateRemainingHours();
})

function calculateRemainingHours() {
    const resultBetween = document.getElementById("resultBetween");
    const resultOnduty = document.getElementById("resultOnduty");
    const resultDriving = document.getElementById("resultDriving");

    resultBetween.textContent = "";
    resultOnduty.textContent = "";
    resultDriving.textContent = "";

    const firstBreakInput = document.getElementById("firstBreak");
    const secondBreakInput = document.getElementById("secondBreak");
    const elapsedInput = document.getElementById("totalHoursBetweenBreaks");
    const drivenInput = document.getElementById("hoursDrivenBetweenBreaks");

    // If both break times are entered they decide the total hours
    // between breaks; if only one is entered, that is an error.
    const hoursFromTimes = hoursBetweenBreaksFromTimes();

    if (Number.isNaN(hoursFromTimes)) {
        resultOnduty.textContent = "Please enter both the end time of the first break and the start time of the second break, with the second break starting after the first break ends — or clear both times and type the total hours between breaks yourself.";
        return;
    }

    if (hoursFromTimes !== null) {
        elapsedInput.value = formatHours(hoursFromTimes);
    }

    const inputs = [
        firstBreakInput,
        secondBreakInput,
        elapsedInput,
        drivenInput
    ];

    if (inputs.some(input => input.value.trim() === "" || !input.checkValidity())) {
        resultOnduty.textContent = "Please enter valid hours in every field.";
        return;
    }

    const firstBreakHours = Number(firstBreakInput.value);
    const secondBreakHours = Number(secondBreakInput.value);
    const totalHoursBetweenBreaks = Number(elapsedInput.value);
    const hoursDrivenBetweenBreaks = Number(drivenInput.value);

    const firstStatus = document.getElementById("dutyStatusFirstBreak").value;
    const secondStatus = document.getElementById("dutyStatusSecondBreak").value;

    if (hoursDrivenBetweenBreaks > totalHoursBetweenBreaks) {
        resultOnduty.textContent = "Driving hours cannot exceed elapsed hours.";
        return;
    }

    const firstIsSleeper = firstStatus === "sleeperBerth";
    const secondIsSleeper = secondStatus === "sleeperBerth";

    const firstIsQualifying = firstStatus === "off-duty" || firstIsSleeper;
    const secondIsQualifying = secondStatus === "off-duty" || secondIsSleeper;

    const totalBreakHours = firstBreakHours + secondBreakHours;

    const firstShortSecondLong =
        firstBreakHours >= 2 &&
        firstIsQualifying &&
        secondBreakHours >= 7 &&
        secondIsSleeper;

    const firstLongSecondShort =
        firstBreakHours >= 7 &&
        firstIsSleeper &&
        secondBreakHours >= 2 &&
        secondIsQualifying;

    const validSplit =
        totalBreakHours >= 10 &&
        (firstShortSecondLong || firstLongSecondShort);

    if (!validSplit) {
        resultOnduty.textContent = "Breaks do not qualify for split sleeper.";
        return;
    }

    const remainingWindow = maxTotalDailyHours - totalHoursBetweenBreaks;
    const remainingDriving = Math.min(
        maxTotalDailyDrivingHours - hoursDrivenBetweenBreaks,
        remainingWindow
    );

    if (remainingWindow < 0 || remainingDriving < 0) {
        resultOnduty.textContent = "Entered hours exceed the available HOS limits.";
        return;
    }

    if (hoursFromTimes !== null) {
        resultBetween.textContent = "Time Between Breaks: " + formatHours(totalHoursBetweenBreaks) + " hours";
    }

    resultOnduty.textContent = "14-Hour Window Remaining: " + remainingWindow;
    resultDriving.textContent = "Driving Hours Remaining: " + remainingDriving;
}
