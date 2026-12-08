// عناصر شاشة المصادقة
const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const authForm = document.getElementById("auth-form");
const authNameInput = document.getElementById("auth-name");
const authEmailInput = document.getElementById("auth-email");
const authPasswordInput = document.getElementById("auth-password");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authError = document.getElementById("auth-error");

// عناصر التطبيق الرئيسية
const topbarTeacherName = document.getElementById("topbar-teacher-name");
const homeTeacherHeading = document.getElementById("home-teacher-heading");
const modeBadge = document.getElementById("mode-badge");
const logoutBtn = document.getElementById("logout-btn");

const homeView = document.getElementById("home-view");
const studentView = document.getElementById("student-view");
const addStudentForm = document.getElementById("add-student-form");
const newStudentNameInput = document.getElementById("new-student-name");
const studentsList = document.getElementById("students-list");

const backToHomeBtn = document.getElementById("back-to-home-btn");
const exportPdfBtn = document.getElementById("export-pdf-btn");
const studentBannerName = document.getElementById("student-banner-name");
const subtabsNav = document.querySelector(".subtabs");
const subtabContent = document.getElementById("subtab-content");
const toastEl = document.getElementById("toast");

// إخفاء زر "مشاركة / تصدير تقرير PDF" الأخضر العلوي والإبقاء على تبويب "طباعة PDF" الأزرق
if (exportPdfBtn) {
  exportPdfBtn.style.display = "none";
  exportPdfBtn.classList.add("hidden", "no-print");
}

// ضبط التبويبات الفرعية وإضافة "الخطة الحالية" و"طباعة PDF"
if (subtabsNav) {
  const goalsBtn = subtabsNav.querySelector('[data-tab="goals"]');
  if (goalsBtn) goalsBtn.remove();

  const planBtn = subtabsNav.querySelector('[data-tab="plan"]');
  if (planBtn) planBtn.textContent = "الخطة التربوية";

  if (!subtabsNav.querySelector('[data-tab="current-plan"]')) {
    const currentPlanBtn = document.createElement("button");
    currentPlanBtn.type = "button";
    currentPlanBtn.className = "subtab-btn";
    currentPlanBtn.dataset.tab = "current-plan";
    currentPlanBtn.textContent = "الخطة الحالية";
    if (planBtn && planBtn.nextSibling) {
      subtabsNav.insertBefore(currentPlanBtn, planBtn.nextSibling);
    } else {
      subtabsNav.appendChild(currentPlanBtn);
    }
  }

  const preBtn = subtabsNav.querySelector('[data-tab="preassessment"]');
  if (preBtn) preBtn.textContent = "تقييم الإيبلز";

  if (!subtabsNav.querySelector('[data-tab="print"]')) {
    const printBtn = document.createElement("button");
    printBtn.type = "button";
    printBtn.className = "subtab-btn";
    printBtn.dataset.tab = "print";
    printBtn.textContent = "طباعة PDF";
    subtabsNav.appendChild(printBtn);
  }
}

const subtabButtons = document.querySelectorAll(".subtab-btn");

// تنسيق الطباعة لضمان عدم انقسام الجدول/الأعمدة وظهور الألوان بوضوح
const printStyleTag = document.createElement("style");
printStyleTag.textContent = `
  @media print {
    @page {
      size: A4 portrait;
      margin: 10mm;
    }
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      box-sizing: border-box !important;
    }
    html, body {
      width: 100% !important;
      height: auto !important;
      overflow: visible !important;
      background: #ffffff !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    .no-print,
    header,
    nav,
    #auth-screen,
    #home-view {
      display: none !important;
    }
    #app-shell,
    #student-view,
    .container,
    #subtab-content,
    #pdf-report-sheet,
    #current-plan-print-area {
      display: block !important;
      visibility: visible !important;
      position: static !important;
      width: 100% !important;
      max-width: 100% !important;
      overflow: visible !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    #pdf-report-sheet .card,
    #current-plan-print-area .card {
      display: block !important;
      visibility: visible !important;
      overflow: visible !important;
      max-width: 100% !important;
      box-shadow: none !important;
      border: 1px solid #cbd5e1 !important;
      margin-bottom: 12px !important;
      padding: 10px !important;
    }
    .current-plan-table {
      width: 100% !important;
      border-collapse: collapse !important;
      font-size: 0.92rem !important;
    }
    .current-plan-table th,
    .current-plan-table td {
      border: 1px solid #94a3b8 !important;
      padding: 8px 10px !important;
      text-align: right !important;
    }
    .current-plan-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .print-grid-scroll {
      overflow: visible !important;
      width: 100% !important;
    }
    .print-grid-columns {
      display: flex !important;
      flex-direction: row-reverse !important;
      flex-wrap: wrap !important;
      justify-content: flex-start !important;
      align-items: flex-start !important;
      min-width: 0 !important;
      width: 100% !important;
      gap: 14px !important;
    }
    .print-domain-col,
    .print-domain-block,
    .print-task-row {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .print-domain-col,
    .print-domain-block {
      margin-bottom: 12px !important;
    }
    .pdf-page-break {
      page-break-before: always !important;
      break-before: page !important;
    }
  }
`;
document.head.appendChild(printStyleTag);

// ألوان الأشهر الميلادية لمفتاح الألوان وجدول التقييم
const MONTHS_PALETTE = [
  { key: "01", name: "يناير", color: "#ef4444" },
  { key: "02", name: "فبراير", color: "#f97316" },
  { key: "03", name: "مارس", color: "#f59e0b" },
  { key: "04", name: "أبريل", color: "#84cc16" },
  { key: "05", name: "مايو", color: "#10b981" },
  { key: "06", name: "يونيو", color: "#06b6d4" },
  { key: "07", name: "يوليو", color: "#3b82f6" },
  { key: "08", name: "أغسطس", color: "#6366f1" },
  { key: "09", name: "سبتمبر", color: "#8b5cf6" },
  { key: "10", name: "أكتوبر", color: "#d946ef" },
  { key: "11", name: "نوفمبر", color: "#ec4899" },
  { key: "12", name: "ديسمبر", color: "#64748b" }
];

const TRASH_RETENTION_DAYS = 30;
const THIRTY_DAYS_MS = TRASH_RETENTION_DAYS * 24 * 60 * 60 * 1000;

let isSignupMode = false;
let currentUser = null;
let students = [];
let trashedStudents = [];
let showTrashSection = false;
let selectedStudent = null;
let activeSubtab = "profile";
let selectedMonthKey = "10";
let selectedDomainFilter = "ALL";
let expandedDomains = {};

function getMonthObj(monthKey) {
  return MONTHS_PALETTE.find((m) => m.key === monthKey) || MONTHS_PALETTE[0];
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeGoalsList(val) {
  if (Array.isArray(val)) {
    return val.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof val === "string" && val.trim()) {
    return val
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-•*\d.)]+\s*/, "").trim())
      .filter(Boolean);
  }
  return [];
}

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (ts instanceof Date) return ts.getTime();
  return Number(ts) || 0;
}

function getRemainingTrashDays(deletedAtTs) {
  const deletedMs = toMillis(deletedAtTs);
  if (!deletedMs) return TRASH_RETENTION_DAYS;
  const elapsed = Date.now() - deletedMs;
  const remaining = Math.ceil((THIRTY_DAYS_MS - elapsed) / (24 * 60 * 60 * 1000));
  return Math.max(0, remaining);
}

// استخراج المهارات التي بدأ تقييمها الطفل وحالة إتقانها تلقائياً دون تعديل البيانات المحفوظة
function getStartedSkillsRows(stepColors) {
  const safeColors = stepColors || {};
  const rows = [];

  ABLLS_DOMAINS.forEach((domain) => {
    domain.tasks.forEach((task) => {
      const taskSteps = safeColors[task.id];
      if (!taskSteps || typeof taskSteps !== "object") return;

      const coloredKeys = Object.keys(taskSteps).filter((k) => Boolean(taskSteps[k]));
      if (coloredKeys.length === 0) return;

      // يعتبر الطفل متقناً للمهارة كاملة عند اكتمال تقييم جميع درجاتها من 1 إلى maxScore
      const maxScore = Number(task.maxScore) || 0;
      let isMastered = maxScore > 0;
      for (let s = 1; s <= maxScore; s++) {
        if (!taskSteps[String(s)]) {
          isMastered = false;
          break;
        }
      }

      rows.push({
        domainLabel: `${domain.code} - ${domain.title}`,
        skillLabel: `${task.id}: ${task.name}`,
        isMastered,
        statusText: isMastered ? "أتقن" : "لم يتقن"
      });
    });
  });

  return rows;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2500);
}

function setAuthMode(signup) {
  isSignupMode = signup;
  authError.classList.add("hidden");
  authError.textContent = "";

  if (isSignupMode) {
    tabSignup.classList.add("active");
    tabLogin.classList.remove("active");
    authSubmitBtn.textContent = "إنشاء حساب جديد";
    authNameInput.parentElement.style.display = "block";
    authNameInput.required = true;
  } else {
    tabLogin.classList.add("active");
    tabSignup.classList.remove("active");
    authSubmitBtn.textContent = "تسجيل الدخول";
    authNameInput.parentElement.style.display = "none";
    authNameInput.required = false;
  }
}

tabLogin.addEventListener("click", () => setAuthMode(false));
tabSignup.addEventListener("click", () => setAuthMode(true));
setAuthMode(false);

function formatAuthError(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "هذا البريد الإلكتروني مسجل مسبقاً.";
    case "auth/invalid-email":
      return "صيغة البريد الإلكتروني غير صحيحة.";
    case "auth/weak-password":
      return "كلمة السر يجب أن تكون 6 أحرف على الأقل.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "البريد الإلكتروني أو كلمة السر غير صحيحة.";
    default:
      return "حدث خطأ أثناء العملية: " + code;
  }
}

authForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authError.classList.add("hidden");
  authSubmitBtn.disabled = true;

  const name = authNameInput.value.trim();
  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value;

  try {
    if (isSignupMode) {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      await cred.user.updateProfile({ displayName: name });
      await db.collection("teachers").doc(cred.user.uid).set({
        name,
        email,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      showToast("تم إنشاء الحساب بنجاح!");
    } else {
      await auth.signInWithEmailAndPassword(email, password);
      showToast("مرحباً بعودتك!");
    }
  } catch (err) {
    authError.textContent = formatAuthError(err.code);
    authError.classList.remove("hidden");
  } finally {
    authSubmitBtn.disabled = false;
  }
});

logoutBtn.addEventListener("click", async () => {
  await auth.signOut();
  showToast("تم تسجيل الخروج");
});

auth.onAuthStateChanged(async (user) => {
  currentUser = user;
  if (user) {
    authScreen.classList.add("hidden");
    appShell.classList.remove("hidden");

    const displayName = user.displayName || user.email.split("@")[0];
    topbarTeacherName.textContent = "أ. " + displayName;
    homeTeacherHeading.textContent = `قائمة طلاب أ. ${displayName}`;
    if (modeBadge) modeBadge.textContent = "متصل بالسحابة";

    await loadStudents();
    showHomeView();
  } else {
    appShell.classList.add("hidden");
    authScreen.classList.remove("hidden");
    students = [];
    trashedStudents = [];
    selectedStudent = null;
  }
});

// تحميل الطلاب النشطين وسلة المحذوفات وحذف من تجاوز 30 يوماً نهائياً
async function loadStudents() {
  if (!currentUser) return;
  const studentsCol = db.collection("teachers").doc(currentUser.uid).collection("students");
  const snap = await studentsCol.get();

  const activeList = [];
  const trashList = [];
  const expiredDocs = [];

  snap.docs.forEach((doc) => {
    const data = { id: doc.id, ...doc.data() };
    if (data.isDeleted) {
      const deletedMs = toMillis(data.deletedAt);
      if (deletedMs && Date.now() - deletedMs >= THIRTY_DAYS_MS) {
        expiredDocs.push(doc.id);
      } else {
        trashList.push(data);
      }
    } else {
      activeList.push(data);
    }
  });

  if (expiredDocs.length) {
    await Promise.all(expiredDocs.map((id) => studentsCol.doc(id).delete()));
  }

  activeList.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  trashList.sort((a, b) => toMillis(b.deletedAt) - toMillis(a.deletedAt));

  students = activeList;
  trashedStudents = trashList;
  renderStudentsList();
}

// نقل الطالب إلى سلة المحذوفات بعد التأكيد
async function moveStudentToTrash(student) {
  if (!currentUser || !student) return;
  const confirmed = window.confirm(
    `هل أنت متأكد من حذف الطالب "${student.name}" وجميع بياناته؟\nسيتم نقله إلى سلة المحذوفات لمدة 30 يوماً ويمكنك استعادته خلالها.`
  );
  if (!confirmed) return;

  await db
    .collection("teachers")
    .doc(currentUser.uid)
    .collection("students")
    .doc(student.id)
    .update({
      isDeleted: true,
      deletedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

  if (selectedStudent && selectedStudent.id === student.id) {
    showHomeView();
  }

  showToast(`تم نقل "${student.name}" إلى سلة المحذوفات (30 يوماً)`);
  await loadStudents();
}

// استعادة طالب من سلة المحذوفات
async function restoreStudentFromTrash(studentId) {
  if (!currentUser) return;
  await db
    .collection("teachers")
    .doc(currentUser.uid)
    .collection("students")
    .doc(studentId)
    .update({
      isDeleted: false,
      deletedAt: firebase.firestore.FieldValue.delete()
    });

  showToast("تمت استعادة الطالب وجميع بياناته بنجاح");
  await loadStudents();
}

// حذف نهائي من سلة المحذوفات
async function deleteStudentPermanently(student) {
  if (!currentUser || !student) return;
  const confirmed = window.confirm(
    `سيتم حذف الطالب "${student.name}" نهائياً ولا يمكن استعادته بعد ذلك. هل تريد المتابعة؟`
  );
  if (!confirmed) return;

  await db
    .collection("teachers")
    .doc(currentUser.uid)
    .collection("students")
    .doc(student.id)
    .delete();

  showToast("تم الحذف النهائي");
  await loadStudents();
}

// عرض قائمة الطلاب بالعرض لتملأ الصفحة ثم تنزل للصف التالي، مع سلة المحذوفات
function renderStudentsList() {
  const activeCardsHtml = students.length
    ? students
        .map(
          (st) => `
          <div class="student-card" data-id="${st.id}" style="position:relative; cursor:pointer; padding:14px; border:1px solid #e2e8f0; border-radius:10px; background:#ffffff; min-width:0;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div class="student-open-area" style="flex:1; min-width:0;">
                <h3 style="margin:0 0 6px;">${escapeHtml(st.name)}</h3>
                <p class="student-meta" style="margin:0;">العمر: ${escapeHtml(st.profile?.age || "غير محدد")} | اضغط لفتح الملف</p>
              </div>
              <button type="button"
                class="trash-student-btn"
                data-id="${st.id}"
                title="حذف الطالب"
                style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca; border-radius:8px; padding:5px 10px; cursor:pointer; font-size:0.82rem; font-weight:700; flex-shrink:0;">
                حذف
              </button>
            </div>
          </div>
        `
        )
        .join("")
    : `<p class="student-meta" style="grid-column:1 / -1;">لا يوجد طلاب مضافون بعد. أضف أول طالب من الأعلى.</p>`;

  const trashSectionHtml = `
    <div style="grid-column:1 / -1; margin-top:20px; padding-top:16px; border-top:1px dashed #cbd5e1;">
      <button type="button"
        id="toggle-trash-btn"
        class="btn-secondary btn-sm"
        style="display:inline-flex; align-items:center; gap:8px;">
        <span>سلة المحذوفات (${trashedStudents.length})</span>
        <span>${showTrashSection ? "▲" : "▼"}</span>
      </button>

      ${
        showTrashSection
          ? `
          <div style="margin-top:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px;">
            <p class="student-meta" style="margin:0 0 12px;">يُحتفظ بالطلاب المحذوفين لمدة 30 يوماً قبل الحذف النهائي تلقائياً.</p>
            ${
              trashedStudents.length
                ? `
                <div class="students-grid">
                  ${trashedStudents
                    .map((tr) => {
                      const daysLeft = getRemainingTrashDays(tr.deletedAt);
                      return `
                        <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                          <div style="font-weight:800; margin-bottom:4px;">${escapeHtml(tr.name)}</div>
                          <div class="student-meta" style="margin-bottom:10px;">متبقي في السلة: ${daysLeft} يوم</div>
                          <div style="display:flex; gap:8px;">
                            <button type="button"
                              class="restore-student-btn btn-primary btn-sm"
                              data-id="${tr.id}">
                              استعادة
                            </button>
                            <button type="button"
                              class="perm-delete-student-btn"
                              data-id="${tr.id}"
                              style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca; border-radius:8px; padding:5px 10px; cursor:pointer; font-size:0.82rem; font-weight:700;">
                              حذف نهائي
                            </button>
                          </div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              `
                : `<p class="student-meta" style="margin:0;">سلة المحذوفات فارغة حالياً.</p>`
            }
          </div>
        `
          : ""
      }
    </div>
  `;

  studentsList.innerHTML = `${activeCardsHtml}${trashSectionHtml}`;

  studentsList.querySelectorAll(".student-open-area").forEach((area) => {
    area.addEventListener("click", () => {
      const card = area.closest(".student-card");
      const st = students.find((s) => s.id === card?.dataset.id);
      if (st) openStudentView(st);
    });
  });

  studentsList.querySelectorAll(".trash-student-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const st = students.find((s) => s.id === btn.dataset.id);
      if (st) await moveStudentToTrash(st);
    });
  });

  const toggleTrashBtn = document.getElementById("toggle-trash-btn");
  if (toggleTrashBtn) {
    toggleTrashBtn.addEventListener("click", () => {
      showTrashSection = !showTrashSection;
      renderStudentsList();
    });
  }

  studentsList.querySelectorAll(".restore-student-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await restoreStudentFromTrash(btn.dataset.id);
    });
  });

  studentsList.querySelectorAll(".perm-delete-student-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const st = trashedStudents.find((s) => s.id === btn.dataset.id);
      if (st) await deleteStudentPermanently(st);
    });
  });
}

// إضافة طالب جديد
addStudentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = newStudentNameInput.value.trim();
  if (!name || !currentUser) return;

  const newStudentData = {
    name,
    isDeleted: false,
    profile: { age: "", diagnosis: "", guardian: "", notes: "" },
    strengths: "",
    weaknesses: "",
    plan: "",
    shortTermGoals: [],
    longTermGoals: [],
    preassessmentNotes: "",
    stepColors: {},
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  const docRef = await db
    .collection("teachers")
    .doc(currentUser.uid)
    .collection("students")
    .add(newStudentData);

  newStudentNameInput.value = "";
  showToast("تمت إضافة الطالب بنجاح");
  await loadStudents();
  const created = students.find((s) => s.id === docRef.id);
  if (created) openStudentView(created);
});

function showHomeView() {
  studentView.classList.add("hidden");
  homeView.classList.remove("hidden");
  selectedStudent = null;
}

function openStudentView(student) {
  selectedStudent = student;
  homeView.classList.add("hidden");
  studentView.classList.remove("hidden");
  studentBannerName.textContent = student.name;
  setActiveSubtab("profile");
}

backToHomeBtn.addEventListener("click", showHomeView);

subtabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveSubtab(btn.dataset.tab);
  });
});

function setActiveSubtab(tab) {
  activeSubtab = tab;
  subtabButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  renderSubtab();
}

async function saveStudentPatch(patch) {
  if (!currentUser || !selectedStudent) return;
  await db
    .collection("teachers")
    .doc(currentUser.uid)
    .collection("students")
    .doc(selectedStudent.id)
    .update(patch);

  Object.assign(selectedStudent, patch);
  const idx = students.findIndex((s) => s.id === selectedStudent.id);
  if (idx !== -1) students[idx] = selectedStudent;
  showToast("تم الحفظ تلقائياً");
}

function renderMonthLegendHtml(allowSelect = false) {
  return `
    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px 14px; margin-bottom:16px;">
      <div style="font-weight:700; margin-bottom:8px;">مفتاح ألوان الأشهر ${allowSelect ? "(اختر الشهر الحالي لتلوين الدائرة التي تضغط عليها فقط)" : ""}:</div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        ${MONTHS_PALETTE.map((m) => {
          const isSelected = m.key === selectedMonthKey;
          return `
            <button type="button"
              ${allowSelect ? `class="month-legend-btn" data-month="${m.key}"` : ""}
              style="display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border-radius:999px; font-size:0.85rem; cursor:${allowSelect ? "pointer" : "default"}; background-color:${isSelected && allowSelect ? "#0f172a" : "#ffffff"}; color:${isSelected && allowSelect ? "#ffffff" : "#0f172a"}; border:1.5px solid ${m.color};">
              <span style="width:12px; height:12px; border-radius:50%; background-color:${m.color}; display:inline-block;"></span>
              <span>${m.name}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// بناء شبكة التقييم بحيث يبقى كل عمود قسم متماسكاً كاملاً دون تقسيم رأسي مشوّه
function buildGridSectionHtml(stepColors, domainsList) {
  return `
    <div class="print-grid-scroll" style="overflow-x:auto;">
      <div class="print-grid-columns" style="display:flex; flex-direction:row-reverse; align-items:flex-end; gap:24px; min-width:max-content; padding:12px 6px;">
        ${domainsList
          .map((domain) => {
            const reversedTasks = [...domain.tasks].reverse();
            return `
              <div class="print-domain-col" style="display:flex; flex-direction:column; align-items:center;">
                <div style="display:flex; flex-direction:column; gap:2px;">
                  ${reversedTasks
                    .map((task) => {
                      const taskSteps = stepColors[task.id] || {};
                      const boxGroups = task.boxes || [task.maxScore];
                      let stepIndex = 0;

                      const groupsHtml = boxGroups
                        .map((groupCount) => {
                          const cells = [];
                          for (let b = 0; b < groupCount; b++) {
                            stepIndex += 1;
                            const assignedMonth = taskSteps[String(stepIndex)];
                            const cellColor = assignedMonth ? getMonthObj(assignedMonth).color : "#ffffff";
                            cells.push(`
                              <span title="${task.id} (${escapeHtml(task.name)}) - درجة ${stepIndex}${assignedMonth ? ` (${getMonthObj(assignedMonth).name})` : ""}"
                                style="display:inline-block; width:16px; height:18px; border:1px solid #1e293b; background-color:${cellColor};">
                              </span>
                            `);
                          }
                          return `<div style="display:inline-flex;">${cells.join("")}</div>`;
                        })
                        .join(`<span style="width:4px; display:inline-block;"></span>`);

                      return `
                        <div style="display:flex; align-items:center; gap:6px;">
                          <span style="width:34px; text-align:left; font-size:0.78rem; font-weight:700; color:#334155;">${task.id}</span>
                          <div style="display:inline-flex; align-items:center;">${groupsHtml}</div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
                <div style="margin-top:10px; padding-top:6px; border-top:2px solid #0f172a; text-align:center; font-weight:800;">
                  <div>${domain.code}</div>
                  <div style="font-size:0.75rem; font-weight:600; color:#475569; max-width:95px;">${escapeHtml(domain.title)}</div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function renderSubtab() {
  if (!selectedStudent) return;
  const st = selectedStudent;

  if (activeSubtab === "profile") {
    const p = st.profile || {};
    subtabContent.innerHTML = `
      <div class="card">
        <h3 class="card-title">بيانات ملف الطفل</h3>
        <div class="field-group">
          <label>العمر</label>
          <input type="text" id="prof-age" value="${escapeHtml(p.age || "")}" placeholder="مثال: 5 سنوات" />
        </div>
        <div class="field-group">
          <label>التشخيص / الحالة</label>
          <input type="text" id="prof-diag" value="${escapeHtml(p.diagnosis || "")}" placeholder="مثال: اضطراب طيف التوحد" />
        </div>
        <div class="field-group">
          <label>ولي الأمر ورقم التواصل</label>
          <input type="text" id="prof-guard" value="${escapeHtml(p.guardian || "")}" />
        </div>
        <div class="field-group">
          <label>ملاحظات عامة</label>
          <textarea id="prof-notes" rows="4" style="width:100%;">${escapeHtml(p.notes || "")}</textarea>
        </div>
        <button type="button" id="save-profile-btn" class="btn-primary">حفظ الملف</button>
      </div>
    `;
    document.getElementById("save-profile-btn").addEventListener("click", () => {
      saveStudentPatch({
        profile: {
          age: document.getElementById("prof-age").value,
          diagnosis: document.getElementById("prof-diag").value,
          guardian: document.getElementById("prof-guard").value,
          notes: document.getElementById("prof-notes").value
        }
      });
    });
  } else if (activeSubtab === "strengths") {
    subtabContent.innerHTML = `
      <div class="card">
        <h3 class="card-title">نقاط القوة والضعف</h3>
        <div class="field-group">
          <label>نقاط القوة</label>
          <textarea id="st-strengths" rows="4" style="width:100%;">${escapeHtml(st.strengths || "")}</textarea>
        </div>
        <div class="field-group">
          <label>نقاط الضعف / الاحتياج</label>
          <textarea id="st-weaknesses" rows="4" style="width:100%;">${escapeHtml(st.weaknesses || "")}</textarea>
        </div>
        <button type="button" id="save-sw-btn" class="btn-primary">حفظ</button>
      </div>
    `;
    document.getElementById("save-sw-btn").addEventListener("click", () => {
      saveStudentPatch({
        strengths: document.getElementById("st-strengths").value,
        weaknesses: document.getElementById("st-weaknesses").value
      });
    });
  } else if (activeSubtab === "plan") {
    const shortGoals = normalizeGoalsList(st.shortTermGoals ?? st.goals);
    const longGoals = normalizeGoalsList(st.longTermGoals);

    const renderGoalColumnHtml = (type, title, list) => `
      <div class="card" style="margin:0;">
        <h4 class="card-title" style="margin-bottom:10px;">${title}</h4>
        <div style="display:flex; gap:8px; margin-bottom:12px;">
          <input type="text"
            class="goal-input"
            data-type="${type}"
            placeholder="اكتب الهدف ثم اضغط Enter أو إضافة هدف..."
            style="flex:1; padding:9px 12px; border-radius:8px; border:1px solid #cbd5e1;" />
          <button type="button" class="btn-primary add-goal-btn" data-type="${type}" style="white-space:nowrap;">
            إضافة هدف
          </button>
        </div>
        <ol style="margin:0; padding-right:20px; display:flex; flex-direction:column; gap:8px;">
          ${
            list.length
              ? list
                  .map(
                    (goal, idx) => `
                    <li style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px;">
                      <span>${escapeHtml(goal)}</span>
                      <button type="button"
                        class="delete-goal-btn"
                        data-type="${type}"
                        data-index="${idx}"
                        title="حذف الهدف"
                        style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca; border-radius:6px; padding:3px 8px; cursor:pointer; font-size:0.8rem;">
                        حذف
                      </button>
                    </li>
                  `
                  )
                  .join("")
              : `<p class="student-meta" style="margin:0;">لا توجد أهداف مضافة في هذا القسم بعد.</p>`
          }
        </ol>
      </div>
    `;

    subtabContent.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <h3 class="card-title">الخطة التربوية</h3>
        <textarea id="st-plan" rows="7" style="width:100%;" placeholder="اكتب الخطة التربوية هنا...">${escapeHtml(st.plan || "")}</textarea>
        <button type="button" id="save-plan-btn" class="btn-primary" style="margin-top:10px;">حفظ الخطة التربوية</button>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
        ${renderGoalColumnHtml("long", "الأهداف طويلة المدى", longGoals)}
        ${renderGoalColumnHtml("short", "الأهداف قصيرة المدى", shortGoals)}
      </div>
    `;

    document.getElementById("save-plan-btn").addEventListener("click", () => {
      saveStudentPatch({ plan: document.getElementById("st-plan").value });
    });

    async function addGoalItem(type, focusAfter = true) {
      const inputEl = subtabContent.querySelector(`.goal-input[data-type="${type}"]`);
      if (!inputEl) return;
      const text = inputEl.value.trim();
      if (!text) return;

      const currentShort = normalizeGoalsList(selectedStudent.shortTermGoals ?? selectedStudent.goals);
      const currentLong = normalizeGoalsList(selectedStudent.longTermGoals);

      if (type === "short") {
        currentShort.push(text);
        await saveStudentPatch({ shortTermGoals: currentShort });
      } else {
        currentLong.push(text);
        await saveStudentPatch({ longTermGoals: currentLong });
      }

      renderSubtab();
      if (focusAfter) {
        const nextInput = subtabContent.querySelector(`.goal-input[data-type="${type}"]`);
        if (nextInput) nextInput.focus();
      }
    }

    subtabContent.querySelectorAll(".add-goal-btn").forEach((btn) => {
      btn.addEventListener("click", () => addGoalItem(btn.dataset.type, true));
    });

    subtabContent.querySelectorAll(".goal-input").forEach((input) => {
      input.addEventListener("keydown", async (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          await addGoalItem(input.dataset.type, true);
        }
      });
    });

    subtabContent.querySelectorAll(".delete-goal-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const type = btn.dataset.type;
        const idx = Number(btn.dataset.index);
        if (type === "short") {
          const updated = normalizeGoalsList(selectedStudent.shortTermGoals ?? selectedStudent.goals).filter(
            (_, i) => i !== idx
          );
          await saveStudentPatch({ shortTermGoals: updated });
        } else {
          const updated = normalizeGoalsList(selectedStudent.longTermGoals).filter((_, i) => i !== idx);
          await saveStudentPatch({ longTermGoals: updated });
        }
        renderSubtab();
      });
    });
  } else if (activeSubtab === "current-plan") {
    // الخطة الحالية: تعرض تلقائياً المهارات التي بدأ الطفل فيها فقط مع المجال والحالة وقابلية الطباعة
    const startedRows = getStartedSkillsRows(st.stepColors);

    subtabContent.innerHTML = `
      <div class="card no-print" style="margin-bottom:16px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <h3 class="card-title" style="margin-bottom:4px;">الخطة الحالية</h3>
          <p class="student-meta" style="margin:0;">تُضاف المجالات والمهارات هنا تلقائياً عند بدء تقييم الطفل فيها، وتُحدَّث الحالة تلقائياً عند إتقان المهارة كاملة.</p>
        </div>
        <button type="button" id="print-current-plan-btn" class="btn-primary">
          طباعة الخطة الحالية
        </button>
      </div>

      <div id="current-plan-print-area">
        <div class="card">
          <div style="margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid #e2e8f0;">
            <h3 style="margin:0 0 4px; font-size:1.15rem;">الخطة الحالية للطالب: ${escapeHtml(st.name)}</h3>
            <p class="student-meta" style="margin:0;">العمر: ${escapeHtml(st.profile?.age || "غير محدد")} | التشخيص: ${escapeHtml(st.profile?.diagnosis || "غير محدد")}</p>
          </div>

          ${
            startedRows.length
              ? `
              <div style="overflow-x:auto;">
                <table class="current-plan-table" style="width:100%; border-collapse:collapse; text-align:right;">
                  <thead>
                    <tr style="background:#f1f5f9;">
                      <th style="border:1px solid #cbd5e1; padding:10px 12px; width:26%;">المجال</th>
                      <th style="border:1px solid #cbd5e1; padding:10px 12px; width:54%;">المهارة</th>
                      <th style="border:1px solid #cbd5e1; padding:10px 12px; width:20%;">الحالة</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${startedRows
                      .map(
                        (row) => `
                        <tr>
                          <td style="border:1px solid #cbd5e1; padding:9px 12px; font-weight:700; color:#0f172a;">
                            ${escapeHtml(row.domainLabel)}
                          </td>
                          <td style="border:1px solid #cbd5e1; padding:9px 12px; color:#1e293b;">
                            ${escapeHtml(row.skillLabel)}
                          </td>
                          <td style="border:1px solid #cbd5e1; padding:9px 12px;">
                            <span style="display:inline-block; padding:4px 12px; border-radius:999px; font-weight:700; font-size:0.85rem; background-color:${row.isMastered ? "#dcfce7" : "#fef3c7"}; color:${row.isMastered ? "#166534" : "#92400e"}; border:1px solid ${row.isMastered ? "#86efac" : "#fcd34d"};">
                              ${row.statusText}
                            </span>
                          </td>
                        </tr>
                      `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
              : `<p class="student-meta" style="margin:0;">لم يتم البدء بتقييم أي مهارة لهذا الطفل بعد. عند تلوين أي درجة في تبويب "تقييم الإيبلز" ستظهر هنا تلقائياً.</p>`
          }
        </div>
      </div>
    `;

    document.getElementById("print-current-plan-btn").addEventListener("click", () => {
      window.print();
    });
  } else if (activeSubtab === "preassessment") {
    const stepColors = st.stepColors || {};

    subtabContent.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <h3 class="card-title" style="margin-bottom:4px;">تقييم الإيبلز</h3>
            <p class="student-meta" style="margin:0;">اضغط على اسم القسم لعرض مهامه وتقييمها حسب الشهر.</p>
          </div>
          <div>
            <label for="eval-month-select" style="font-weight:700; margin-left:6px;">شهر التقييم:</label>
            <select id="eval-month-select" style="padding:7px 12px; border-radius:8px; border:1px solid #cbd5e1;">
              ${MONTHS_PALETTE.map(
                (m) => `<option value="${m.key}" ${m.key === selectedMonthKey ? "selected" : ""}>${m.name}</option>`
              ).join("")}
            </select>
          </div>
        </div>
      </div>

      ${renderMonthLegendHtml(true)}

      ${ABLLS_DOMAINS.map((domain) => {
        const isOpen = Boolean(expandedDomains[domain.code]);
        return `
          <div class="card" style="margin-bottom:12px;">
            <button type="button"
              class="domain-toggle-btn"
              data-code="${domain.code}"
              style="width:100%; background:transparent; border:none; padding:4px 0; cursor:pointer; display:flex; justify-content:space-between; align-items:center; text-align:right; font-family:inherit;">
              <span style="font-size:1.05rem; font-weight:800; color:#0f172a;">
                ${domain.code} — ${escapeHtml(domain.title)}
                <span style="font-size:0.82rem; font-weight:600; color:#64748b; margin-right:6px;">(${domain.tasks.length} مهام)</span>
              </span>
              <span style="font-size:1.1rem; font-weight:800; color:#2563eb;">${isOpen ? "−" : "+"}</span>
            </button>

            <div class="domain-tasks-panel ${isOpen ? "" : "hidden"}" style="margin-top:12px; padding-top:10px; border-top:1px solid #e2e8f0;">
              ${domain.tasks
                .map((task) => {
                  const taskSteps = stepColors[task.id] || {};
                  let circlesHtml = "";
                  for (let step = 0; step <= task.maxScore; step++) {
                    const stepMonthKey = taskSteps[String(step)];
                    const isColored = Boolean(stepMonthKey);
                    const bg = isColored ? getMonthObj(stepMonthKey).color : "#ffffff";
                    const color = isColored ? "#ffffff" : "#0f172a";
                    const border = isColored ? bg : "#94a3b8";

                    circlesHtml += `
                      <button type="button"
                        class="step-circle-btn"
                        data-task="${task.id}"
                        data-step="${step}"
                        title="${isColored ? `ملون بلون ${getMonthObj(stepMonthKey).name} (اضغط لتغيير أو إزالة اللون)` : `الدرجة ${step}`}"
                        style="width:32px; height:32px; border-radius:50%; margin-right:6px; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; font-weight:700; font-size:0.85rem; background-color:${bg}; color:${color}; border:2px solid ${border};">
                        ${step}
                      </button>
                    `;
                  }

                  return `
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; padding:9px 0; border-bottom:1px solid #f1f5f9;">
                      <div style="flex:1; min-width:220px;">
                        <strong>${task.id}:</strong> ${escapeHtml(task.name)}
                      </div>
                      <div style="display:flex; align-items:center; flex-wrap:wrap;">
                        ${circlesHtml}
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      }).join("")}

      <div class="card">
        <h3 class="card-title">ملاحظات تقييم الإيبلز</h3>
        <textarea id="st-pre-notes" rows="4" style="width:100%;" placeholder="اكتب ملاحظاتك العامة حول التقييم...">${escapeHtml(st.preassessmentNotes || "")}</textarea>
        <button type="button" id="save-pre-notes-btn" class="btn-primary" style="margin-top:10px;">حفظ الملاحظات</button>
      </div>
    `;

    document.querySelectorAll(".domain-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.code;
        expandedDomains[code] = !expandedDomains[code];
        renderSubtab();
      });
    });

    document.getElementById("eval-month-select").addEventListener("change", (e) => {
      selectedMonthKey = e.target.value;
      renderSubtab();
    });

    document.querySelectorAll(".month-legend-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedMonthKey = btn.dataset.month;
        renderSubtab();
      });
    });

    document.querySelectorAll(".step-circle-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const taskId = btn.dataset.task;
        const stepKey = String(btn.dataset.step);

        const currentStepColors = { ...(selectedStudent.stepColors || {}) };
        const currentTaskSteps = { ...(currentStepColors[taskId] || {}) };

        if (currentTaskSteps[stepKey] === selectedMonthKey) {
          delete currentTaskSteps[stepKey];
        } else {
          currentTaskSteps[stepKey] = selectedMonthKey;
        }

        if (Object.keys(currentTaskSteps).length === 0) {
          delete currentStepColors[taskId];
        } else {
          currentStepColors[taskId] = currentTaskSteps;
        }

        await saveStudentPatch({ stepColors: currentStepColors });
        renderSubtab();
      });
    });

    document.getElementById("save-pre-notes-btn").addEventListener("click", () => {
      saveStudentPatch({ preassessmentNotes: document.getElementById("st-pre-notes").value });
    });
  } else if (activeSubtab === "grid") {
    const stepColors = st.stepColors || {};
    const domainsToShow =
      selectedDomainFilter === "ALL"
        ? ABLLS_DOMAINS
        : ABLLS_DOMAINS.filter((d) => d.code === selectedDomainFilter);

    subtabContent.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <h3 class="card-title" style="margin-bottom:4px;">شبكة التقييم (ABLLS Grid)</h3>
            <p class="student-meta" style="margin:0;">تعرض ألوان كل درجة كما حددها المعلم في تقييم الإيبلز حسب الشهر.</p>
          </div>
          <div>
            <label for="domain-filter-select" style="font-weight:700; margin-left:6px;">عرض القسم:</label>
            <select id="domain-filter-select" style="padding:7px 12px; border-radius:8px; border:1px solid #cbd5e1;">
              <option value="ALL" ${selectedDomainFilter === "ALL" ? "selected" : ""}>جميع الأقسام (A - Z)</option>
              ${ABLLS_DOMAINS.map(
                (d) => `<option value="${d.code}" ${selectedDomainFilter === d.code ? "selected" : ""}>${d.code} - ${escapeHtml(d.title)}</option>`
              ).join("")}
            </select>
          </div>
        </div>
      </div>

      ${renderMonthLegendHtml(false)}

      <div class="card">
        ${buildGridSectionHtml(stepColors, domainsToShow)}
      </div>
    `;

    document.getElementById("domain-filter-select").addEventListener("change", (e) => {
      selectedDomainFilter = e.target.value;
      renderSubtab();
    });
  } else if (activeSubtab === "print") {
    const stepColors = st.stepColors || {};

    subtabContent.innerHTML = `
      <div class="card no-print" style="margin-bottom:16px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <h3 class="card-title" style="margin-bottom:4px;">طباعة PDF</h3>
          <p class="student-meta" style="margin:0;">معاينة كاملة وملونة لتقييم الإيبلز وصفحة التقييم جاهزة للطباعة أو الحفظ بصيغة PDF.</p>
        </div>
        <button type="button" id="trigger-print-pdf-btn" class="btn-primary">
          طباعة / حفظ كـ PDF
        </button>
      </div>

      <div id="pdf-report-sheet">
        <div class="card" style="margin-bottom:16px;">
          <h2 style="margin:0 0 6px; font-size:1.35rem;">تقرير تقييم الإيبلز — ${escapeHtml(st.name)}</h2>
          <p class="student-meta" style="margin:0;">العمر: ${escapeHtml(st.profile?.age || "غير محدد")} | التشخيص: ${escapeHtml(st.profile?.diagnosis || "غير محدد")}</p>
        </div>

        ${renderMonthLegendHtml(false)}

        <div class="card" style="margin-bottom:18px;">
          <h3 class="card-title" style="margin-bottom:12px;">أولاً: تقييم الإيبلز</h3>
          ${ABLLS_DOMAINS.map(
            (domain) => `
            <div class="print-domain-block" style="margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid #e2e8f0;">
              <h4 style="margin:0 0 8px; font-size:1rem; font-weight:800;">${domain.code} — ${escapeHtml(domain.title)}</h4>
              ${domain.tasks
                .map((task) => {
                  const taskSteps = stepColors[task.id] || {};
                  let circlesHtml = "";
                  for (let step = 0; step <= task.maxScore; step++) {
                    const stepMonthKey = taskSteps[String(step)];
                    const isColored = Boolean(stepMonthKey);
                    const bg = isColored ? getMonthObj(stepMonthKey).color : "#ffffff";
                    const color = isColored ? "#ffffff" : "#0f172a";
                    const border = isColored ? bg : "#94a3b8";

                    circlesHtml += `
                      <span style="width:26px; height:26px; border-radius:50%; margin-right:5px; display:inline-flex; align-items:center; justify-content:center; font-weight:700; font-size:0.78rem; background-color:${bg}; color:${color}; border:2px solid ${border};">
                        ${step}
                      </span>
                    `;
                  }
                  return `
                    <div class="print-task-row" style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:5px 0; font-size:0.9rem;">
                      <span><strong>${task.id}:</strong> ${escapeHtml(task.name)}</span>
                      <span style="display:inline-flex; align-items:center; flex-shrink:0;">${circlesHtml}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
          ).join("")}
        </div>

        <div class="card pdf-page-break">
          <h3 class="card-title" style="margin-bottom:12px;">ثانياً: صفحة التقييم (ABLLS Grid)</h3>
          ${buildGridSectionHtml(stepColors, ABLLS_DOMAINS)}
        </div>
      </div>
    `;

    document.getElementById("trigger-print-pdf-btn").addEventListener("click", () => {
      window.print();
    });
  }
}