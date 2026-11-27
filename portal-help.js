(function initPortalHelp() {
  const HELP = {
    admin: {
      dashboard: [
        "Dashboard is the main hub: stats at the top, then Year-end steps, Students tools, uploads, announcements, and Honor roll.",
        "Use the jump links under the stats cards to jump to each panel.",
        "Year-end: Step 1 register year → Step 2 subjects → Step 3 promote → Step 4 graduate.",
        "Student search, edit, password reset, and bulk class portal setup work on both Dashboard and Students.",
      ],
      students: [
        "Search by Student ID or name.",
        "Click + Add New Student to open the enrollment form. Choose year, grade, and section, then Add New Student to save to the database.",
        "Clear Form wipes every field so you can start another student.",
        "Change or reset a student password on this page (or on Dashboard).",
        "Bulk class portal setup activates or resets passwords for a whole class.",
        "Enable or disable portal access from the Actions column.",
        "Edit registration (grade, section, year) from the student edit modal.",
      ],
      teachers: [
        "Add a teacher with an initial password on this page.",
        "Change a teacher password from the Change teacher password section.",
        "Assign class / subject below that — each assignment links a teacher to a grade, section, and subject.",
        "Use Reset Password in the teacher list for a quick password change.",
        "Grades, Transcript, and Warning Letters stay in the left nav for now (may move here later).",
      ],
      grades: [
        "Unpublished Queue: review teacher entries before students see them.",
        "Publish Period: release all unpublished grades for a class term at once.",
        "Missing Grades: roster students with no mark for a subject and period.",
        "Year Summary: full 11-column grid (8 entry grades + calculated averages).",
        "When grades are published, honor certificates (85%+) are issued automatically per period.",
      ],
      transcript: [
        "Search a student, then click Generate Official Transcript.",
        "Grade 12 / graduating: up to 3 years of final averages. Grades 11 and below: current year only.",
        "Edit any cell, ranking, or conduct before print. Print/PDF edits are not saved to the database.",
      ],
      yearend: [
        "Read the blue tip boxes on this page before promoting.",
        "Load Student List → uncheck failures → Promote Checked → Register Unchecked for repeaters.",
        "Graduate is only for final-year students leaving the school.",
        "Student portal passwords stay the same after promotion; class data updates automatically.",
      ],
      warnings: [
        "Select a teacher, salutation (Mr./Ms./Mrs.), academic year, and primary warning type.",
        "Check additional conditions to list multiple breaches in one letter.",
        "Generate opens a printable letter with school logo and letterhead.",
        "Use Print / Save as PDF in the new window to download or print.",
      ],
      default: [
        "Sign out when finished on a shared computer.",
        "Contact the principal if a teacher cannot access assigned classes.",
      ],
    },
    teacher: {
      dashboard: [
        "Dashboard summarizes your active assignments and unpublished grade entries.",
        "Click a class card to jump straight to Enter Grades.",
        "Unpublished grades remain hidden from students until admin publishes them.",
      ],
      grades: [
        "Select year, semester, and one of the 8 entry periods (P1–P3, exams, P4–P6).",
        "The yellow banner shows how many students still need a grade for your subject.",
        "Rows highlighted in amber have no grade saved yet.",
        "Quiz + classwork + exam must equal total (0–100 each).",
      ],
      calendar: [
        "Grade calendar lists terms where you have entered marks for your classes.",
        "School events from the public site appear below for reference.",
        "Unpublished counts show entries awaiting admin review.",
      ],
      profile: [
        "Update your display name, email, and phone for school records.",
        "Change your password from the header anytime.",
      ],
      default: [
        "Enter Grades: select year, semester, and one of the 8 entry periods.",
        "Year Grades: view the full 11-column summary for your class (published grades only).",
        "My Assignments: switch between classes from the sidebar.",
        "Saved grades stay hidden until admin publishes them.",
      ],
    },
    student: {
      profile: [
        "Honor certificates appear here after admin publishes grades for a period where your average is 85% or higher.",
        "High Honor certificates are awarded at 95% or above.",
        "Certificates stay on your profile until graduation. Use Print to save or print each one.",
        "Update your profile photo from this page (or tap your avatar). On a phone you can take a photo or choose from your gallery; on a laptop pick an image file.",
        "You can also update contact and family details from Edit Profile.",
      ],
      schedule: [
        "Download or open your class schedule PDF — best on mobile.",
        "On a computer, the schedule preview appears below the download button.",
        "Schedules are uploaded by admin for your grade and section.",
        "School brochure and handbook PDFs (with the titles set by admin) also appear on this page.",
      ],
      announcements: [
        "School announcements and events posted by admin appear here.",
        "Check back for exam dates, meetings, and campus activities.",
      ],
      default: [
        "Grades by Period shows one term at a time. Year Grades shows all 11 columns for the full year.",
        "Honor certificates (85%+) are saved to your Profile after grades are published.",
        "Grades appear after admin publishes them for each period.",
        "Update your profile photo from Profile (tap avatar, or Edit Profile). Works on phones and laptops.",
        "Contact the school office if login or grades look wrong.",
      ],
    },
  };

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function showHelp(portal, viewKey) {
    const portalHelp = HELP[portal] || HELP.admin;
    const items = portalHelp[viewKey] || portalHelp.default || [];
    const overlay = document.createElement("div");
    overlay.className = "p-modal is-open";
    overlay.setAttribute("role", "dialog");
    overlay.innerHTML = `
      <div class="p-modal__box p-help-modal">
        <button type="button" class="p-modal__close" data-close aria-label="Close">&times;</button>
        <h3>Help</h3>
        <ul class="p-help-list">
          ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
        <div class="p-row" style="justify-content:flex-end;margin-top:var(--p-space-4);">
          <button type="button" class="p-btn p-btn--accent p-btn--sm" data-close>Got it</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => overlay.remove());
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });
  }

  window.PortalHelp = { show: showHelp, content: HELP };
})();
