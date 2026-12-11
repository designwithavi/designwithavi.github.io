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
 * Files people attach are saved (private to you) in a Drive folder called
 * "Task Tracker — attachments"; links they add are listed with the task.
 */

const PASSCODE = "change-me" // ← pick your own, then deploy

const SHEET = "Tasks"
const HEADERS = ["ID", "Submitted", "Name", "Designation", "Task", "Details", "Importance", "Urgency", "Due date", "Due time", "Status", "Notes", "Updated", "Links", "Files"]
const MAX_FILES = 5
const MAX_BYTES = 10 * 1024 * 1024 // per file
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
  style_(sh)
  return sh
}

/**
 * The look of the sheet: a dark header, readable column widths, and colours that
 * say at a glance what matters — importance and urgency (orange → yellow → grey),
 * status (New orange, In progress amber, Waiting grey, Done green), overdue due
 * dates in red, done rows faded. Safe to run again: it replaces its own rules.
 */
function style_(sh) {
  sh = sh || sheet_()
  const n = HEADERS.length
  const rows = Math.max(sh.getMaxRows() - 1, 1)
  sh.setFrozenRows(1)
  sh.getRange(1, 1, 1, n).setValues([HEADERS])
    .setFontWeight("bold").setFontColor("#ffb24a").setBackground("#141414")
    .setFontFamily("Roboto Mono").setVerticalAlignment("middle")
  sh.setRowHeight(1, 36)
  const widths = [96, 130, 150, 170, 260, 380, 100, 100, 100, 80, 110, 260, 130, 280, 280]
  widths.forEach((w, i) => sh.setColumnWidth(i + 1, w))
  sh.getRange(2, 1, rows, n).setVerticalAlignment("middle").setFontFamily("Roboto")
  sh.getRange(2, 6, rows, 1).setWrap(true)
  sh.getRange(2, 12, rows, 1).setWrap(true)
  sh.getRange(2, 14, rows, 2).setWrap(true).setFontColor("#c2410c")
  sh.getRange(2, 5, rows, 1).setFontWeight("bold")
  sh.getRange(2, 1, rows, 2).setFontColor("#8a8780")
  sh.getRange(2, 13, rows, 1).setFontColor("#8a8780")
  sh.getRange(2, 7, rows, 5).setHorizontalAlignment("center")

  // Status: a dropdown, so it can be changed right here too
  sh.getRange(2, 11, rows, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build()
  )
  sh.getRange(2, 7, rows, 2).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(LEVELS, true).setAllowInvalid(false).build()
  )

  // gentle zebra rows
  sh.getBandings().forEach((b) => b.remove())
  sh.getRange(1, 1, rows + 1, n).applyRowBanding(SpreadsheetApp.BandingTheme.GREY, true, false)
  sh.getRange(1, 1, 1, n).setBackground("#141414").setFontColor("#ffb24a")

  const levels = sh.getRange(2, 7, rows, 2) // Importance, Urgency
  const status = sh.getRange(2, 11, rows, 1)
  const due = sh.getRange(2, 9, rows, 2)
  const rule = SpreadsheetApp.newConditionalFormatRule
  const rules = [
    // done rows fade back (checked first, so they win)
    rule().whenFormulaSatisfied('=$K2="Done"').setFontColor("#9a978f").setRanges([sh.getRange(2, 1, rows, 10), sh.getRange(2, 12, rows, 2)]).build(),
    rule().whenTextEqualTo("Done").setBackground("#2fc77a").setFontColor("#ffffff").setBold(true).setRanges([status]).build(),
    rule().whenTextEqualTo("New").setBackground("#ff6a1f").setFontColor("#ffffff").setBold(true).setRanges([status]).build(),
    rule().whenTextEqualTo("In progress").setBackground("#ffb03a").setFontColor("#1a1a1a").setBold(true).setRanges([status]).build(),
    rule().whenTextEqualTo("Waiting").setBackground("#5a5a5f").setFontColor("#ffffff").setRanges([status]).build(),
    // overdue and not done: red due date
    rule().whenFormulaSatisfied('=AND($K2<>"Done",$I2<>"",DATEVALUE($I2)+IFERROR(TIMEVALUE($J2),0.9999)<NOW())').setBackground("#ffe1dc").setFontColor("#d92d20").setBold(true).setRanges([due]).build(),
    // due within a day: amber
    rule().whenFormulaSatisfied('=AND($K2<>"Done",$I2<>"",DATEVALUE($I2)+IFERROR(TIMEVALUE($J2),0.9999)-NOW()<1)').setBackground("#fff1d6").setFontColor("#b54708").setRanges([due]).build(),
    rule().whenTextEqualTo("High").setBackground("#ffe0cc").setFontColor("#c2410c").setBold(true).setRanges([levels]).build(),
    rule().whenTextEqualTo("Medium").setBackground("#fff4cc").setFontColor("#a16207").setRanges([levels]).build(),
    rule().whenTextEqualTo("Low").setBackground("#eeeeee").setFontColor("#6b6b6b").setRanges([levels]).build(),
  ]
  sh.setConditionalFormatRules(rules)
}

const json_ = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)
const now_ = () => Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm")

/** Plain text only: trimmed, length-capped, and never read as a formula. */
function text_(v, max) {
  const s = String(v == null ? "" : v).replace(/\s+$/g, "").slice(0, max || 200)
  return "'" + s
}
const pick_ = (v, list, fallback) => (list.indexOf(v) >= 0 ? v : fallback)

/** The Drive folder attachments go into (made on first use, private to you). */
function folder_() {
  const props = PropertiesService.getScriptProperties()
  const id = props.getProperty("FOLDER_ID")
  if (id) {
    try { return DriveApp.getFolderById(id) } catch (err) {}
  }
  const f = DriveApp.createFolder("Task Tracker — attachments")
  props.setProperty("FOLDER_ID", f.getId())
  return f
}

/** Only http(s) links, one per line. */
function links_(v) {
  return String(v || "").split(/[\s,]+/).filter((u) => /^https?:\/\/\S+$/i.test(u)).slice(0, 10).join("\n")
}

/** Saves the attached files into the folder; returns "name — url" lines. */
function files_(list, id, who) {
  if (!list || !list.length) return ""
  const folder = folder_()
  return list.slice(0, MAX_FILES).map((f) => {
    const bytes = Utilities.base64Decode(String(f.data || ""))
    if (!bytes.length || bytes.length > MAX_BYTES) return null
    const name = (id + " · " + String(f.name || "file")).replace(/[\\/:*?"<>|]/g, "_").slice(0, 120)
    const file = folder.createFile(Utilities.newBlob(bytes, f.type || "application/octet-stream", name))
    file.setDescription("Sent with task " + id + " by " + who)
    return String(f.name || "file").slice(0, 80) + " — " + file.getUrl()
  }).filter(Boolean).join("\n")
}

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
  if (p.action === "style") {
    style_()
    return json_({ ok: true, styled: true })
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
      const saved = files_(d.files, id, String(t.name).slice(0, 80))
      sh.appendRow([
        id, now_(), text_(t.name, 80), text_(t.designation, 80), text_(t.task, 140), text_(t.details, 2000),
        pick_(t.importance, LEVELS, "Medium"), pick_(t.urgency, LEVELS, "Medium"),
        text_(t.dueDate, 10), text_(t.dueTime, 5), "New", "", now_(),
        text_(links_(t.links), 3000), text_(saved, 3000),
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
