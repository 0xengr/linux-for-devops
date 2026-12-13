/* Build a 7-day Linux for DevOps calendar file in the browser.
   No server. Times are entered in the user's local timezone and written as UTC. */

(function () {
  "use strict";

  var form = document.querySelector("#calendar-form");
  if (!form) return;

  var startDateInput = document.querySelector("#start-date");
  var startTimeInput = document.querySelector("#start-time");
  var endTimeInput = document.querySelector("#end-time");
  var reminderInput = document.querySelector("#reminder");
  var previewList = document.querySelector("#preview-list");
  var status = document.querySelector("#form-status");
  var timezoneNode = document.querySelector("#timezone");
  var home = "https://0xengr.github.io/linux-for-devops/";
  var dayUrls = [
    home + "day-01.html",
    home + "day-02.html",
    home + "day-03.html",
    home + "day-04.html",
    home + "day-05.html",
    home + "day-06.html",
    home + "day-07.html"
  ];

  var timezone = "your device timezone";
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || timezone;
    if (timezone === "Asia/Katmandu") timezone = "Asia/Kathmandu";
  } catch (error) {
    /* Fall back to the text above. */
  }
  if (timezoneNode) timezoneNode.textContent = timezone;

  var titles = [
    "Filesystem and paths",
    "Users, groups, and permissions",
    "Processes and resources",
    "systemd, services, and logs",
    "Networking and SSH",
    "Storage, packages, Bash, and security",
    "Troubleshooting and final project"
  ];

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function toDateInput(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  function tomorrow() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  }

  function parseDate(value) {
    if (!value) return null;
    var parts = value.split("-").map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    return { year: parts[0], month: parts[1], day: parts[2] };
  }

  function parseTime(value) {
    if (!value) return null;
    var parts = value.split(":").map(Number);
    if (parts.length !== 2) return null;
    return { hour: parts[0], minute: parts[1] };
  }

  function readForm() {
    var date = parseDate(startDateInput.value);
    var start = parseTime(startTimeInput.value);
    var end = parseTime(endTimeInput.value);
    if (!date || !start || !end) return null;
    return { date: date, start: start, end: end };
  }

  function dayDate(date, offset, time) {
    return new Date(date.year, date.month - 1, date.day + offset, time.hour, time.minute, 0, 0);
  }

  function utcStamp(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeIcs(text) {
    return text
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");
  }

  function foldLine(line) {
    if (line.length <= 75) return line;
    var parts = [line.slice(0, 75)];
    var rest = line.slice(75);
    while (rest.length) {
      parts.push(" " + rest.slice(0, 74));
      rest = rest.slice(74);
    }
    return parts.join("\r\n");
  }

  function localClock(date) {
    return pad(date.getHours()) + ":" + pad(date.getMinutes());
  }

  function dateLabel(date) {
    return date.toLocaleDateString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function buildDescription(dayNumber, title, start, end, url) {
    var lines = [
      "Linux for DevOps - Day " + dayNumber + ": " + title + ".",
      "",
      "Book: " + url,
      "Tasks: read the lesson. Do the lab before opening solutions. Take the quiz. Write one thing that is still unclear."
    ];

    var minutes = Math.round((end.getTime() - start.getTime()) / 60000);
    if (minutes >= 30) {
      var breakStart = new Date(start.getTime() + (end.getTime() - start.getTime()) / 2 - 5 * 60000);
      var breakEnd = new Date(breakStart.getTime() + 10 * 60000);
      lines.push("Break: " + localClock(breakStart) + "-" + localClock(breakEnd) + ".");
    }

    lines.push("Time zone: " + timezone + ".");
    return lines.join("\n");
  }

  function buildCalendar() {
    var data = readForm();
    if (!data) return null;

    var now = new Date();
    var stamp = utcStamp(now);
    var reminder = Math.max(0, Math.min(120, parseInt(reminderInput.value, 10) || 0));

    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Linux for DevOps//7-Day Challenge//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Linux for DevOps - 7-Day Challenge",
      "X-WR-TIMEZONE:" + timezone
    ];

    for (var i = 0; i < 7; i += 1) {
      var start = dayDate(data.date, i, data.start);
      var end = dayDate(data.date, i, data.end);
      var url = i < dayUrls.length ? dayUrls[i] : home;
      var dateStamp = "" + start.getFullYear() + pad(start.getMonth() + 1) + pad(start.getDate());
      var description = buildDescription(i + 1, titles[i], start, end, url);

      lines.push(
        "BEGIN:VEVENT",
        "UID:linux-devops-day-" + (i + 1) + "-" + dateStamp + "@0xengr.github.io",
        "DTSTAMP:" + stamp,
        "CREATED:" + stamp,
        "LAST-MODIFIED:" + stamp,
        "DTSTART:" + utcStamp(start),
        "DTEND:" + utcStamp(end),
        "SUMMARY:" + escapeIcs("Linux for DevOps - Day " + (i + 1) + ": " + titles[i]),
        "DESCRIPTION:" + escapeIcs(description),
        "LOCATION:Online",
        "URL:" + url,
        "CATEGORIES:Learning,Linux,DevOps",
        "STATUS:CONFIRMED",
        "TRANSP:OPAQUE",
        "SEQUENCE:0",
        "BEGIN:VALARM",
        "TRIGGER:-PT" + reminder + "M",
        "ACTION:DISPLAY",
        "DESCRIPTION:Linux for DevOps starts in " + reminder + " minutes",
        "END:VALARM",
        "END:VEVENT"
      );
    }

    lines.push("END:VCALENDAR");
    return lines.map(foldLine).join("\r\n") + "\r\n";
  }

  function renderPreview() {
    var data = readForm();
    if (!data) {
      previewList.innerHTML = "";
      status.textContent = "Choose a start date and both times.";
      status.className = "form-status error";
      return;
    }

    var start = dayDate(data.date, 0, data.start);
    var end = dayDate(data.date, 0, data.end);
    if (end <= start) {
      previewList.innerHTML = "";
      status.textContent = "The end time must be after the start time.";
      status.className = "form-status error";
      return;
    }

    previewList.innerHTML = "";
    for (var i = 0; i < 7; i += 1) {
      var date = dayDate(data.date, i, data.start);
      var item = document.createElement("li");
      var title = document.createElement("span");
      var when = document.createElement("span");
      title.textContent = "Day " + (i + 1) + ": " + titles[i];
      when.className = "preview-day";
      when.textContent = dateLabel(date) + " · " + startTimeInput.value + "-" + endTimeInput.value;
      item.appendChild(title);
      item.appendChild(when);
      previewList.appendChild(item);
    }

    status.textContent = "Your plan is ready. Download the file and import it into your calendar.";
    status.className = "form-status ok";
  }

  function download() {
    var ics = buildCalendar();
    if (!ics) {
      status.textContent = "Choose a start date and both times.";
      status.className = "form-status error";
      return;
    }

    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "linux-for-devops-7-day.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);

    status.textContent = "Your calendar file is ready. Check your downloads.";
    status.className = "form-status ok";
  }

  startDateInput.value = toDateInput(tomorrow());
  form.addEventListener("input", renderPreview);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (endTimeInput.value <= startTimeInput.value) {
      renderPreview();
      return;
    }
    download();
  });
  renderPreview();
})();
