(function initTeacherWarningLetter(global) {
  const WARNING_TYPES = [
    { id: "absence", label: "Absence(s) from class/school without formal excuse(s)" },
    { id: "lateness", label: "Lateness at work" },
    { id: "frequent_excuses", label: "Frequent excuses" },
    { id: "topics", label: "Inability to exhaust periodic topics" },
    { id: "desertion", label: "Desertion of post/duty" },
    { id: "boycott", label: "Boycotting of class or school functions" },
    { id: "negligence", label: "Negligence of duty" },
    { id: "disorderly", label: "Disorderly conduct" },
    { id: "unapproved_absence", label: "Staying away from work longer than approved time" },
    { id: "fraud", label: "Fraud" },
    { id: "class_management", label: "Inability to manage class / poor classroom management" },
    { id: "untidiness", label: "Untidiness" },
    { id: "lessons", label: "Inadequate presentation of lessons" },
    { id: "records", label: "Inadequate record keeping" },
    { id: "late_submission", label: "Untimely submission of Lesson Plan/Grade sheet/Reports" },
    { id: "leave_class", label: "Leaving class to attend personal issues" },
    { id: "dress_code", label: "Wearing of short trousers to school / dress code violation" },
    { id: "betting", label: "\"Betting\" items with students" },
    { id: "word_choice", label: "Using wrong choice of words on students' papers" },
  ];

  const DEFAULT_SCHOOL = {
    name: "ELIZABETH SELE- MULBAH INSTITUTE (ESEMI)",
    addressLine: "LIZ AVENUE, ROYAL COMMUNITY",
    city: "Duazon, Margibi County, Liberia",
    proprietor: "James D. Kanneh",
    proprietorTitle: "Proprietor/Chairman BOD",
  };

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatLetterDate(value) {
    if (!value) return new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    const d = new Date(`${value}T12:00:00`);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  function resolveReasonLabels(primaryId, extraIds) {
    const ids = new Set();
    if (primaryId) ids.add(primaryId);
    (extraIds || []).forEach((id) => ids.add(id));
    return WARNING_TYPES.filter((item) => ids.has(item.id)).map((item) => item.label);
  }

  function buildWarningLetterHtml(options) {
    const school = { ...DEFAULT_SCHOOL, ...(options.school || {}) };
    const title = escapeHtml(options.salutation || "Mr.");
    const teacherName = escapeHtml(options.teacherName || "________________");
    const academicYear = escapeHtml(options.academicYear || "________");
    const letterDate = escapeHtml(formatLetterDate(options.letterDate));
    const logoUrl = escapeHtml(options.logoUrl || "assets/esemilogo.png");
    const reasons = resolveReasonLabels(options.primaryWarningId, options.extraWarningIds);
    const reasonList = reasons.length
      ? reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("")
      : "<li>_______________________________________________</li>";
    const proprietor = escapeHtml(options.proprietor || school.proprietor);
    const proprietorTitle = escapeHtml(options.proprietorTitle || school.proprietorTitle);

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Warning Letter — ${teacherName}</title>
  <style>
    @page { size: letter; margin: 0.75in; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Times New Roman", Times, serif;
      font-size: 12pt;
      line-height: 1.45;
      color: #111;
      background: #f3f4f6;
    }
    .letter-actions {
      text-align: center;
      margin: 16px auto;
      max-width: 8.5in;
    }
    .letter-btn {
      font: 600 14px/1.2 Arial, sans-serif;
      padding: 10px 18px;
      margin: 0 6px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      background: #b91c1c;
      color: #fff;
    }
    .letter-btn--ghost {
      background: #fff;
      color: #374151;
      border: 1px solid #d1d5db;
    }
    .letter {
      max-width: 8.5in;
      margin: 0 auto 24px;
      padding: 0.65in 0.75in 0.85in;
      background: #fff;
      min-height: 10in;
    }
    .letter__head {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 22px;
    }
    .letter__logo {
      width: 78px;
      height: 78px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .letter__school {
      flex: 1;
      text-align: center;
      padding-top: 4px;
    }
    .letter__school h1 {
      margin: 0;
      font-size: 15pt;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      line-height: 1.25;
    }
    .letter__school p {
      margin: 4px 0 0;
      font-size: 11pt;
    }
    .letter__meta {
      margin: 18px 0 24px;
    }
    .letter__salutation {
      margin: 0 0 16px;
    }
    .letter__body p {
      margin: 0 0 14px;
      text-align: justify;
    }
    .letter__reasons {
      margin: 12px 0 18px 28px;
      padding: 0;
    }
    .letter__reasons li {
      margin-bottom: 6px;
    }
    .letter__closing {
      margin-top: 28px;
    }
    .letter__signatures {
      margin-top: 36px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px 40px;
    }
    .letter__sign-line {
      border-bottom: 1px solid #111;
      min-height: 28px;
      margin-bottom: 6px;
    }
    .letter__footer {
      margin-top: 32px;
      font-size: 11pt;
    }
    .letter__proprietor {
      margin-top: 28px;
      font-weight: 700;
    }
    @media print {
      body { background: #fff; }
      .letter-actions { display: none; }
      .letter { margin: 0; padding: 0; max-width: none; min-height: auto; }
    }
  </style>
</head>
<body>
  <div class="letter-actions">
    <button class="letter-btn" type="button" onclick="window.print()">Print / Save as PDF</button>
    <button class="letter-btn letter-btn--ghost" type="button" onclick="window.close()">Close</button>
  </div>
  <article class="letter">
    <header class="letter__head">
      <img class="letter__logo" src="${logoUrl}" alt="School logo" onerror="this.style.display='none'" />
      <div class="letter__school">
        <h1>${escapeHtml(school.name)}</h1>
        <p>${escapeHtml(school.addressLine)}</p>
        <p>${escapeHtml(school.city)}</p>
      </div>
    </header>

    <div class="letter__meta">
      <p>${letterDate}, ${academicYear}</p>
    </div>

    <p class="letter__salutation">Dear ${title} ${teacherName},</p>

    <div class="letter__body">
      <p>We herewith document your continuous breach of the below condition(s):</p>
      <ul class="letter__reasons">${reasonList}</ul>
      <p>This serves as a written warning for your action(s) and you are therefore requested to desist; any reoccurrence will lead to stiffer administrative action against you.</p>
    </div>

    <div class="letter__signatures">
      <div>
        <div class="letter__sign-line"></div>
        <div>Signed:</div>
      </div>
      <div>
        <div class="letter__sign-line"></div>
        <div>Approved:</div>
      </div>
    </div>

    <div class="letter__footer">
      <p>cc: Proprietor / File</p>
      <p class="letter__proprietor">${proprietor}<br />${proprietorTitle}</p>
    </div>
  </article>
</body>
</html>`;
  }

  function openWarningLetter(options) {
    const win = window.open("", "_blank", "noopener,noreferrer,width=900,height=1000");
    if (!win) {
      alert("Please allow pop-ups to print the warning letter.");
      return;
    }
    win.document.open();
    win.document.write(buildWarningLetterHtml(options));
    win.document.close();
    win.focus();
  }

  global.ESEMI_WARNING_LETTER = {
    WARNING_TYPES,
    DEFAULT_SCHOOL,
    buildWarningLetterHtml,
    openWarningLetter,
    resolveReasonLabels,
  };
})(window);
