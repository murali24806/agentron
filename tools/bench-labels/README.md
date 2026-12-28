# Bench labels

One label per team, 8 per A4 sheet (2 × 4), for sticking on each bench.

```sh
node tools/bench-labels/generate.mjs teams.xlsx      # or teams.csv
```

This writes `tools/bench-labels/out/bench-labels.pdf` (made with Google Chrome) and `bench-labels.html`. The `out/` folder is not committed.

Print the PDF on A4 at **100 % / actual size**, with **margins: none** and **background graphics on**.

## Sheet columns

Headers are matched by name, case-insensitive. Only the team name is required.

| Label shows | Header |
| --- | --- |
| Team no | Exactly `Team Code`, `Team No`, `Team Number` or `Team ID`. If missing, teams are numbered `AG001`, `AG002`, … in sheet order, the same as the admin import. |
| Team name | Contains `team` and `name` |
| Lead | Contains `lead` or `leader` |
| Lab | Contains `lab`, `room` or `venue` |
| Desk | Contains `desk`, `bench` or `table` |

Reading `.xlsx` needs Python with `openpyxl`. Without it, save the sheet as **CSV UTF-8** and pass that instead.

To try the generator, run it on `sample-teams.csv`, which holds made-up teams.

## Design notes

- **Fitting:** long team names, lead names and taglines shrink to fit; taglines wrap to at most two lines.
- **Heroes:** each label gets one hero from the new chibi set: the first of the two the admin import gives each squad. If the sheet is imported in the same order, the bench matches the team dashboard.
- **Taglines:** `taglines.json` holds one line per team, written for that team's name and hero (original lines, not film quotes). A line is used only while its team code still has the same team name in the sheet; any other team gets a general line, and the run lists those codes so you can add them.
