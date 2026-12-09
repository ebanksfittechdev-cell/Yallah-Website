# Running the menu from a Google Sheet

The site can read its **Items**, **Options** and **Info** from a Google Sheet. The owner edits the sheet
with their own Google account, and the site picks up changes within about 5 minutes. There's no API key,
no Google Cloud project and no backend. The site reads each tab's "Publish to web" CSV link.

Sections (the page's headings and order) stay in [src/data/sections.js](src/data/sections.js).

## One-time setup (about 10 minutes)

1. **Make the templates:** run `npm run sheet-template`. This writes `sheet-template/items.csv`,
   `options.csv` and `info.csv` from the current menu, so the sheet starts out complete.
2. **Create the sheet:** at [sheets.new](https://sheets.new), make three tabs named **Items**,
   **Options** and **Info**.
3. **Import each tab:** in each tab, choose File → Import → Upload, pick the matching CSV, and choose
   **Replace current sheet**. Turn off "Convert text to numbers, dates and formulas" so prices stay
   as typed.
4. **Publish:** choose File → Share → **Publish to web**. Under "Link", pick the **Items** tab and
   **Comma-separated values (.csv)**, then Publish. Copy the link, and repeat for Options and Info.
   ([Google's help page](https://support.google.com/docs/answer/183965))
5. **Connect the site:** copy `.env.example` to `.env` and paste the three links. When you deploy, add
   the same three variables in your host's settings (Vercel, Netlify and so on), then rebuild.
6. **Give the owner access:** choose Share, add the owner's Gmail address, and pick **Editor**.
   ([Google's help page](https://support.google.com/docs/answer/2494822))
7. **Optional guard rails:**
   - Freeze row 1 with View → Freeze → 1 row.
   - Protect the header row and the `id` column with Data → Protect sheets and ranges.
   - Add dropdowns with Data → Data validation:
     - `section` uses the section ids listed below.
     - `type` uses `one` and `any`.
     - `featured` and `available` use `yes` and `no`.

Leave a link blank in `.env` to use the built-in file for that tab. With no links at all, the site runs
entirely from `src/data/`, as it does today.

## What the owner can edit

### Items tab: one row per dish

| Column | What to put |
|---|---|
| id | Leave existing ids alone: saved orders and the options point at them. Blank on a new dish is fine, because one is made from the section and name. |
| section | One of: `bowls` `wraps` `bite-box` `dinners` `family` `quesadillas` `appetizers` `salads` `sides` `kids` `sweets` |
| name, description | Free text. Commas and quotes are fine. |
| size 1 / price 1 … size 3 / price 3 | A single price goes in **price 1** with **size 1** blank. For sizes, fill both columns of each pair. A size with no price shows "Ask in store". `$` is fine. |
| tags | Comma-separated: `veg` `chicken` `beef` `shrimp` `spicy` |
| icon | Optional; blank uses the section's icon. One of: `bowl` `wrap` `skewer` `plate` `leaf` `soup` `dip` `fries` `box` `feast` `quesadilla` `salad` `mezze` `kids` `shake` `grain` `shrimp` `falafel` `pie` `roll` `pudding` `baklava` `bottle` |
| serves | Family combos only: how many people it feeds. This drives the "How many are eating?" calculator. |
| featured | `yes` puts the dish in the Popular lists. |
| available | `no` hides the dish without deleting it, for when it's sold out or seasonal. |

### Options tab: one row per choice

Rows with the same **group** form one question. The group-level columns only need filling on the
group's first row.

| Column | What to put |
|---|---|
| group | A name for the question, e.g. `wraps.combo`. Keep existing names, because **show if** refers to them. |
| section **or** item | Where the question appears. A section id means every dish in that section; a dish id means just that dish. Fill one, not both. |
| question | The heading the customer sees, e.g. "Make it a bite combo". |
| type | `one` means pick one, and the first row is the default. `any` means tick any number. |
| choice | The choice's label. |
| price | What the choice adds, e.g. `5.99`. Blank means free. |
| hide on order | `yes` keeps the choice off the order summary, for defaults like "As listed". |
| show if | Another group's name. This question only appears once that group is changed from its first choice. The combo dip uses it. |

### Info tab: field | value

`phone`, `address line 1`, `address line 2`, `order online`, `instagram` (handle or link), `facebook` (page link),
`delivery apps` (comma-separated), and one row per day from `sunday` to `saturday`, written like
`11 AM - 8 PM`, `11:30am-9pm` or `closed`. The site builds the call link, map link and Instagram link
from these. A blank or unreadable value keeps the built-in one.

## How it behaves

- **Timing:**
  - Edits show up within about 5 minutes, because Google refreshes published data on its own schedule.
  - A hard refresh won't make it faster.
- **If a row is wrong:**
  - The site skips that row and keeps everything else.
    - Rows that get skipped: a dish with an unknown section or an unreadable price.
    - A choice with an unreadable price is treated as free rather than skipped.
  - Every skipped row is listed in the browser console under "Menu data: N problem(s)".
- **If Google can't be reached:** the site uses the last copy that loaded in that browser, and failing
  that, the built-in files in `src/data/`.
- **What's public:** the published links are read-only and show only what's on the menu anyway.
  Nobody can edit through them.

Code: [src/lib/csv.js](src/lib/csv.js) parses the CSV, [src/lib/sheet.js](src/lib/sheet.js) maps the
columns, and `loadMenu()` in [src/lib/menuData.js](src/lib/menuData.js) fetches the tabs and handles the fallbacks.
