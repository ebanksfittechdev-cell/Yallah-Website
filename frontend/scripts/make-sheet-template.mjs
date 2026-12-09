// Writes sheet-template/items.csv, options.csv and info.csv from the local data files,
// ready to import into the Google Sheet. Run: npm run sheet-template
import { mkdirSync, writeFileSync } from 'node:fs'
import { ITEMS } from '../src/data/items.js'
import { OPTIONS } from '../src/data/options.js'
import { INFO } from '../src/data/info.js'
import { toCsv } from '../src/lib/csv.js'
import { INFO_COLUMNS, ITEM_COLUMNS, OPTION_COLUMNS, infoToRows, itemsToRows, optionsToRows } from '../src/lib/sheet.js'

const dir = new URL('../sheet-template/', import.meta.url)
mkdirSync(dir, { recursive: true })
writeFileSync(new URL('items.csv', dir), toCsv(itemsToRows(ITEMS), ITEM_COLUMNS))
writeFileSync(new URL('options.csv', dir), toCsv(optionsToRows(OPTIONS), OPTION_COLUMNS))
writeFileSync(new URL('info.csv', dir), toCsv(infoToRows(INFO), INFO_COLUMNS))
console.log('Wrote sheet-template/items.csv, options.csv, info.csv')
