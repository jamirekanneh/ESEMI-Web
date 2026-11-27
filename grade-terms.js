/**
 * Shared grade term model for ESEMI portals.
 * Keep in sync with ESEMI-API/grade-utils.js
 */
(function (global) {
  "use strict";

  const SEMESTER_EXAM_PERIOD = {
    1: "Sem. 1 Exam",
    2: "Sem. 2 Exam",
  };

  const CANONICAL_SEMESTER_PERIODS = {
    1: ["1", "2", "3", SEMESTER_EXAM_PERIOD[1]],
    2: ["4", "5", "6", SEMESTER_EXAM_PERIOD[2]],
  };

  const ENTRY_PERIODS_BY_SEMESTER = CANONICAL_SEMESTER_PERIODS;

  const SEMESTER_AVG_SUFFIX = "__sem_avg__";
  const FINAL_AVG_KEY = "__final_avg__";

  const YEAR_GRADE_NOTE =
    "Semester average = (average of period grades + semester exam) ÷ 2. Final average = average of both semester averages.";

  function getPeriodOnlyGrades(semester) {
    const sem = Number(semester);
    if (sem === 1) return ["1", "2", "3"];
    if (sem === 2) return ["4", "5", "6"];
    return [];
  }

  function normalizePeriodValue(semester, period) {
    const sem = Number(semester);
    const raw = String(period ?? "").trim();
    if (!raw) return raw;

    if (/sem\.?\s*1\s*exam|semester\s*1\s*exam|1st\s*sem\.?\s*exam/i.test(raw)) {
      return SEMESTER_EXAM_PERIOD[1];
    }
    if (/sem\.?\s*2\s*exam|semester\s*2\s*exam|2nd\s*sem\.?\s*exam/i.test(raw)) {
      return SEMESTER_EXAM_PERIOD[2];
    }

    const digit = raw.match(/^(\d+)/)?.[1];
    if (digit) {
      if (sem === 1 && ["1", "2", "3"].includes(digit)) return digit;
      if (sem === 2 && ["4", "5", "6"].includes(digit)) return digit;
    }

    if ((CANONICAL_SEMESTER_PERIODS[sem] || []).includes(raw)) return raw;
    return raw;
  }

  function periodSortIndex(semester, period) {
    const sem = Number(semester);
    const canonical = normalizePeriodValue(sem, period);
    const idx = (CANONICAL_SEMESTER_PERIODS[sem] || []).indexOf(canonical);
    return idx >= 0 ? idx : 999;
  }

  function sortPeriodList(semester, periods) {
    return [...periods].sort((a, b) => periodSortIndex(semester, a) - periodSortIndex(semester, b));
  }

  function mergePeriodList(semester, rawPeriods) {
    const sem = Number(semester);
    const merged = new Set(ENTRY_PERIODS_BY_SEMESTER[sem] || []);
    (rawPeriods || []).forEach((raw) => {
      const normalized = normalizePeriodValue(sem, raw);
      if ((ENTRY_PERIODS_BY_SEMESTER[sem] || []).includes(normalized)) {
        merged.add(normalized);
      }
    });
    return sortPeriodList(sem, [...merged]);
  }

  function periodDisplayLabel(semester, period) {
    const sem = Number(semester);
    const canonical = normalizePeriodValue(sem, period);
    if (canonical === SEMESTER_EXAM_PERIOD[1]) return "1st Sem. Exam";
    if (canonical === SEMESTER_EXAM_PERIOD[2]) return "2nd Sem. Exam";
    if (/^\d+$/.test(canonical)) return `Period ${canonical}`;
    return canonical;
  }

  function semesterAverageLabel(semester) {
    return Number(semester) === 1 ? "1st Sem. Average" : "2nd Sem. Average";
  }

  function buildYearGradeTerms() {
    const terms = [];
    [1, 2].forEach((sem) => {
      (ENTRY_PERIODS_BY_SEMESTER[sem] || []).forEach((period) => {
        terms.push({
          key: `${sem}|${period}`,
          semester: sem,
          period,
          label: periodDisplayLabel(sem, period),
          kind: "period",
        });
      });
      terms.push({
        key: `${sem}|${SEMESTER_AVG_SUFFIX}`,
        semester: sem,
        label: semesterAverageLabel(sem),
        kind: "semesterAverage",
      });
    });
    terms.push({
      key: FINAL_AVG_KEY,
      label: "Final Average",
      kind: "finalAverage",
    });
    return terms;
  }

  function periodTermSummary(academicYear, semester, period) {
    const label = periodDisplayLabel(semester, period);
    const yearPart = academicYear ? `${academicYear} / ` : "";
    return `${yearPart}Sem ${semester} / ${label}`;
  }

  function isComputedTranscriptColumn(column) {
    return column?.kind === "semesterAverage" || column?.kind === "finalAverage";
  }

  function computeSemesterAverage(scores, semester) {
    const sem = Number(semester);
    const periodGrades = getPeriodOnlyGrades(sem)
      .map((period) => {
        const numeric = Number(scores?.[`${sem}|${period}`]);
        return Number.isFinite(numeric) ? numeric : null;
      })
      .filter((value) => value != null);

    const examScore = Number(scores?.[`${sem}|${SEMESTER_EXAM_PERIOD[sem]}`]);
    if (!periodGrades.length || !Number.isFinite(examScore)) return "";

    const periodAvg = periodGrades.reduce((sum, value) => sum + value, 0) / periodGrades.length;
    return ((periodAvg + examScore) / 2).toFixed(1);
  }

  function computeYearGradeScores(scores) {
    const out = { ...(scores || {}) };
    [1, 2].forEach((sem) => {
      out[`${sem}|${SEMESTER_AVG_SUFFIX}`] = computeSemesterAverage(out, sem);
    });
    const sem1 = Number(out[`1|${SEMESTER_AVG_SUFFIX}`]);
    const sem2 = Number(out[`2|${SEMESTER_AVG_SUFFIX}`]);
    const finals = [sem1, sem2].filter(Number.isFinite);
    out[FINAL_AVG_KEY] = finals.length
      ? (finals.reduce((sum, value) => sum + value, 0) / finals.length).toFixed(1)
      : "";
    return out;
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fillPeriodSelect(selectEl, semester, periods, placeholder, selected) {
    if (!selectEl) return;
    const sem = Number(semester);
    const sorted = mergePeriodList(sem, periods || []);
    const opts = [`<option value="">${escapeHtml(placeholder || "Select period")}</option>`];
    sorted.forEach((value) => {
      const v = String(value);
      const label = periodDisplayLabel(sem, v);
      const sel = v === String(selected ?? "") ? " selected" : "";
      opts.push(`<option value="${escapeHtml(v)}"${sel}>${escapeHtml(label)}</option>`);
    });
    selectEl.innerHTML = opts.join("");
  }

  function renderYearGradesTable(data, options = {}) {
    const terms = data?.terms || [];
    const rows = data?.rows || [];
    const rowLabel = data?.rowLabel || options.rowLabel || "subject";
    const emptyText = options.emptyText || "No grades found for this year.";
    const showNote = options.showNote !== false;

    if (!rows.length) {
      return `<p class="p-muted">${escapeHtml(emptyText)}</p>`;
    }

    const firstColHeader = rowLabel === "student" ? "Student" : "Subject";
    const headerCells = terms.map((term) => {
      const cls = term.kind === "finalAverage" ? "is-final" : (term.kind === "semesterAverage" ? "is-computed" : "");
      return `<th class="${cls}">${escapeHtml(term.label)}</th>`;
    }).join("");

    const bodyRows = rows.map((row) => {
      const label = rowLabel === "student"
        ? `${escapeHtml(row.studentName || "Student")} <span class="p-muted">(${escapeHtml(row.studentId)})</span>`
        : escapeHtml(row.subject || "—");
      const cells = terms.map((term) => {
        const value = row.scores?.[term.key] ?? "—";
        const cls = term.kind === "finalAverage" ? "is-final" : (term.kind === "semesterAverage" ? "is-computed" : "");
        return `<td class="${cls}">${escapeHtml(value)}</td>`;
      }).join("");
      return `<tr><td>${label}</td>${cells}</tr>`;
    }).join("");

    const noteHtml = showNote
      ? `<p class="year-grades-note">${options.notePrefix || ""}${escapeHtml(YEAR_GRADE_NOTE)}</p>`
      : "";

    return `
      ${noteHtml}
      <div class="year-grades-table-wrap">
        <table class="p-table year-grades-table">
          <thead><tr><th>${firstColHeader}</th>${headerCells}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>`;
  }

  global.ESEMI_GRADE_TERMS = {
    SEMESTER_EXAM_PERIOD,
    CANONICAL_SEMESTER_PERIODS,
    ENTRY_PERIODS_BY_SEMESTER,
    SEMESTER_AVG_SUFFIX,
    FINAL_AVG_KEY,
    YEAR_GRADE_NOTE,
    getPeriodOnlyGrades,
    normalizePeriodValue,
    periodSortIndex,
    sortPeriodList,
    mergePeriodList,
    periodDisplayLabel,
    semesterAverageLabel,
    buildYearGradeTerms,
    periodTermSummary,
    isComputedTranscriptColumn,
    computeSemesterAverage,
    computeYearGradeScores,
    fillPeriodSelect,
    renderYearGradesTable,
  };
})(window);
