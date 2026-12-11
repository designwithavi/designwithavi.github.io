/**
 * Task Tracker — the Google Sheets side.
 *
 * Paste this whole file into a new project at https://script.google.com, set your
 * passcode below, then Deploy → New deployment → Web app
 * (Execute as: Me · Who has access: Anyone). Copy the web-app URL it gives you.
 *
 * The first time it runs it creates a spreadsheet called "Task Tracker" in your
 * Google Drive and keeps every task there. Anyone with the tracker link can ADD
 * a task; only someone with the passcode can see the list or change a task.
 */

const PASSCODE = "change-me" // ← pick your own, then deploy

const SHEET = "Tasks"
const HEADERS = ["ID", "Submitted", "Name", "Designation", "Task", "Details", "Importance", "Urgency", "Due date", "Due time", "Status", "Notes", "Updated"]
const LEVELS = ["High", "Medium", "Low"]
const STATUSES = ["New", "In progress", "Waiting", "Done"]

function sheet_() {
  const props = PropertiesService.getScriptProperties()
  const id = props.getProperty("SHEET_ID")
  if (id) return SpreadsheetApp.openById(id).getSheetByName(SHEET)
  const ss = SpreadsheetApp.create("Task Tracker")
  props.setProperty("SHEET_ID", ss.getId())
  const sh = ss.getSheets()[0]
  sh.setName(SHEET)
  sh.appendRow(HEADERS)
  sh.setFrozenRows(1)
  sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#111111").setFontColor("#ffb24a")
  sh.setColumnWidth(6, 360)
  return sh
}

const json_ = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)
const now_ = () => Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm")

/** Plain text only: trimmed, length-capped, and never read as a formula. */
function text_(v, max) {
  const s = String(v == null ? "" : v).replace(/\s+$/g, "").slice(0, max || 200)
  return "'" + s
}
const pick_ = (v, list, fallback) => (list.indexOf(v) >= 0 ? v : fallback)

function list_() {
  const values = sheet_().getDataRange().getDisplayValues()
  const head = values.shift()
  return values.filter((r) => r[0]).map((r) => head.reduce((o, k, i) => ((o[k] = r[i]), o), {}))
}

function doGet(e) {
  const p = (e && e.parameter) || {}
  if (p.action === "list") {
    if (p.key !== PASSCODE) return json_({ ok: false, error: "locked" })
    return json_({ ok: true, tasks: list_() })
  }
  if (p.action === "setup") {
    const sh = sheet_()
    return json_({ ok: true, sheet: sh.getParent().getUrl() })
  }
  return json_({ ok: true, hello: "Task Tracker" })
}

function doPost(e) {
  let d
  try {
    d = JSON.parse(e.postData.contents)
  } catch (err) {
    return json_({ ok: false, error: "bad request" })
  }
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const sh = sheet_()
    if (d.action === "add") {
      const t = d.task || {}
      if (t.website) return json_({ ok: true }) // a bot filled the hidden field
      if (!t.name || !t.task) return json_({ ok: false, error: "missing" })
      const id = "T" + Date.now().toString(36).toUpperCase()
      sh.appendRow([
        id, now_(), text_(t.name, 80), text_(t.designation, 80), text_(t.task, 140), text_(t.details, 2000),
        pick_(t.importance, LEVELS, "Medium"), pick_(t.urgency, LEVELS, "Medium"),
        text_(t.dueDate, 10), text_(t.dueTime, 5), "New", "", now_(),
      ])
      return json_({ ok: true, id: id })
    }
    if (d.action === "update") {
      if (d.key !== PASSCODE) return json_({ ok: false, error: "locked" })
      const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map((r) => r[0])
      const at = ids.indexOf(d.id)
      if (at < 0) return json_({ ok: false, error: "not found" })
      const row = at + 2
      if (d.status) sh.getRange(row, 11).setValue(pick_(d.status, STATUSES, "New"))
      if (d.notes != null) sh.getRange(row, 12).setValue(text_(d.notes, 2000))
      sh.getRange(row, 13).setValue(now_())
      return json_({ ok: true })
    }
    if (d.action === "unlock") return json_({ ok: d.key === PASSCODE })
    return json_({ ok: false, error: "unknown action" })
  } finally {
    lock.releaseLock()
  }
}
