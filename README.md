# Truck Driver HOS Calculators

A mobile-friendly collection of browser-based calculators for truck drivers, built with HTML, JavaScript, and Bootstrap.

The main page brings together a **34-hour reset calculator** and a **split sleeper calculator** in a simple tabbed interface. All calculations run in the browser; no account, backend, or build process is required.

## Calculators

### 34-Hour Reset

Calculate the date and time exactly 34 hours after a reset begins.

1. Enter a date and time in **Reset Start**, then select **Calculate**.
2. Alternatively, select **Start Reset Now** to calculate from the current date and time.
3. Review the displayed start time and reset completion time.

Dates use the device/browser's local time zone, and results use a 24-hour clock. The calculation adds 34 elapsed hours, including when a daylight-saving transition falls within that period.

**Example:** A reset starting Monday at 18:00 finishes Wednesday at 04:00, assuming no time-zone offset change during that period.

### Split Sleeper

Estimate the remaining duty-window and driving time after a pair of breaks.

Enter:

- The length and duty status of the first break.
- The length and duty status of the second break.
- The total hours between the breaks — or, instead, the **end time of the first break** and the **start time of the second break**, and the calculator works out the total hours between them and fills that field in automatically. Enter both times or neither; entering only one is reported as an error, as is a second break that does not start after the first break ends.
- The hours driven between the breaks.

When the two times are used, the results also show the worked-out **Time Between Breaks** in hours.

Use decimal hours for partial hours: **2.5** means two hours and thirty minutes.

The current implementation accepts a break pair when:

- Both breaks are at least two hours.
- At least one break is at least seven hours and marked **Sleeper Berth**.
- The two breaks total at least ten hours.
- The shorter break is marked **Off-Duty** or **Sleeper Berth**.

Either break can be the longer sleeper-berth period.

For an accepted pair, the calculator uses:

| Result | Calculation |
| --- | --- |
| Remaining 14-hour window | 14 minus total hours between breaks |
| Remaining driving time | The smaller of 11 minus hours driven between breaks, or the remaining 14-hour window |

The interface currently labels the first result **On-Duty Hours Remaining**; it represents the calculated time remaining in the duty window.

**Example:** Enter a three-hour off-duty break, a seven-hour sleeper-berth break, eight total hours between breaks, and six hours driven between breaks. The results are **6 hours** remaining in the duty window and **5 hours** of driving time.

## Run Locally

1. Clone this repository or download and extract its ZIP archive.
2. Open `index.html` in a modern web browser.
3. Select a calculator using the tabs at the top of the page.

No package installation or compilation is needed. Keep both JavaScript files alongside `index.html`.

Bootstrap CSS and JavaScript load from the jsDelivr CDN, so an internet connection is needed for the intended styling and tab navigation. The project does not currently include an offline cache.

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Shared page layout, calculator inputs, result cards, and Bootstrap tabs |
| `34hr_reset_calculator.js` | Reset start handling, 34-hour calculation, and formatted date output |
| `split_sleeper_calc.js` | Break-pair checks and remaining-hours calculations |

Legacy local folders named `34hr_reset_calculator`, `split_sleeper_calculator`, and `trip_calculator` are ignored and are not part of the combined application. The combined page loads the two JavaScript files listed above; it does not expose a trip calculator.

## Technology

- HTML5
- Vanilla JavaScript
- Bootstrap 5.3.8 via CDN

There is no application server, database, API key, or package-manager dependency.

## Scope and Limitations

These tools provide arithmetic planning estimates from manually entered values. The split-sleeper checks above describe the current code's behavior, rather than a complete determination of HOS compliance.

The calculators do not read an ELD, track a full duty-status history, calculate weekly cycle availability or recaps, or evaluate other applicable limits and exceptions. They also do not save entries between page loads.

Input validation is limited. Blank, negative, out-of-range, or inconsistent values may produce invalid or misleading results. Enter valid values, ensure driving hours do not exceed total hours between breaks, and verify results against your logs and applicable requirements before relying on them.

## Contributing

Suggestions and improvements are welcome through GitHub issues and pull requests. Include the inputs, expected result, and actual result when reporting a calculation issue.
