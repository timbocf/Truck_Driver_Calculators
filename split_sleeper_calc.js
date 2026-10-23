// split_sleeper_calc.js

const maxTotalDailyHours = 14;
const maxTotalDailyDrivingHours = 11;
const submitBtn = document.getElementById("submitBtn");

// Continue button
submitBtn.addEventListener("click", function () {
    calculateRemainingHours();
})

function calculateRemainingHours() {
    const resultOnduty = document.getElementById("resultOnduty");
    const resultDriving = document.getElementById("resultDriving");

    resultOnduty.textContent = "";
    resultDriving.textContent = "";

    const firstBreakInput = document.getElementById("firstBreak");
    const secondBreakInput = document.getElementById("secondBreak");
    const elapsedInput = document.getElementById("totalHoursBetweenBreaks");
    const drivenInput = document.getElementById("hoursDrivenBetweenBreaks");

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

    resultOnduty.textContent = "14-Hour Window Remaining: " + remainingWindow;
    resultDriving.textContent = "Driving Hours Remaining: " + remainingDriving;
}