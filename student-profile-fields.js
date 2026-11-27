/**
 * Browser mirror of ESEMI-API/student-profile-fields.js — keep in sync with SQL Students table.
 */
(function (global) {
  const STUDENT_PROFILE_SECTIONS = [
    { id: "personal", title: "Personal Information" },
    { id: "address", title: "Address" },
    { id: "background", title: "Previous School" },
    { id: "father", title: "Father / Guardian" },
    { id: "mother", title: "Mother / Guardian" },
    { id: "emergency", title: "Emergency & Pickup" },
    { id: "documents", title: "Documents & Photo" },
    { id: "enrollment", title: "Class Enrollment" },
  ];

  const STUDENT_PROFILE_FIELDS = [
    { key: "firstName", column: "FirstName", label: "First Name", section: "personal", type: "text", maxLen: 50, required: true, studentEditable: false, adminEditable: true },
    { key: "middleName", column: "MiddleName", label: "Middle Name", section: "personal", type: "text", maxLen: 50, studentEditable: false, adminEditable: true },
    { key: "lastName", column: "LastName", label: "Last Name", section: "personal", type: "text", maxLen: 50, required: true, studentEditable: false, adminEditable: true },
    { key: "sex", column: "Sex", label: "Sex", section: "personal", type: "select", options: ["", "Male", "Female"], maxLen: 50, studentEditable: true },
    { key: "dateOfBirth", column: "DateOfBirth", label: "Date of Birth", section: "personal", type: "date", studentEditable: true },
    { key: "placeOfBirth", column: "PlaceOfBirth", label: "Place of Birth", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "countyOfOrigin", column: "CountyOfOrigin", label: "County of Origin", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "nationality", column: "Nationality", label: "Nationality", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "idNo", column: "IDNo", label: "ID Number", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "language", column: "Language", label: "Language", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "otherLanguges", column: "OtherLanguges", label: "Other Languages", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "sufferFromDisability", column: "SufferFromDisability", label: "Suffer From Disability", section: "personal", type: "select", options: ["", "Yes", "No"], maxLen: 50, studentEditable: true },
    { key: "disability", column: "Disability", label: "Disability (if any)", section: "personal", type: "text", maxLen: 50, studentEditable: true },
    { key: "street", column: "Street", label: "Street", section: "address", type: "text", maxLen: 50, studentEditable: true },
    { key: "city", column: "City", label: "City", section: "address", type: "text", maxLen: 50, studentEditable: true },
    { key: "county", column: "County", label: "County", section: "address", type: "text", maxLen: 50, studentEditable: true },
    { key: "homeAddress", column: "HomeAddress", label: "Home Address", section: "address", type: "text", maxLen: 50, studentEditable: true },
    { key: "homePhone", column: "HomePhone", label: "Home Phone", section: "address", type: "text", maxLen: 50, studentEditable: true },
    { key: "lastSchoolAttended", column: "LastSchoolAttended", label: "Last School Attended", section: "background", type: "text", maxLen: 50, studentEditable: true },
    { key: "yearAttendedLastSchool", column: "YearAttendedLastSchool", label: "Year Attended Last School", section: "background", type: "text", maxLen: 50, studentEditable: true },
    { key: "principalName", column: "PrincipalName", label: "Principal Name", section: "background", type: "text", maxLen: 50, studentEditable: true },
    { key: "reasonForLeaving", column: "ReasonForLeaving", label: "Reason for Leaving", section: "background", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherName", column: "FatherName", label: "Father's Name", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherAddress", column: "FatherAddress", label: "Father's Address", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherOccupation", column: "FatherOccupation", label: "Father's Occupation", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherEmployer", column: "FatherEmployer", label: "Father's Employer", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherContact", column: "FatherContact", label: "Father's Contact", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherEmail", column: "FatherEmail", label: "Father's Email", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "fatherNationality", column: "FatherNationality", label: "Father's Nationality", section: "father", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherName", column: "MotherName", label: "Mother's Name", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherAddress", column: "MotherAddress", label: "Mother's Address", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherOccupation", column: "MotherOccupation", label: "Mother's Occupation", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherEmployer", column: "MotherEmployer", label: "Mother's Employer", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherContact", column: "MotherContact", label: "Mother's Contact", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherEmail", column: "MotherEmail", label: "Mother's Email", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "motherNationality", column: "MotherNationality", label: "Mother's Nationality", section: "mother", type: "text", maxLen: 50, studentEditable: true },
    { key: "emergencyContactName", column: "EmergencyContactName", label: "Emergency Contact Name", section: "emergency", type: "text", maxLen: 50, studentEditable: true },
    { key: "emergencyContactNo", column: "EmergencyContactNo", label: "Emergency Contact No.", section: "emergency", type: "text", maxLen: 50, studentEditable: true },
    { key: "emergencyContactRelation", column: "EmergencyContactRelation", label: "Emergency Contact Relation", section: "emergency", type: "text", maxLen: 50, studentEditable: true },
    { key: "pickUpPerson", column: "PickUpPerson", label: "Authorized Pick-up Person", section: "emergency", type: "text", maxLen: 250, studentEditable: true },
  ];

  const STUDENT_IMAGE_FIELDS = [
    { key: "photoBase64", column: "Photo", label: "Profile Photo", hasKey: "hasPhoto", studentVisible: true },
    { key: "imageRecomLastSchBase64", column: "ImageRecomLastSch", label: "Recommendation from Last School", hasKey: "hasImageRecomLastSch", studentVisible: false },
    { key: "imageTranscriptBase64", column: "ImageTranscript", label: "Transcript Image", hasKey: "hasImageTranscript", studentVisible: false },
    { key: "imageMedCertificateBase64", column: "ImageMedCertificate", label: "Medical Certificate", hasKey: "hasImageMedCertificate", studentVisible: false },
    { key: "imageReportCardBase64", column: "ImageReportCard", label: "Report Card Image", hasKey: "hasImageReportCard", studentVisible: false },
  ];

  function visibleImageFields(studentPortal) {
    return studentPortal ? STUDENT_IMAGE_FIELDS.filter((img) => img.studentVisible) : STUDENT_IMAGE_FIELDS;
  }

  function fieldsForSection(sectionId) {
    return STUDENT_PROFILE_FIELDS.filter((f) => f.section === sectionId);
  }

  function formatDisplayValue(field, value) {
    if (value === null || value === undefined || value === "") return "—";
    if (field.type === "date") {
      const d = new Date(value);
      return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleDateString();
    }
    return String(value);
  }

  function escAttr(value) {
    return String(value ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function escHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inputId(prefix, key) {
    return `${prefix}${key.charAt(0).toUpperCase()}${key.slice(1)}`;
  }

  function renderFieldInput(field, prefix, value) {
    const id = inputId(prefix, field.key);
    const val = value ?? "";
    const req = field.required ? " required" : "";
    if (field.type === "select") {
      const opts = (field.options || []).map((opt) =>
        `<option value="${escAttr(opt)}"${opt === val ? " selected" : ""}>${opt || "—"}</option>`
      ).join("");
      return `<select class="p-input sp-field" id="${id}" data-field="${field.key}" style="width:100%;"${req}>${opts}</select>`;
    }
    if (field.type === "date") {
      const dateVal = val ? String(val).slice(0, 10) : "";
      return `<input class="p-input sp-field" id="${id}" data-field="${field.key}" type="date" value="${escAttr(dateVal)}" style="width:100%;"${req} />`;
    }
    return `<input class="p-input sp-field" id="${id}" data-field="${field.key}" type="text" value="${escAttr(val)}" maxlength="${field.maxLen || 50}" style="width:100%;"${req} />`;
  }

  function safePhotoPreviewSrc(photoBase64) {
    const raw = String(photoBase64 || "").trim();
    if (!raw) return "";
    if (/^data:image\/(jpeg|jpg|png|gif|webp);base64,/i.test(raw)) return raw;
    if (/^[A-Za-z0-9+/=\s]+$/.test(raw) && !raw.includes("<")) {
      return `data:image/jpeg;base64,${raw.replace(/\s+/g, "")}`;
    }
    return "";
  }

  function renderImageField(img, prefix, profile) {
    const id = `${prefix}File_${img.key}`;
    const cameraId = `${id}_camera`;
    const has = profile?.[img.hasKey];
    const previewSrc = safePhotoPreviewSrc(profile?.[img.key]);
    const previewHtml = previewSrc
      ? `<img class="sp-image-preview__img" src="${escAttr(previewSrc)}" alt="${escAttr(img.label)} preview" />`
      : `<span class="sp-image-preview__empty">${has ? "Photo on file — choose a new one to replace" : "No photo yet"}</span>`;
    const isProfilePhoto = img.key === "photoBase64";
    const hint = isProfilePhoto
      ? "Works on laptops and phones. On a phone you can take a new photo or pick one from your gallery."
      : "JPEG, PNG, or WebP — max 4 MB after compression.";
    return `
      <div class="sp-image-field" data-image-field="${escAttr(img.key)}">
        <label class="p-label" for="${id}">${escHtml(img.label)}</label>
        <p class="p-muted" style="margin:0 0 8px;font-size:0.8125rem;">${escHtml(hint)}</p>
        <div class="sp-image-preview" id="${id}_preview">${previewHtml}</div>
        <div class="p-photo-actions">
          <label class="p-btn p-btn--soft p-btn--sm" for="${id}">Choose photo</label>
          ${isProfilePhoto ? `<label class="p-btn p-btn--ghost p-btn--sm" for="${cameraId}">Take photo</label>` : ""}
        </div>
        <input type="file" class="sp-image-input p-photo-input-hidden" id="${id}" data-image-key="${img.key}" accept="image/*" />
        ${isProfilePhoto ? `<input type="file" class="sp-image-input sp-image-input--camera p-photo-input-hidden" id="${cameraId}" data-image-key="${img.key}" accept="image/*" capture="environment" />` : ""}
      </div>`;
  }

  function bindImageFieldPreviews(root) {
    const scope = root || document;
    scope.querySelectorAll(".sp-image-input").forEach((input) => {
      if (input.dataset.previewBound === "1") return;
      input.dataset.previewBound = "1";
      input.addEventListener("change", () => {
        const file = input.files?.[0];
        const field = input.closest("[data-image-field]");
        const preview = field?.querySelector(".sp-image-preview");
        if (!preview) return;
        if (!file) return;
        const url = URL.createObjectURL(file);
        preview.innerHTML = `<img class="sp-image-preview__img" src="${escAttr(url)}" alt="Selected photo preview" />`;
        // Prefer the most recently chosen file when both gallery + camera inputs exist.
        field.querySelectorAll(".sp-image-input").forEach((other) => {
          if (other !== input) other.value = "";
        });
      });
    });
  }

  async function readAndCompressImage(file, {
    maxEdge = 1280,
    quality = 0.82,
    maxBytes = 4 * 1024 * 1024,
  } = {}) {
    if (!file) return null;
    const mime = String(file.type || "").toLowerCase();
    if (mime && !mime.startsWith("image/")) {
      throw new Error("Please choose an image file (JPEG, PNG, or WebP).");
    }
    if (/heic|heif/.test(mime) || /\.heic$/i.test(file.name || "")) {
      throw new Error("This phone photo format (HEIC) is not supported here. Take the photo again, or choose JPEG/PNG from your gallery.");
    }

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Could not read that image. Try JPEG or PNG."));
        el.src = objectUrl;
      });
      const scale = Math.min(1, maxEdge / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height, 1));
      const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
      const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not process image on this device.");
      ctx.drawImage(img, 0, 0, width, height);

      let q = quality;
      let dataUrl = canvas.toDataURL("image/jpeg", q);
      while (dataUrl.length * 0.75 > maxBytes && q > 0.45) {
        q -= 0.08;
        dataUrl = canvas.toDataURL("image/jpeg", q);
      }
      if (dataUrl.length * 0.75 > maxBytes) {
        throw new Error(`${file.name || "Image"} is still too large after compression (max 4 MB). Try a smaller photo.`);
      }
      return dataUrl;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  function renderReadOnlyField(label, value) {
    return `<div><span class="p-label">${escHtml(label)}</span><p class="sp-readonly-value">${escHtml(value || "—")}</p></div>`;
  }

  function renderFormSections(container, {
    prefix = "sp",
    profile = {},
    includeEnrollment = false,
    includeImages = false,
    studentEditableOnly = false,
    includeAdminMeta = false,
  } = {}) {
    if (!container) return;
    const studentPortal = studentEditableOnly && !includeAdminMeta;
    const imageFields = includeImages ? visibleImageFields(studentPortal) : [];
    const showDocuments = includeImages && imageFields.length > 0;

    const html = STUDENT_PROFILE_SECTIONS.filter((section) => {
      if (section.id === "enrollment") return includeEnrollment;
      if (section.id === "documents") return showDocuments;
      if (section.id === "personal" && studentEditableOnly) return true;
      return fieldsForSection(section.id).some((f) => !studentEditableOnly || f.studentEditable);
    }).map((section) => {
      if (section.id === "enrollment") {
        return `
          <div class="admin-block sp-section" data-section="${section.id}">
            <h4>${escHtml(section.title)}</h4>
            <div class="p-field-grid">
              <div><label class="p-label" for="${prefix}AcademicYear">Academic year *</label><select id="${prefix}AcademicYear" class="p-input" style="width:100%;"><option value="">Select year</option></select></div>
              <div><label class="p-label" for="${prefix}Grade">Grade *</label><select id="${prefix}Grade" class="p-input" style="width:100%;"><option value="">Select grade</option></select></div>
              <div><label class="p-label" for="${prefix}Section">Section *</label><select id="${prefix}Section" class="p-input" style="width:100%;"><option value="">Select section</option></select></div>
              <div><label class="p-label" for="${prefix}Session">Session *</label><select id="${prefix}Session" class="p-input" style="width:100%;"><option value="AM" selected>AM</option></select></div>
            </div>
          </div>`;
      }
      if (section.id === "documents") {
        const title = studentPortal ? "Profile Photo" : section.title;
        return `
          <div class="admin-block sp-section" data-section="${section.id}">
            <h4>${escHtml(title)}</h4>
            <div class="p-field-grid">${imageFields.map((img) => renderImageField(img, prefix, profile)).join("")}</div>
          </div>`;
      }
      const allFields = fieldsForSection(section.id);
      const editableFields = allFields.filter((f) => !studentEditableOnly || f.studentEditable);
      const readOnlyFields = studentEditableOnly
        ? allFields.filter((f) => !f.studentEditable)
        : [];
      if (!editableFields.length && !readOnlyFields.length) return "";
      return `
        <div class="admin-block sp-section" data-section="${section.id}">
          <h4>${escHtml(section.title)}</h4>
          <div class="p-field-grid">
            ${readOnlyFields.map((field) => renderReadOnlyField(field.label, profile[field.key])).join("")}
            ${editableFields.map((field) => `
              <div>
                <label class="p-label" for="${inputId(prefix, field.key)}">${escHtml(field.label)}${field.required ? " *" : ""}</label>
                ${renderFieldInput(field, prefix, profile[field.key])}
              </div>
            `).join("")}
          </div>
        </div>`;
    }).join("");

    const adminMeta = includeAdminMeta ? `
      <div class="admin-block sp-section" data-section="admin-meta">
        <h4>School Records</h4>
        <div class="p-field-grid">
          ${renderReadOnlyField("Student ID", profile.studentId)}
          <div>
            <label class="p-label" for="${prefix}Status">Status</label>
            <input class="p-input sp-field" id="${prefix}Status" data-field="status" type="text" value="${escAttr(profile.status || "")}" maxlength="50" style="width:100%;" />
          </div>
          ${renderReadOnlyField("Date of Entry", profile.dateOfEntry ? formatDisplayValue({ type: "date" }, profile.dateOfEntry) : "—")}
          ${profile.class ? [
            renderReadOnlyField("Grade", profile.class.grade),
            renderReadOnlyField("Section", profile.class.section),
            renderReadOnlyField("Academic Year", profile.class.academicYear),
            renderReadOnlyField("Session", profile.class.session),
            renderReadOnlyField("Semester", profile.class.semester),
          ].join("") : ""}
        </div>
      </div>` : "";

    container.innerHTML = html + adminMeta;
    if (includeImages) bindImageFieldPreviews(container);
  }

  function collectTextPayload(root, { studentEditableOnly = false, includeAdminMeta = false } = {}) {
    const payload = {};
    const scope = root || document;
    STUDENT_PROFILE_FIELDS.forEach((field) => {
      if (studentEditableOnly && !field.studentEditable) return;
      const el = scope.querySelector(`[data-field="${field.key}"]`);
      if (!el) return;
      payload[field.key] = el.value.trim();
    });
    if (includeAdminMeta) {
      const statusEl = scope.querySelector('[data-field="status"]');
      if (statusEl) payload.status = statusEl.value.trim();
    }
    return payload;
  }

  async function collectImagePayload(root, { studentPortal = false } = {}) {
    const payload = {};
    const scope = root || document;
    const allowedKeys = new Set(visibleImageFields(studentPortal).map((img) => img.key));
    const fields = scope.querySelectorAll("[data-image-field]");
    for (const field of fields) {
      const key = field.dataset.imageField;
      if (!allowedKeys.has(key)) continue;
      const inputs = [...field.querySelectorAll(".sp-image-input")];
      const inputWithFile = inputs.find((input) => input.files?.[0]) || null;
      const file = inputWithFile?.files?.[0];
      if (!file) continue;
      payload[key] = await readAndCompressImage(file);
    }
    // Fallback for older markup without data-image-field wrappers
    if (!fields.length) {
      const inputs = scope.querySelectorAll(".sp-image-input");
      for (const input of inputs) {
        if (!allowedKeys.has(input.dataset.imageKey)) continue;
        const file = input.files?.[0];
        if (!file) continue;
        payload[input.dataset.imageKey] = await readAndCompressImage(file);
      }
    }
    return payload;
  }

  function renderProfileView(profile, { studentPortal = false } = {}) {
    const readonlyRows = [
      { label: "Student ID", value: profile.studentId },
      { label: "Status", value: profile.status },
      { label: "Date of Entry", value: profile.dateOfEntry ? formatDisplayValue({ type: "date" }, profile.dateOfEntry) : "—" },
    ];
    if (profile.class) {
      readonlyRows.push(
        { label: "Grade", value: profile.class.grade },
        { label: "Section", value: profile.class.section },
        { label: "Academic Year", value: profile.class.academicYear },
        { label: "Session", value: profile.class.session },
        { label: "Semester", value: profile.class.semester },
      );
    }
    const sections = STUDENT_PROFILE_SECTIONS.filter((s) => s.id !== "enrollment" && s.id !== "documents").map((section) => {
      const fields = fieldsForSection(section.id);
      const items = fields.map((field) =>
        `<div class="p-detail-item"><span class="p-detail-item__label">${escHtml(field.label)}</span><span class="p-detail-item__value">${escHtml(formatDisplayValue(field, profile[field.key]))}</span></div>`
      ).join("");
      return `<section class="p-detail-section"><h4 class="p-detail-section__title">${escHtml(section.title)}</h4><div class="p-detail-grid">${items}</div></section>`;
    }).join("");
    const schoolRecords = `
      <section class="p-detail-section">
        <h4 class="p-detail-section__title">School Records</h4>
        <div class="p-detail-grid">
          ${readonlyRows.map((row) => `<div class="p-detail-item"><span class="p-detail-item__label">${escHtml(row.label)}</span><span class="p-detail-item__value">${escHtml(row.value || "—")}</span></div>`).join("")}
        </div>
      </section>`;
    if (studentPortal) {
      return sections + schoolRecords;
    }
    const docSection = `
      <section class="p-detail-section">
        <h4 class="p-detail-section__title">Documents & Photo</h4>
        <div class="p-detail-grid">
          ${STUDENT_IMAGE_FIELDS.map((img) => `<div class="p-detail-item"><span class="p-detail-item__label">${escHtml(img.label)}</span><span class="p-detail-item__value">${profile[img.hasKey] ? "Uploaded" : "Not uploaded"}</span></div>`).join("")}
        </div>
      </section>`;
    return sections + schoolRecords + docSection;
  }

  global.ESEMI_STUDENT_PROFILE = {
    STUDENT_PROFILE_SECTIONS,
    STUDENT_PROFILE_FIELDS,
    STUDENT_IMAGE_FIELDS,
    fieldsForSection,
    formatDisplayValue,
    renderFormSections,
    collectTextPayload,
    collectImagePayload,
    readAndCompressImage,
    bindImageFieldPreviews,
    renderProfileView,
    inputId,
  };
})(typeof window !== "undefined" ? window : globalThis);
