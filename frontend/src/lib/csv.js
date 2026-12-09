/**
 * Parse CSV text (as Google Sheets exports it) into an array of row objects
 * keyed by header. Headers are lowercased and trimmed, so "Price 1" -> "price 1".
 * Handles quoted fields containing commas, newlines and doubled quotes ("").
 * Rows that are completely empty are dropped.
 */
export function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (ch === '"') {
        quoted = false
      } else {
        field += ch
      }
    } else if (ch === '"') {
      quoted = true
    } else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += ch
    }
  }
  if (field || row.length) {
    row.push(field)
    rows.push(row)
  }

  const [header = [], ...body] = rows
  const keys = header.map((h) => h.replace(/^﻿/, '').trim().toLowerCase().replace(/\s+/g, ' '))
  return body
    .filter((cells) => cells.some((c) => c.trim()))
    .map((cells) => Object.fromEntries(keys.map((k, i) => [k, (cells[i] ?? '').trim()])))
}

/** Turn an array of objects into CSV text (used to generate the sheet templates). */
export function toCsv(rows, columns) {
  const cell = (v) => {
    const s = v == null ? '' : String(v)
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  return [columns, ...rows.map((r) => columns.map((c) => r[c]))].map((r) => r.map(cell).join(',')).join('\n') + '\n'
}
