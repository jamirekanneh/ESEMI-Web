(function initHonorCertificatePrint(global) {
  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function periodLabel(cert) {
    const GT = global.ESEMI_GRADE_TERMS;
    if (GT?.periodDisplayLabel) return GT.periodDisplayLabel(cert.semester, cert.period);
    return `Semester ${cert.semester} · ${cert.period}`;
  }

  function resolveLogoSrc() {
    try {
      const base = global.location.pathname.replace(/[^/]*$/, "");
      return `${global.location.origin}${base}assets/esemilogo.png`;
    } catch (_e) {
      return "assets/esemilogo.png";
    }
  }

  const PRINT_WHEN_READY_SCRIPT = `<script>
    function esemiPrintWhenReady() {
      const imgs = Array.from(document.images || []);
      if (!imgs.length) {
        window.focus();
        window.print();
        return;
      }
      let pending = imgs.length;
      const done = () => {
        pending -= 1;
        if (pending <= 0) {
          window.focus();
          window.print();
        }
      };
      imgs.forEach((img) => {
        if (img.complete) done();
        else {
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        }
      });
    }
    window.addEventListener("load", esemiPrintWhenReady);
  <\/script>`;

  function downloadPrintableHtml(html, filename) {
    const safeName = String(filename || "esemi-honor-certificate.html").replace(/[\\/:*?"<>|]+/g, "-");
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = safeName.endsWith(".html") ? safeName : `${safeName}.html`;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    return { mode: "download" };
  }

  function openPrintableHtml(html, options = {}) {
    const filename = options.filename || "esemi-honor-certificate.html";
    const mode = String(options.mode || "print").toLowerCase() === "download" ? "download" : "print";
    if (mode === "download") {
      return downloadPrintableHtml(html, filename);
    }

    const printHtml = html.includes("</body>")
      ? html.replace("</body>", `${PRINT_WHEN_READY_SCRIPT}</body>`)
      : `${html}${PRINT_WHEN_READY_SCRIPT}`;

    try {
      const blob = new Blob([printHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const popup = global.open(url, "_blank");
      if (popup) {
        try { popup.focus(); } catch (_e) { /* ignore */ }
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        return { mode: "popup" };
      }
      URL.revokeObjectURL(url);
    } catch (_e) {
      /* fall through */
    }

    let frame = document.getElementById("esemiHonorCertPrintFrame");
    if (!frame) {
      frame = document.createElement("iframe");
      frame.id = "esemiHonorCertPrintFrame";
      frame.setAttribute("title", "Honor certificate print preview");
      frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
      document.body.appendChild(frame);
    }

    const iframeBlob = new Blob([html], { type: "text/html;charset=utf-8" });
    const iframeUrl = URL.createObjectURL(iframeBlob);
    let settled = false;
    const finishWithDownload = () => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(iframeUrl);
      downloadPrintableHtml(html, filename);
      alert("Print was blocked. The certificate was downloaded — open it on this device to print or share.");
    };

    const failSafe = setTimeout(finishWithDownload, 10000);
    frame.onload = () => {
      if (settled) return;
      clearTimeout(failSafe);
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
        settled = true;
        setTimeout(() => URL.revokeObjectURL(iframeUrl), 60000);
      } catch (_e) {
        finishWithDownload();
      }
    };

    try {
      frame.src = iframeUrl;
      return { mode: "iframe" };
    } catch (_e) {
      clearTimeout(failSafe);
      finishWithDownload();
      return { mode: "download" };
    }
  }

  function certificateFilename(cert, student) {
    const name = String(cert.fullName || student?.fullName || "student")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[\\/:*?"<>|]+/g, "")
      .slice(0, 40) || "student";
    const year = String(cert.academicYear || "year").replace(/\W+/g, "-");
    const kind = cert.certificateType === "high_honor" ? "high-honor" : "honor";
    return `esemi-${kind}-${year}-${name}.html`;
  }

  function buildCertificateHtml(cert, student) {
    const logoSrc = resolveLogoSrc();
    const isHigh = cert.certificateType === "high_honor";
    const title = isHigh ? "Certificate of High Honor" : "Certificate of Honor";
    const subtitle = isHigh ? "High Honor Roll" : "Honor Roll";
    const awarded = cert.awardedAt ? new Date(cert.awardedAt).toLocaleDateString() : new Date().toLocaleDateString();
    const term = `${cert.academicYear} · ${periodLabel(cert)}`;
    const studentName = escapeHtml(cert.fullName || student?.fullName || "Student");
    const classLabel = escapeHtml(cert.classLabel || "");
    const avg = Number(cert.averageScore).toFixed(2);

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} — ${studentName}</title>
  <style>
    @page { size: letter landscape; margin: 0.35in; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      height: auto;
      font-family: Georgia, "Times New Roman", serif;
      color: #1f2937;
      background: #f8fafc;
    }
    .cert {
      width: 100%;
      max-width: 10.3in;
      margin: 0 auto;
      padding: 22px 32px 18px;
      background: #fff;
      border: 6px double #b91c1c;
      outline: 1px solid #fecaca;
      height: 7.4in;
      max-height: 7.4in;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .cert__header {
      display: flex;
      align-items: center;
      gap: 18px;
      text-align: left;
      border-bottom: 2px solid #b91c1c;
      padding-bottom: 12px;
      margin-bottom: 14px;
      flex-shrink: 0;
    }
    .cert__logo {
      width: 78px;
      height: 78px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .cert__header-text {
      flex: 1;
      min-width: 0;
    }
    .cert__school {
      font-family: "Century Gothic", CenturyGothic, "Apple Gothic", "Franklin Gothic Medium", "Avant Garde", sans-serif;
      font-size: 1.45rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: none;
      color: #991b1b;
      margin: 0 0 4px;
      line-height: 1.15;
    }
    .cert__address {
      margin: 0;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 0.82rem;
      line-height: 1.35;
      color: #374151;
    }
    .cert__title {
      text-align: center;
      font-size: 1.75rem;
      margin: 8px 0 4px;
      color: #7f1d1d;
      font-weight: 700;
      flex-shrink: 0;
    }
    .cert__roll {
      text-align: center;
      font-size: 1rem;
      color: #b45309;
      margin: 0 0 12px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      flex-shrink: 0;
    }
    .cert__body {
      text-align: center;
      font-size: 1.02rem;
      line-height: 1.55;
      max-width: 820px;
      margin: 0 auto 12px;
      flex-shrink: 0;
    }
    .cert__name {
      display: block;
      font-size: 1.75rem;
      font-weight: 700;
      margin: 8px 0;
      color: #111827;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 4px;
    }
    .cert__meta {
      display: flex;
      justify-content: center;
      gap: 22px;
      flex-wrap: wrap;
      margin: 8px 0 10px;
      font-size: 0.88rem;
      color: #374151;
      flex-shrink: 0;
    }
    .cert__meta strong { color: #111827; }
    .cert__footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: auto;
      padding-top: 10px;
      border-top: 1px solid #e5e7eb;
      font-size: 0.85rem;
      flex-shrink: 0;
    }
    .cert__sign {
      width: 200px;
      text-align: center;
    }
    .cert__sign-line {
      border-top: 1px solid #374151;
      margin-bottom: 6px;
      height: 1px;
    }
    .cert__seal {
      width: 72px;
      height: 72px;
      border: 3px solid #b91c1c;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.65rem;
      font-weight: 700;
      color: #b91c1c;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      text-align: center;
      line-height: 1.2;
      padding: 6px;
    }
    .cert__actions {
      text-align: center;
      margin: 12px auto;
      max-width: 10.5in;
    }
    .cert__btn {
      font: inherit;
      padding: 10px 18px;
      margin: 0 6px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      background: #b91c1c;
      color: #fff;
      font-weight: 600;
    }
    .cert__btn--ghost {
      background: #fff;
      color: #374151;
      border: 1px solid #d1d5db;
    }
    @media print {
      html, body { background: #fff; height: auto; }
      .cert__actions { display: none !important; }
      .cert {
        border-width: 5px;
        height: 7.5in;
        max-height: 7.5in;
        margin: 0;
        page-break-after: avoid;
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="cert__actions">
    <button class="cert__btn" type="button" onclick="window.print()">Print…</button>
    <button class="cert__btn cert__btn--ghost" type="button" onclick="window.close()">Close</button>
  </div>
  <article class="cert">
    <header class="cert__header">
      <img class="cert__logo" src="${escapeHtml(logoSrc)}" alt="Elizabeth Sele-Mulbah Institute" onerror="this.style.display='none'" />
      <div class="cert__header-text">
        <h1 class="cert__school">Elizabeth Sele-Mulbah Institute</h1>
        <p class="cert__address">
          Liz Avenue, Royal Community<br />
          Duazon, District #1,<br />
          Lower Margibi Country.
        </p>
      </div>
    </header>
    <h2 class="cert__title">${escapeHtml(title)}</h2>
    <p class="cert__roll">${escapeHtml(subtitle)}</p>
    <div class="cert__body">
      This certifies that
      <span class="cert__name">${studentName}</span>
      has achieved distinguished academic performance with a period average of
      <strong>${avg}%</strong>
      across <strong>${cert.subjectCount}</strong> subject(s),
      earning placement on the school's ${escapeHtml(subtitle.toLowerCase())} for outstanding achievement.
    </div>
    <div class="cert__meta">
      <span>Academic Year: <strong>${escapeHtml(cert.academicYear)}</strong></span>
      <span>Term: <strong>${escapeHtml(term)}</strong></span>
      ${classLabel ? `<span>Class: <strong>${classLabel}</strong></span>` : ""}
      ${cert.classRank ? `<span>Class Rank: <strong>#${cert.classRank}</strong></span>` : ""}
    </div>
    <footer class="cert__footer">
      <div class="cert__sign">
        <div class="cert__sign-line"></div>
        <div>Principal</div>
      </div>
      <div class="cert__seal">Official<br />Award</div>
      <div class="cert__sign">
        <div class="cert__sign-line"></div>
        <div>Date: ${escapeHtml(awarded)}</div>
      </div>
    </footer>
  </article>
</body>
</html>`;
  }

  function openCertificate(cert, student, options = {}) {
    if (!cert) {
      alert("Certificate not found. Refresh your profile and try again.");
      return false;
    }
    const html = buildCertificateHtml(cert, student);
    return openPrintableHtml(html, {
      mode: options.mode || "print",
      filename: certificateFilename(cert, student),
    });
  }

  function downloadCertificate(cert, student) {
    return openCertificate(cert, student, { mode: "download" });
  }

  global.ESEMI_HONOR_CERT = {
    openCertificate,
    downloadCertificate,
    buildCertificateHtml,
    openPrintableHtml,
  };
})(window);
