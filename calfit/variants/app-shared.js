// CalFit TH x10 Interactive Engine — Streak, Weekly History, Meal Tabs, Celebrations, Undo, Gemini Vision
const STORAGE_KEYS = {
  profile: "calfit_profile_v1",
  history: "calfit_history_v2",
  todayLog: "calfit_today_log_v1",
  waterMl: "calfit_water_ml_v1",
  apiKey: "calfit_gemini_key_v1",
  streak: "calfit_streak_v2",
  checkin: "calfit_checkin_v1",
  floatPos: "calfit_float_pos_v1",
  onboarded: "calfit_onboarded_v1",
};

const MACRO_PRESETS = {
  balanced: { label: "สมดุล", protein: 0.30, carbs: 0.40, fat: 0.30 },
  highProtein: { label: "เน้นโปรตีน", protein: 0.35, carbs: 0.35, fat: 0.30 },
  lowCarb: { label: "คาร์บต่ำ", protein: 0.35, carbs: 0.20, fat: 0.45 },
  athlete: { label: "ออกกำลังหนัก", protein: 0.30, carbs: 0.50, fat: 0.20 },
};

const MEAL_META = {
  breakfast: { label: "เช้า", icon: "🌅" },
  lunch: { label: "เที่ยง", icon: "☀️" },
  dinner: { label: "เย็น", icon: "🌙" },
  snack: { label: "ว่าง", icon: "🍪" },
};

const QUICK_FOODS = [
  { name: "ข้าวผัดกะเพราไก่ + ไข่ดาว", emoji: "🍳", calories: 630, protein: 26, carbs: 68, fat: 28, meal: "lunch" },
  { name: "ข้าวมันไก่ต้ม", emoji: "🍗", calories: 585, protein: 24, carbs: 65, fat: 24, meal: "lunch" },
  { name: "อกไก่ย่าง + ข้าวสวย", emoji: "🥗", calories: 380, protein: 42, carbs: 35, fat: 6, meal: "dinner" },
  { name: "ส้มตำไทย", emoji: "🌶️", calories: 160, protein: 4, carbs: 28, fat: 3, meal: "dinner" },
  { name: "ก๋วยเตี๋ยวน้ำใสหมู", emoji: "🍜", calories: 360, protein: 20, carbs: 48, fat: 9, meal: "lunch" },
  { name: "ไข่ต้ม 2 ฟอง", emoji: "🥚", calories: 155, protein: 13, carbs: 1, fat: 11, meal: "breakfast" },
  { name: "ขนมปังโฮลวีต + อะโวคาโด", emoji: "🥑", calories: 290, protein: 9, carbs: 28, fat: 16, meal: "breakfast" },
  { name: "โยเกิร์ต + ผลไม้รวม", emoji: "🍓", calories: 180, protein: 10, carbs: 26, fat: 4, meal: "snack" },
  { name: "กาแฟดำไม่ใส่น้ำตาล", emoji: "☕", calories: 5, protein: 0, carbs: 1, fat: 0, meal: "breakfast" },
];

const DEMO_PHOTO_FOODS = [
  { name: "ข้าวผัดกะเพราหมูสับไข่ดาว", emoji: "🍳", calories: 650, protein: 25, carbs: 70, fat: 29 },
  { name: "สลัดอกไก่ย่าง", emoji: "🥗", calories: 340, protein: 34, carbs: 18, fat: 14 },
  { name: "ข้าวหน้าแซลมอนย่าง", emoji: "🍣", calories: 520, protein: 32, carbs: 54, fat: 18 },
];

const THAI_DAYS = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
const CIRC_MAIN = 2 * Math.PI * 72;
const CIRC_MACRO = 2 * Math.PI * 68;

let state = {
  profile: {
    name: "",
    gender: "male",
    age: 25,
    weight: 65,
    height: 170,
    activity: 1.375,
    goal: 0,
    macroPreset: "balanced",
  },
  isOnboarded: false,
  targets: { bmr: 0, tdee: 0, calories: 0, proteinG: 0, carbsG: 0, fatG: 0, waterMl: 0 },
  foodLog: [],
  waterMl: 0,
  history: {},
  streak: 1,
  checkedDates: [],
  bestStreak: 0,
  activeMealFilter: "all",
  selectedModalMeal: "breakfast",
  selectedMacro: null,
  quickPortion: 1,
  draftProfile: null,
  lastDeleted: null,
  waterCelebratedToday: false,
  selectedImageBase64: null,
  selectedImageMime: null,
};

const $ = (id) => document.getElementById(id);
let toastTimer = null;

function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getCurrentMealSlot() {
  const h = new Date().getHours();
  if (h < 10) return "breakfast";
  if (h < 15) return "lunch";
  if (h < 21) return "dinner";
  return "snack";
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function guessFoodEmoji(name) {
  const n = String(name).toLowerCase();
  if (n.includes("ไข่")) return "🥚";
  if (n.includes("ไก่")) return "🍗";
  if (n.includes("ปลา") || n.includes("แซลมอน")) return "🐟";
  if (n.includes("ก๋วยเตี๋ยว") || n.includes("ราเมง") || n.includes("เส้น")) return "🍜";
  if (n.includes("ส้มตำ") || n.includes("ยำ")) return "🌶️";
  if (n.includes("สลัด") || n.includes("ผัก")) return "🥗";
  if (n.includes("กาแฟ")) return "☕";
  if (n.includes("ขนมปัง") || n.includes("แซนวิช")) return "🍞";
  if (n.includes("ผลไม้") || n.includes("แอปเปิ้ล") || n.includes("กล้วย")) return "🍎";
  if (n.includes("อะโวคาโด")) return "🥑";
  if (n.includes("ข้าว")) return "🍚";
  return "🍽️";
}

function mascotHop() {
  const img = document.querySelector(".hero-mascot-lg") || document.querySelector(".banner-mascot");
  if (!img) return;
  img.classList.remove("hop");
  void img.offsetWidth;
  img.classList.add("hop");
}

function launchConfetti(originX, originY) {
  const colors = ["#16a34a", "#4ade80", "#0ea5e9", "#facc15", "#f43f5e", "#8b5cf6"];
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 140;
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    piece.style.setProperty("--ty", `${Math.sin(angle) * dist - 60}px`);
    piece.style.setProperty("--rot", `${Math.random() * 540 - 270}deg`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1450);
  }
}

function showToast(msg, onUndo = null) {
  const el = $("toast");
  if (!el) return;
  el.innerHTML = "";
  const span = document.createElement("span");
  span.textContent = msg;
  el.appendChild(span);

  if (onUndo) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-undo";
    btn.textContent = "เลิกทำ";
    btn.addEventListener("click", () => {
      onUndo();
      el.classList.add("hidden");
    });
    el.appendChild(btn);
  }

  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), onUndo ? 4000 : 2400);
}

function loadState() {
  state.selectedModalMeal = getCurrentMealSlot();

  try {
    const p = localStorage.getItem(STORAGE_KEYS.profile);
    if (p) state.profile = { ...state.profile, ...JSON.parse(p) };
  } catch (_) {}

  state.isOnboarded = localStorage.getItem(STORAGE_KEYS.onboarded) === "true";

  try {
    const h = localStorage.getItem(STORAGE_KEYS.history);
    if (h) state.history = JSON.parse(h) || {};
  } catch (_) {}

  try {
    const l = localStorage.getItem(STORAGE_KEYS.todayLog);
    if (l) {
      const parsed = JSON.parse(l);
      if (parsed.date === getTodayDateKey()) {
        state.foodLog = (parsed.items || []).map((item) => ({
          meal: item.meal || "lunch",
          emoji: item.emoji || guessFoodEmoji(item.name),
          ...item,
        }));
      }
    }
  } catch (_) {}

  try {
    const w = localStorage.getItem(STORAGE_KEYS.waterMl);
    if (w) {
      const parsed = JSON.parse(w);
      if (parsed.date === getTodayDateKey()) state.waterMl = parsed.ml || 0;
    }
  } catch (_) {}

  try {
    const today = getTodayDateKey();
    const s = JSON.parse(localStorage.getItem(STORAGE_KEYS.streak) || "null");
    if (s && s.lastDate === today) {
      state.streak = s.count || 1;
    } else if (s && s.lastDate) {
      const diff = (new Date(today) - new Date(s.lastDate)) / 86400000;
      state.streak = diff === 1 ? (s.count || 1) + 1 : 1;
      localStorage.setItem(STORAGE_KEYS.streak, JSON.stringify({ lastDate: today, count: state.streak }));
    } else {
      state.streak = 1;
      localStorage.setItem(STORAGE_KEYS.streak, JSON.stringify({ lastDate: today, count: state.streak }));
    }
  } catch (_) {}

  try {
    const ci = JSON.parse(localStorage.getItem(STORAGE_KEYS.checkin) || "null");
    if (ci && Array.isArray(ci.checkedDates)) {
      state.checkedDates = [...new Set(ci.checkedDates)].sort();
      state.bestStreak = Number(ci.bestStreak) || 0;
    }
  } catch (_) {}
  recomputeCheckinStreak();

  const keyInput = $("geminiApiKey");
  if (keyInput) {
    const savedKey = localStorage.getItem(STORAGE_KEYS.apiKey);
    if (savedKey) keyInput.value = savedKey;
  }

  syncFormControls();
}

function syncFormControls(sourceProfile = null) {
  const p = sourceProfile || state.draftProfile || state.profile;
  const form = $("profileForm");
  if (form) {
    const radio = form.querySelector(`input[name="gender"][value="${p.gender}"]`);
    if (radio) radio.checked = true;
    if ($("userName")) $("userName").value = p.name || "";
    if ($("age")) $("age").value = p.age;
    if ($("weight")) $("weight").value = p.weight;
    if ($("height")) $("height").value = p.height;
    if ($("activity")) $("activity").value = String(p.activity);
    if ($("goal")) $("goal").value = String(p.goal);
    if ($("macroPreset")) $("macroPreset").value = p.macroPreset;
  }
  document.querySelectorAll(".goal-card-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.goal) === p.goal);
  });
  document.querySelectorAll(".act-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.activity) === Number(p.activity));
  });
  document.querySelectorAll(".preset-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === p.macroPreset);
  });
  document.querySelectorAll(".modal-meal-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.meal === state.selectedModalMeal);
  });
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
}

function saveHistoryToday() {
  const todayCalories = state.foodLog.reduce((s, i) => s + (Number(i.calories) || 0), 0);
  state.history[getTodayDateKey()] = { calories: Math.round(todayCalories), waterMl: state.waterMl };
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
}

function saveCheckin() {
  recomputeCheckinStreak();
  localStorage.setItem(
    STORAGE_KEYS.checkin,
    JSON.stringify({ checkedDates: state.checkedDates, bestStreak: state.bestStreak })
  );
}

function dateKeyOffset(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function recomputeCheckinStreak() {
  const set = new Set(state.checkedDates);
  const today = dateKeyOffset(0);
  const yesterday = dateKeyOffset(-1);

  let current = 0;
  let startOffset = set.has(today) ? 0 : set.has(yesterday) ? -1 : null;
  if (startOffset !== null) {
    for (let i = startOffset; i >= -3650; i--) {
      if (set.has(dateKeyOffset(i))) current++;
      else break;
    }
  }

  state.streak = current;
  if (current > state.bestStreak) state.bestStreak = current;
}

function checkInToday(silent = false) {
  const today = getTodayDateKey();
  const already = state.checkedDates.includes(today);
  if (already) {
    if (!silent) showToast("วันนี้คุณเช็กอินเรียบร้อยแล้ว เก่งมากครับ! ✓");
    return false;
  }
  state.checkedDates.push(today);
  state.checkedDates = [...new Set(state.checkedDates)].sort();
  saveCheckin();
  mascotHop();
  if (!silent) {
    const btn = $("checkinTodayBtn");
    if (btn) {
      const r = btn.getBoundingClientRect();
      launchConfetti(r.left + r.width / 2, r.top);
    }
    showToast(`🎉 เช็กอินสำเร็จ! สะสมได้ ${state.checkedDates.length} วันแล้ว`);
  }
  renderAll();
  return true;
}

function ignitePhotoFlameToday(originEl = null) {
  const today = getTodayDateKey();
  const wasLit = state.checkedDates.includes(today);
  if (!wasLit) {
    state.checkedDates.push(today);
    state.checkedDates = [...new Set(state.checkedDates)].sort();
    saveCheckin();
    mascotHop();
    const widget = originEl || $("floatingStreakWidget");
    if (widget) {
      const r = widget.getBoundingClientRect();
      launchConfetti(r.left + r.width / 2, r.top + r.height / 2);
    }
    showToast(`🔥 จุดไฟสำเร็จ! ถ่ายรูปสะสมได้ ${state.checkedDates.length} วันแล้ว`);
    renderAll();
  }
}

function renderStreakTracker() {
  const total = state.checkedDates.length;
  const current = state.streak;
  const best = Math.max(state.bestStreak, current);
  const today = getTodayDateKey();
  const doneToday = state.checkedDates.includes(today);

  setText("streakCurrentVal", `${current} วัน`);
  setText("streakTotalVal", `${total} วัน`);
  setText("streakBestVal", `${best} วัน`);
  setText("streakBadge", doneToday ? `🔥 ไฟติดแล้ว ${current} วัน` : `⚪ ยังไม่ถ่ายรูปวันนี้`);

  const fw = $("floatingStreakWidget");
  if (fw) {
    fw.classList.toggle("lit", doneToday);
    setText("floatStreakCount", String(current));
    setText("floatStreakLabel", doneToday ? `🔥 ${current} วัน` : "ยังไม่ส่งรูป");
    fw.title = doneToday
      ? `ไฟติดแล้ว! ต่อเนื่อง ${current} วัน (ลากย้ายได้ • แตะเพื่อดูรายละเอียด)`
      : `ไฟยังสีเทาอยู่! ถ่ายรูปอาหารวันนี้เพื่อจุดไฟ (ลากย้ายได้)`;
  }

  setText("modalStreakCurrent", `${current} วัน`);
  setText("modalStreakTotal", `${total} วัน`);
  setText("modalStreakBest", `${best} วัน`);
  const modalStatus = $("modalFlameStatus");
  if (modalStatus) {
    modalStatus.textContent = doneToday
      ? "🔥 วันนี้ถ่ายรูปส่งแล้ว ไฟติดเรียบร้อย!"
      : "⚪ วันนี้ยังไม่ได้ถ่ายรูปส่ง ไฟยังสีเทาอยู่";
  }

  const btn = $("checkinTodayBtn");
  if (btn) {
    if (doneToday) {
      btn.textContent = "🔥 วันนี้ไฟติดแล้ว! เก่งมาก";
      btn.classList.add("checked");
    } else {
      btn.textContent = "📸 ถ่ายรูปอาหารเพื่อจุดไฟ";
      btn.classList.remove("checked");
    }
  }

  const buildStampHtml = () => {
    const set = new Set(state.checkedDates);
    const now = new Date();
    let html = "";
    for (let offset = -6; offset <= 0; offset++) {
      const d = new Date(now);
      d.setDate(now.getDate() + offset);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const isDone = set.has(key);
      const isToday = offset === 0;
      html += `
        <div class="stamp-day${isDone ? " done" : ""}${isToday ? " today" : ""}">
          <div class="stamp-circle ${isDone ? "flame-lit" : "flame-unlit"}">${isDone ? "🔥" : "🔥"}</div>
          <small>${isToday ? "วันนี้" : THAI_DAYS[d.getDay()]}</small>
        </div>`;
    }
    return html;
  };

  if ($("streakDaysRow")) $("streakDaysRow").innerHTML = buildStampHtml();
  if ($("modalStreakDaysRow")) $("modalStreakDaysRow").innerHTML = buildStampHtml();

  const buildMilestones = () => {
    const goals = [
      { days: 3, icon: "🌱", label: "ครบ 3 วัน" },
      { days: 7, icon: "⭐", label: "ครบ 7 วัน" },
      { days: 14, icon: "🏅", label: "ครบ 14 วัน" },
      { days: 30, icon: "👑", label: "ครบ 30 วัน" },
    ];
    return goals
      .map((g) => {
        const unlocked = total >= g.days;
        const left = g.days - total;
        return `
          <div class="milestone-pill${unlocked ? " unlocked" : ""}">
            <span class="m-icon">${g.icon}</span>
            <div>
              <strong>${g.label}</strong>
              <small>${unlocked ? "ทำได้แล้ว! 🎉" : `อีก ${left} วัน`}</small>
            </div>
          </div>`;
      })
      .join("");
  };

  if ($("milestonesRow")) $("milestonesRow").innerHTML = buildMilestones();
  if ($("modalMilestonesRow")) $("modalMilestonesRow").innerHTML = buildMilestones();
}

function initDraggableStreakWidget() {
  const widget = $("floatingStreakWidget");
  if (!widget) return;

  const EDGE_MARGIN = 14;
  const TOP_MARGIN = 84;
  const BOTTOM_MARGIN = 24;

  const clampTop = (top) => {
    const h = widget.offsetHeight || 88;
    return Math.max(TOP_MARGIN, Math.min(window.innerHeight - h - BOTTOM_MARGIN, top));
  };

  const snapToEdge = (currentLeft, currentTop, animate = true) => {
    const w = widget.offsetWidth || 72;
    const midX = currentLeft + w / 2;
    const side = midX < window.innerWidth / 2 ? "left" : "right";
    const targetLeft = side === "left" ? EDGE_MARGIN : window.innerWidth - w - EDGE_MARGIN;
    const targetTop = clampTop(currentTop);

    widget.classList.toggle("snapping", animate);
    widget.style.left = `${targetLeft}px`;
    widget.style.top = `${targetTop}px`;
    widget.style.right = "auto";
    widget.style.bottom = "auto";
    localStorage.setItem(STORAGE_KEYS.floatPos, JSON.stringify({ side, top: Math.round(targetTop) }));
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.floatPos) || "null");
    if (saved && (saved.side === "left" || saved.side === "right")) {
      const w = widget.offsetWidth || 72;
      const startLeft = saved.side === "left" ? EDGE_MARGIN : window.innerWidth - w - EDGE_MARGIN;
      widget.style.left = `${startLeft}px`;
      widget.style.top = `${clampTop(saved.top ?? 260)}px`;
      widget.style.right = "auto";
      widget.style.bottom = "auto";
    }
  } catch (_) {}

  let isDragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  widget.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    const rect = widget.getBoundingClientRect();
    origLeft = rect.left;
    origTop = rect.top;
    widget.style.left = `${origLeft}px`;
    widget.style.top = `${origTop}px`;
    widget.style.right = "auto";
    widget.style.bottom = "auto";
    widget.classList.remove("snapping");
    widget.classList.add("dragging");
    widget.setPointerCapture(e.pointerId);
  });

  widget.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
    const w = widget.offsetWidth || 72;
    const newLeft = Math.max(4, Math.min(window.innerWidth - w - 4, origLeft + dx));
    const newTop = clampTop(origTop + dy);
    widget.style.left = `${newLeft}px`;
    widget.style.top = `${newTop}px`;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    widget.classList.remove("dragging");
    const rect = widget.getBoundingClientRect();
    if (moved) {
      snapToEdge(rect.left, rect.top, true);
    } else {
      $("streakModal")?.classList.remove("hidden");
    }
  };

  widget.addEventListener("pointerup", endDrag);
  widget.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.floatPos) || "null");
      const rect = widget.getBoundingClientRect();
      const sideLeft = saved?.side === "right" ? window.innerWidth : 0;
      snapToEdge(sideLeft, rect.top, false);
    } catch (_) {}
  });
}

function saveFoodLog() {
  localStorage.setItem(STORAGE_KEYS.todayLog, JSON.stringify({ date: getTodayDateKey(), items: state.foodLog }));
  saveHistoryToday();
}

function saveWater() {
  localStorage.setItem(STORAGE_KEYS.waterMl, JSON.stringify({ date: getTodayDateKey(), ml: state.waterMl }));
  saveHistoryToday();
}

function getBmiCategory(bmi) {
  if (bmi < 18.5) return "น้ำหนักน้อย";
  if (bmi < 23) return "สมส่วน ดีมาก!";
  if (bmi < 25) return "ท้วมนิดหน่อย";
  if (bmi < 30) return "อ้วนระดับ 1";
  return "อ้วนระดับ 2";
}

function getBmiPinPercent(bmi) {
  if (bmi <= 15) return 2;
  if (bmi < 18.5) return 2 + ((bmi - 15) / 3.5) * 16;
  if (bmi < 23) return 18 + ((bmi - 18.5) / 4.5) * 30;
  if (bmi < 25) return 48 + ((bmi - 23) / 2) * 18;
  if (bmi < 32) return 66 + ((bmi - 25) / 7) * 30;
  return 96;
}

function setRing(el, circ, ratio) {
  if (!el) return;
  const clamped = Math.max(0, Math.min(1, ratio));
  el.style.strokeDasharray = `${circ}`;
  el.style.strokeDashoffset = `${circ * (1 - clamped)}`;
}

function setText(id, val) {
  const el = $(id);
  if (el) el.textContent = val;
}

function calculateTargets() {
  const { gender, age, weight, height, activity, goal, macroPreset } = state.profile;
  const base = 10 * weight + 6.25 * height - 5 * age;
  const bmr = Math.round(gender === "male" ? base + 5 : base - 161);
  const tdee = Math.round(bmr * activity);
  const calories = Math.max(1200, Math.round(tdee + goal));
  const ratios = MACRO_PRESETS[macroPreset] || MACRO_PRESETS.balanced;

  const proteinG = Math.round((calories * ratios.protein) / 4);
  const carbsG = Math.round((calories * ratios.carbs) / 4);
  const fatG = Math.round((calories * ratios.fat) / 9);

  let extraWater = 0;
  if (activity >= 1.375 && activity < 1.55) extraWater = 300;
  else if (activity >= 1.55 && activity < 1.725) extraWater = 500;
  else if (activity >= 1.725) extraWater = 750;
  const waterMl = Math.round((weight * 33 + extraWater) / 50) * 50;

  state.targets = { bmr, tdee, calories, proteinG, carbsG, fatG, waterMl };
}

function getConsumedTotals() {
  return state.foodLog.reduce(
    (acc, item) => {
      acc.calories += Number(item.calories) || 0;
      acc.protein += Number(item.protein) || 0;
      acc.carbs += Number(item.carbs) || 0;
      acc.fat += Number(item.fat) || 0;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

function renderMacroDonut() {
  const ratios = MACRO_PRESETS[state.profile.macroPreset] || MACRO_PRESETS.balanced;
  const consumed = getConsumedTotals();

  const pPct = Math.round((consumed.protein / Math.max(1, state.targets.proteinG)) * 100);
  const cPct = Math.round((consumed.carbs / Math.max(1, state.targets.carbsG)) * 100);
  const fPct = Math.round((consumed.fat / Math.max(1, state.targets.fatG)) * 100);
  const rawSum = pPct + cPct + fPct;

  let shares;
  if (rawSum > 0) {
    shares = {
      protein: pPct / rawSum,
      carbs: cPct / rawSum,
      fat: fPct / rawSum,
    };
  } else {
    shares = {
      protein: ratios.protein,
      carbs: ratios.carbs,
      fat: ratios.fat,
    };
  }

  const gap = 5;
  const calcLen = (share) => (share <= 0 ? 0 : Math.max(6, CIRC_MACRO * share - gap));
  const pLen = calcLen(shares.protein);
  const cLen = calcLen(shares.carbs);
  const fLen = calcLen(shares.fat);

  const arcP = $("macroArcProtein");
  const arcC = $("macroArcCarbs");
  const arcF = $("macroArcFat");
  if (arcP) { arcP.style.strokeDasharray = `${pLen} ${CIRC_MACRO}`; arcP.style.strokeDashoffset = `0`; }
  if (arcC) { arcC.style.strokeDasharray = `${cLen} ${CIRC_MACRO}`; arcC.style.strokeDashoffset = `${-(CIRC_MACRO * shares.protein)}`; }
  if (arcF) { arcF.style.strokeDasharray = `${fLen} ${CIRC_MACRO}`; arcF.style.strokeDashoffset = `${-(CIRC_MACRO * (shares.protein + shares.carbs))}`; }

  setText("macroPresetBadge", rawSum > 0 ? `เทียบ % ที่กิน` : ratios.label);

  const sel = state.selectedMacro;
  const arcMap = { protein: arcP, carbs: arcC, fat: arcF };
  const colorMap = { protein: "#e11d48", carbs: "#d97706", fat: "#7c3aed" };
  const labelMap = { protein: "โปรตีน", carbs: "คาร์บ", fat: "ไขมันดี" };
  const eatenPctMap = { protein: pPct, carbs: cPct, fat: fPct };
  const targetMap = {
    protein: state.targets.proteinG,
    carbs: state.targets.carbsG,
    fat: state.targets.fatG,
  };

  Object.entries(arcMap).forEach(([key, el]) => {
    if (!el) return;
    el.classList.toggle("selected", sel === key);
    el.classList.toggle("dimmed", sel !== null && sel !== key);
  });

  document.querySelectorAll(".legend-item[data-macro]").forEach((card) => {
    const key = card.dataset.macro;
    card.classList.remove("selected-protein", "selected-carbs", "selected-fat", "dimmed");
    if (sel) {
      if (key === sel) card.classList.add(`selected-${key}`);
      else card.classList.add("dimmed");
    }
  });

  const eyebrowEl = $("macroCenterEyebrow");
  const bigEl = $("macroCenterKcal");
  const subEl = $("macroCenterSub");

  if (sel) {
    const eatenG = Math.round(consumed[sel] || 0);
    const targetG = Math.max(1, targetMap[sel] || 1);
    const eatenPct = eatenPctMap[sel];
    if (eyebrowEl) { eyebrowEl.textContent = labelMap[sel]; eyebrowEl.style.color = colorMap[sel]; }
    if (bigEl) { bigEl.textContent = `${eatenPct}%`; bigEl.style.color = colorMap[sel]; }
    if (subEl) { subEl.textContent = `${eatenG}/${targetG}g`; subEl.style.color = colorMap[sel]; }
  } else if (rawSum > 0) {
    const avgPct = Math.round((pPct + cPct + fPct) / 3);
    if (eyebrowEl) { eyebrowEl.textContent = "กินแล้วเฉลี่ย"; eyebrowEl.style.color = ""; }
    if (bigEl) { bigEl.textContent = `${avgPct}%`; bigEl.style.color = ""; }
    if (subEl) { subEl.textContent = "แตะสีเพื่อดูแยก"; subEl.style.color = ""; }
  } else {
    if (eyebrowEl) { eyebrowEl.textContent = "เป้า/วัน"; eyebrowEl.style.color = ""; }
    if (bigEl) { bigEl.textContent = state.targets.calories.toLocaleString(); bigEl.style.color = ""; }
    if (subEl) { subEl.textContent = "kcal"; subEl.style.color = ""; }
  }
}

function toggleMacroSelection(key) {
  state.selectedMacro = state.selectedMacro === key ? null : key;
  renderMacroDonut();
}

function renderWaterGlasses(targetGlasses) {
  const row = $("waterGlassesRow");
  if (!row) return;
  const count = Math.max(4, Math.min(14, targetGlasses));
  const filled = Math.floor(state.waterMl / 250);
  row.innerHTML = "";
  for (let i = 1; i <= count; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glass-btn${i <= filled ? " filled" : ""}`;
    btn.title = `แก้วที่ ${i} (${i * 250} มล.)`;
    btn.setAttribute("aria-label", `ดื่มน้ำ ${i} แก้ว`);
    btn.addEventListener("click", (e) => {
      const prev = state.waterMl;
      state.waterMl = i === filled ? (i - 1) * 250 : i * 250;
      saveWater();
      mascotHop();
      if (state.waterMl >= state.targets.waterMl && prev < state.targets.waterMl) {
        const rect = e.target.getBoundingClientRect();
        launchConfetti(rect.left + rect.width / 2, rect.top);
        showToast("ดื่มน้ำครบเป้าแล้ว! เก่งมากๆ 🎉");
      } else {
        showToast(`💧 ${Math.round(state.waterMl / 250)}/${targetGlasses} แก้ว (${state.waterMl.toLocaleString()} มล.)`);
      }
      renderAll();
    });
    row.appendChild(btn);
  }
}

function renderWeekStrip() {
  const strip = $("weekStrip");
  if (!strip) return;
  strip.innerHTML = "";
  const now = new Date();
  for (let offset = -6; offset <= 0; offset++) {
    const d = new Date(now);
    d.setDate(now.getDate() + offset);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const entry = state.history[key] || { calories: 0 };
    const ratio = Math.min(1, entry.calories / Math.max(1, state.targets.calories));
    const isOver = entry.calories > state.targets.calories;
    const isToday = offset === 0;

    const col = document.createElement("div");
    col.className = `week-day${isToday ? " today" : ""}${isOver ? " over" : ""}`;
    col.title = `${THAI_DAYS[d.getDay()]}: ${entry.calories.toLocaleString()} kcal`;
    col.innerHTML = `
      <div class="week-bar-bg"><div class="week-bar-fill" style="height:${entry.calories > 0 ? Math.max(12, Math.round(ratio * 100)) : 0}%"></div></div>
      <small>${isToday ? "วันนี้" : THAI_DAYS[d.getDay()]}</small>
    `;
    strip.appendChild(col);
  }
}

function renderAll() {
  calculateTargets();
  const { weight, height, macroPreset } = state.profile;
  const ratios = MACRO_PRESETS[macroPreset] || MACRO_PRESETS.balanced;
  const hm = height / 100;
  const bmi = hm > 0 ? weight / (hm * hm) : 0;
  const minIdeal = Math.round(18.5 * hm * hm);
  const maxIdeal = Math.round(22.9 * hm * hm);

  const consumed = state.foodLog.reduce(
    (acc, item) => {
      acc.calories += Number(item.calories) || 0;
      acc.protein += Number(item.protein) || 0;
      acc.carbs += Number(item.carbs) || 0;
      acc.fat += Number(item.fat) || 0;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const mealSums = { breakfast: 0, lunch: 0, dinner: 0, snack: 0 };
  state.foodLog.forEach((item) => {
    const m = item.meal && mealSums[item.meal] !== undefined ? item.meal : "lunch";
    mealSums[m] += Number(item.calories) || 0;
  });

  const targetGlasses = Math.round(state.targets.waterMl / 250);
  const drunkGlasses = (state.waterMl / 250).toFixed(1).replace(/\.0$/, "");
  const waterPct = Math.min(100, Math.round((state.waterMl / Math.max(1, state.targets.waterMl)) * 100));
  const liters = (state.targets.waterMl / 1000).toFixed(2);
  const remaining = state.targets.calories - consumed.calories;

  const flameLitToday = state.checkedDates.includes(getTodayDateKey());
  const assetPrefix = window.location.pathname.includes("/variants/") ? "../assets/" : "assets/";
  const heroMascot = $("heroMascotImg");
  if (heroMascot) {
    if (remaining < 0) {
      heroMascot.src = `${assetPrefix}mascot-sweat.svg`;
      heroMascot.title = "อุ๊ย กินเกินเป้านิดหน่อย เดินย่อยกันนะ 😅";
    } else if (waterPct >= 100 && flameLitToday) {
      heroMascot.src = `${assetPrefix}mascot-cool.svg`;
      heroMascot.title = "สุดยอด! น้ำครบเป้า + ไฟติดแล้ว เท่มาก 😎";
    } else if (consumed.calories === 0) {
      heroMascot.src = `${assetPrefix}mascot-hungry.svg`;
      heroMascot.title = "พร้อมทานมื้อแรกของวันหรือยังครับ 🥄";
    } else {
      heroMascot.src = `${assetPrefix}mascot.svg`;
      heroMascot.title = "ทำได้ดีมากเลย ค่อยๆ เก็บให้ครบนะ 💚";
    }
  }

  setText("heroGreetingTitle", state.profile.name ? `สวัสดี ${state.profile.name} ✨` : "เป้าหมายวันนี้ ✨");
  setText("kpiWeight", `${weight} กก.`);
  setText("kpiBmi", bmi.toFixed(1));
  setText("kpiTdee", `${state.targets.tdee.toLocaleString()} kcal`);
  setText("streakBadge", flameLitToday ? `🔥 ไฟติดแล้ว ${state.streak} วัน` : `⚪ ยังไม่ถ่ายรูปวันนี้`);

  const speech = $("mascotSummaryText");
  if (speech) {
    let mood = "";
    if (waterPct >= 100 && flameLitToday) mood = " • 😎 ครบเครื่องสุดๆ!";
    else if (waterPct >= 100) mood = " • 🎉 น้ำครบเป้าแล้ว!";
    else if (remaining < 0) mood = " • 😅 เกินเป้านิดหน่อย";
    speech.innerHTML =
      `🔥 <strong>${state.targets.calories.toLocaleString()} kcal</strong> &nbsp;•&nbsp; 🍗 <strong>${state.targets.proteinG}g</strong> &nbsp;•&nbsp; 💧 <strong>${targetGlasses} แก้ว</strong>${mood}`;
  }

  const smartPill = $("calorieSmartPill");
  if (smartPill) {
    if (remaining < 0) {
      const overKcal = Math.abs(Math.round(remaining));
      const walkMins = Math.max(5, Math.round(overKcal / 5.5));
      smartPill.className = "smart-hint-pill warn";
      smartPill.textContent = `🚶 เกิน ${overKcal.toLocaleString()} kcal ≈ เดินเร็วประมาณ ${walkMins} นาที`;
    } else {
      const candidates = QUICK_FOODS.filter((f) => f.calories >= 150 && f.calories <= remaining);
      const pick = candidates.length > 0 ? candidates[0] : QUICK_FOODS[QUICK_FOODS.length - 1];
      smartPill.className = "smart-hint-pill";
      smartPill.textContent = remaining < 150
        ? `✨ ใกล้ครบเป้าแล้ว เลือกทานผลไม้หรือกาแฟดำได้สบาย`
        : `💡 เหลือ ${Math.round(remaining).toLocaleString()} kcal • ทาน ${pick.emoji} ${pick.name} (${pick.calories}) ได้เลย`;
    }
  }

  const calRing = $("calorieRingFill");
  setRing(calRing, CIRC_MAIN, consumed.calories / Math.max(1, state.targets.calories));
  const remBadge = $("remainingBadge");
  if (remaining < 0) {
    calRing?.classList.add("over");
    setText("calorieCenterLabel", "เกินเป้า");
    setText("remainingCaloriesVal", Math.abs(Math.round(remaining)).toLocaleString());
    if (remBadge) { remBadge.textContent = `เกิน ${Math.abs(Math.round(remaining)).toLocaleString()} kcal`; remBadge.className = "badge badge-danger"; }
  } else {
    calRing?.classList.remove("over");
    setText("calorieCenterLabel", "เหลืออีก");
    setText("remainingCaloriesVal", Math.round(remaining).toLocaleString());
    if (remBadge) { remBadge.textContent = `เหลือ ${Math.round(remaining).toLocaleString()} kcal`; remBadge.className = "badge badge-ok"; }
  }

  setText("consumedCaloriesVal", `${Math.round(consumed.calories).toLocaleString()} kcal`);
  setText("targetCaloriesVal", `${state.targets.calories.toLocaleString()} kcal`);
  setText("calorieTipText", `BMR ${state.targets.bmr.toLocaleString()} • TDEE ${state.targets.tdee.toLocaleString()} kcal`);

  const mTarget = {
    Morning: Math.round(state.targets.calories * 0.30),
    Lunch: Math.round(state.targets.calories * 0.35),
    Dinner: Math.round(state.targets.calories * 0.35),
  };
  setText("mealMorningVal", mealSums.breakfast > 0 ? `${mealSums.breakfast}/${mTarget.Morning}` : `~${mTarget.Morning}`);
  setText("mealLunchVal", mealSums.lunch > 0 ? `${mealSums.lunch}/${mTarget.Lunch}` : `~${mTarget.Lunch}`);
  setText("mealDinnerVal", mealSums.dinner > 0 ? `${mealSums.dinner}/${mTarget.Dinner}` : `~${mTarget.Dinner}`);

  $("mealBoxMorning")?.classList.toggle("has-food", mealSums.breakfast > 0);
  $("mealBoxLunch")?.classList.toggle("has-food", mealSums.lunch > 0);
  $("mealBoxDinner")?.classList.toggle("has-food", mealSums.dinner > 0);

  renderMacroDonut();
  const pPct = Math.round((consumed.protein / Math.max(1, state.targets.proteinG)) * 100);
  const cPct = Math.round((consumed.carbs / Math.max(1, state.targets.carbsG)) * 100);
  const fPct = Math.round((consumed.fat / Math.max(1, state.targets.fatG)) * 100);
  setText("proteinTargetText", `${state.targets.proteinG}g (${Math.round(ratios.protein * 100)}%)`);
  setText("carbsTargetText", `${state.targets.carbsG}g (${Math.round(ratios.carbs * 100)}%)`);
  setText("fatTargetText", `${state.targets.fatG}g (${Math.round(ratios.fat * 100)}%)`);
  setText("proteinConsumedText", `${Math.round(consumed.protein)}/${state.targets.proteinG}g (${pPct}%)`);
  setText("carbsConsumedText", `${Math.round(consumed.carbs)}/${state.targets.carbsG}g (${cPct}%)`);
  setText("fatConsumedText", `${Math.round(consumed.fat)}/${state.targets.fatG}g (${fPct}%)`);

  if ($("proteinProgress")) $("proteinProgress").style.width = `${Math.min(100, (consumed.protein / Math.max(1, state.targets.proteinG)) * 100)}%`;
  if ($("carbsProgress")) $("carbsProgress").style.width = `${Math.min(100, (consumed.carbs / Math.max(1, state.targets.carbsG)) * 100)}%`;
  if ($("fatProgress")) $("fatProgress").style.width = `${Math.min(100, (consumed.fat / Math.max(1, state.targets.fatG)) * 100)}%`;

  setRing($("waterRingFill"), CIRC_MAIN, state.waterMl / Math.max(1, state.targets.waterMl));
  setText("waterGlassesCenter", `${drunkGlasses}/${targetGlasses}`);
  setText("waterPercentText", `${waterPct}%`);
  setText("waterTargetText", `เป้าหมาย ${liters} ลิตร (${state.targets.waterMl.toLocaleString()} มล.)`);
  setText("waterConsumedText", `ดื่มแล้ว ${state.waterMl.toLocaleString()} มล.`);
  renderWaterGlasses(targetGlasses);

  setText("bmiVal", bmi.toFixed(1));
  setText("bmiStatus", getBmiCategory(bmi));
  if ($("bmiPin")) $("bmiPin").style.left = `${getBmiPinPercent(bmi)}%`;
  setText("idealWeightNote", `น้ำหนักแนะนำ: ${minIdeal} – ${maxIdeal} กก.`);
  setText("bmrVal", `${state.targets.bmr.toLocaleString()} kcal`);
  setText("tdeeVal", `${state.targets.tdee.toLocaleString()} kcal`);

  renderWeekStrip();
  renderStreakTracker();
  renderLockedProfile();
  renderFoodLog();
}

function renderLockedProfile() {
  const { name, gender, age, weight, height, goal, activity, macroPreset } = state.profile;
  const actLabels = {
    1.2: "นั่งเป็นหลัก",
    1.375: "ออกกำลังกายเบา",
    1.55: "ออกกำลังกายปานกลาง",
    1.725: "ออกกำลังกายหนัก",
    1.9: "นักกีฬา",
  };
  const goalLabels = {
    "-500": "ลดน้ำหนัก (-500 kcal)",
    "-300": "ค่อยๆ ลด (-300 kcal)",
    "0": "คงน้ำหนัก",
    "300": "เพิ่มกล้าม (+300 kcal)",
    "500": "เพิ่มเร็วขึ้น (+500 kcal)",
  };
  const presetLabel = (MACRO_PRESETS[macroPreset] || MACRO_PRESETS.balanced).label;

  setText("lockedProfileAvatar", gender === "female" ? "👩" : "👨");
  setText("lockedProfileName", name ? name : "โปรไฟล์ของคุณ");
  setText("lockedProfileMeta", `${gender === "female" ? "หญิง" : "ชาย"} • อายุ ${age} ปี`);
  setText("lockedWeight", `${weight} กก.`);
  setText("lockedHeight", `${height} ซม.`);
  setText("lockedGoal", goalLabels[String(goal)] || "คงน้ำหนัก");
  setText("lockedActivity", actLabels[activity] || "ออกกำลังกายเบา");
  setText("lockedPreset", presetLabel);
  setText("lockedTdee", `${state.targets.tdee.toLocaleString()} kcal`);
}

function openOnboardingModal(isEditing = false) {
  const ov = $("onboardingOverlay");
  if (!ov) return;
  state.draftProfile = { ...state.profile };
  syncFormControls(state.draftProfile);
  const title = $("onboardingTitle");
  const sub = $("onboardingSub");
  const submitBtn = $("saveProfileBtn");
  const cancelBtn = $("cancelOnboardingBtn");
  if (isEditing) {
    if (title) title.textContent = "แก้ไขโปรไฟล์ของคุณ";
    if (sub) sub.textContent = "ปรับข้อมูลแล้วกดบันทึกเพื่อล็อกค่าใหม่";
    if (submitBtn) submitBtn.textContent = "💾 บันทึกการเปลี่ยนแปลง";
    cancelBtn?.classList.remove("hidden");
  } else {
    if (title) title.textContent = "ยินดีต้อนรับสู่ CalFit TH ✨";
    if (sub) sub.textContent = "กรอกข้อมูลครั้งเดียว ระบบจะคำนวณและสร้างโปรไฟล์ให้คุณเลย";
    if (submitBtn) submitBtn.textContent = "✅ สร้างโปรไฟล์ & เริ่มใช้งาน";
    cancelBtn?.classList.add("hidden");
  }
  ov.classList.remove("hidden");
}

function closeOnboardingModal() {
  state.draftProfile = null;
  syncFormControls(state.profile);
  $("onboardingOverlay")?.classList.add("hidden");
}

async function generateShareCard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  const consumed = getConsumedTotals();
  const targetCal = state.targets.calories;
  const rem = targetCal - consumed.calories;
  const targetGlasses = Math.round(state.targets.waterMl / 250);
  const drunkGlasses = (state.waterMl / 250).toFixed(1).replace(/\.0$/, "");
  const flameLit = state.checkedDates.includes(getTodayDateKey());

  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, "#dcfce7");
  bg.addColorStop(0.55, "#f0fdf4");
  bg.addColorStop(1, "#dbeafe");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  const roundRect = (x, y, w, h, r, fill, stroke = null) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
  };

  roundRect(64, 70, 952, 1210, 48, "#ffffff", "#cde0d3");

  ctx.fillStyle = "#166534";
  ctx.font = '700 44px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText("CalFit TH • สรุปสุขภาพวันนี้", 120, 165);

  ctx.fillStyle = "#4b5c54";
  ctx.font = '600 30px "Noto Sans Thai", system-ui, sans-serif';
  const who = state.profile.name ? `คุณ${state.profile.name} • ` : "";
  ctx.fillText(`${who}${getTodayDateKey()}`, 120, 215);

  roundRect(690, 122, 274, 68, 34, flameLit ? "#ffedd5" : "#f1f5f9", flameLit ? "#fb923c" : "#cbd5e1");
  ctx.fillStyle = flameLit ? "#c2410c" : "#475569";
  ctx.font = '700 30px "Noto Sans Thai", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(flameLit ? `🔥 ไฟติด ${state.streak} วัน` : "⚪ ยังไม่ส่งรูป", 827, 166);
  ctx.textAlign = "left";

  const cx = 320, cy = 480, rad = 165;
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.strokeStyle = "#e3f3e8";
  ctx.lineWidth = 34;
  ctx.stroke();

  const ratio = Math.min(1, consumed.calories / Math.max(1, targetCal));
  ctx.beginPath();
  ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
  ctx.strokeStyle = rem < 0 ? "#e11d48" : "#16a34a";
  ctx.lineCap = "round";
  ctx.lineWidth = 34;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#4b5c54";
  ctx.font = '600 28px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText(rem < 0 ? "เกินเป้า" : "เหลืออีก", cx, cy - 42);
  ctx.fillStyle = "#142119";
  ctx.font = '700 72px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText(Math.abs(Math.round(rem)).toLocaleString(), cx, cy + 28);
  ctx.fillStyle = "#4b5c54";
  ctx.font = '600 28px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText("kcal", cx, cy + 72);

  ctx.textAlign = "left";
  roundRect(545, 315, 415, 100, 24, "#f5fbf7", "#cde0d3");
  ctx.fillStyle = "#4b5c54"; ctx.font = '600 26px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText("🍽️ กินไปแล้ว / เป้าหมาย", 575, 355);
  ctx.fillStyle = "#142119"; ctx.font = '700 34px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText(`${Math.round(consumed.calories).toLocaleString()} / ${targetCal.toLocaleString()} kcal`, 575, 398);

  roundRect(545, 435, 415, 100, 24, "#eef8ff", "#bae6fd");
  ctx.fillStyle = "#0369a1"; ctx.font = '600 26px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText("💧 น้ำดื่มวันนี้", 575, 475);
  ctx.fillStyle = "#0c4a6e"; ctx.font = '700 34px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText(`${drunkGlasses} / ${targetGlasses} แก้ว (${state.waterMl.toLocaleString()} มล.)`, 575, 518);

  roundRect(545, 555, 415, 100, 24, "#fefce8", "#fde047");
  ctx.fillStyle = "#854d0e"; ctx.font = '600 26px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText("⚖️ น้ำหนัก • TDEE", 575, 595);
  ctx.fillStyle = "#142119"; ctx.font = '700 34px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText(`${state.profile.weight} กก. • ${state.targets.tdee.toLocaleString()} kcal`, 575, 638);

  const macros = [
    { label: "🍗 โปรตีน", cur: Math.round(consumed.protein), tgt: state.targets.proteinG, color: "#f43f5e", y: 740 },
    { label: "🍚 คาร์โบไฮเดรต", cur: Math.round(consumed.carbs), tgt: state.targets.carbsG, color: "#f59e0b", y: 865 },
    { label: "🥑 ไขมันดี", cur: Math.round(consumed.fat), tgt: state.targets.fatG, color: "#8b5cf6", y: 990 },
  ];
  macros.forEach((m) => {
    const pct = Math.round((m.cur / Math.max(1, m.tgt)) * 100);
    roundRect(120, m.y, 840, 102, 22, "#f8fbf9", "#d8e6dd");
    ctx.fillStyle = "#142119"; ctx.font = '700 30px "Noto Sans Thai", system-ui, sans-serif';
    ctx.fillText(m.label, 152, m.y + 44);
    ctx.textAlign = "right";
    ctx.fillText(`${m.cur} / ${m.tgt}g (${pct}%)`, 928, m.y + 44);
    ctx.textAlign = "left";
    roundRect(152, m.y + 62, 776, 18, 9, "#e5ece7");
    const fillW = Math.max(18, Math.min(776, (m.cur / Math.max(1, m.tgt)) * 776));
    if (m.cur > 0) roundRect(152, m.y + 62, fillW, 18, 9, m.color);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#166534";
  ctx.font = '700 32px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText("🥑 ดูแลสุขภาพง่ายๆ ทุกวันกับ CalFit TH", 540, 1185);
  ctx.fillStyle = "#64748b";
  ctx.font = '500 24px "Noto Sans Thai", system-ui, sans-serif';
  ctx.fillText(`บันทึกไปแล้ว ${state.foodLog.length} มื้อ • สะสมไฟ ${state.checkedDates.length} วัน`, 540, 1228);

  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const fileName = `calfit-summary-${getTodayDateKey()}.png`;
    const file = new File([blob], fileName, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "CalFit TH — สรุปสุขภาพวันนี้" });
        return;
      } catch (_) {}
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("📤 บันทึกรูปการ์ดสรุปวันนี้เรียบร้อย!");
  }, "image/png");
}

function renderFoodLog() {
  const listEl = $("foodLogList");
  const filtered = state.activeMealFilter === "all"
    ? state.foodLog.map((item, idx) => ({ item, idx }))
    : state.foodLog.map((item, idx) => ({ item, idx })).filter(({ item }) => (item.meal || "lunch") === state.activeMealFilter);

  setText("foodCountText", `${state.foodLog.length} รายการ`);
  if (!listEl) return;

  if (filtered.length === 0) {
    const camPath = window.location.pathname.includes("/variants/") ? "../assets/mascot-camera.svg" : "assets/mascot-camera.svg";
    listEl.innerHTML = `
      <li class="empty-log-visual">
        <img src="${camPath}" alt="น้องอาโวคาโดถือกล้อง" />
        <p>${state.activeMealFilter === "all" ? "แตะถ่ายรูปอาหารเพื่อเริ่มบันทึก 📸" : "ยังไม่มีเมนูในมื้อนี้"}</p>
        ${state.foodLog.length === 0 ? '<button id="loadDemoDayBtn" class="btn btn-demo btn-sm" type="button">✨ ลองโหลดตัวอย่าง 1 วัน</button>' : ""}
      </li>`;
    $("loadDemoDayBtn")?.addEventListener("click", loadDemoDay);
    return;
  }

  listEl.innerHTML = "";
  filtered.forEach(({ item, idx }) => {
    const meal = MEAL_META[item.meal] || MEAL_META.lunch;
    const li = document.createElement("li");
    li.className = "log-item";
    li.innerHTML = `
      <div class="log-item-left">
        <span class="log-item-emoji">${item.emoji || guessFoodEmoji(item.name)}</span>
        <div class="log-item-info">
          <strong>${escapeHtml(item.name)}<span class="log-meal-tag">${meal.icon} ${meal.label}</span></strong>
          <small>🔥 ${item.calories} kcal • P ${item.protein || 0}g • C ${item.carbs || 0}g • F ${item.fat || 0}g</small>
        </div>
      </div>
    `;
    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-outline btn-sm";
    delBtn.type = "button";
    delBtn.textContent = "ลบ";
    delBtn.addEventListener("click", () => {
      const removed = state.foodLog[idx];
      state.foodLog.splice(idx, 1);
      saveFoodLog();
      renderAll();
      showToast(`ลบ "${removed.name}"`, () => {
        state.foodLog.splice(idx, 0, removed);
        saveFoodLog();
        renderAll();
      });
    });
    li.appendChild(delBtn);
    listEl.appendChild(li);
  });
}

function loadDemoDay() {
  state.foodLog = [
    { name: "ไข่ต้ม 2 ฟอง", emoji: "🥚", calories: 155, protein: 13, carbs: 1, fat: 11, meal: "breakfast" },
    { name: "ขนมปังโฮลวีต + อะโวคาโด", emoji: "🥑", calories: 290, protein: 9, carbs: 28, fat: 16, meal: "breakfast" },
    { name: "ข้าวมันไก่ต้ม", emoji: "🍗", calories: 585, protein: 24, carbs: 65, fat: 24, meal: "lunch" },
    { name: "โยเกิร์ต + ผลไม้รวม", emoji: "🍓", calories: 180, protein: 10, carbs: 26, fat: 4, meal: "snack" },
    { name: "อกไก่ย่าง + ข้าวสวย", emoji: "🥗", calories: 380, protein: 42, carbs: 35, fat: 6, meal: "dinner" },
  ];
  state.waterMl = 1750;
  saveFoodLog();
  saveWater();
  mascotHop();
  launchConfetti(window.innerWidth / 2, window.innerHeight / 3);
  renderAll();
  showToast("✨ โหลดตัวอย่าง 1 วันเรียบร้อย!");
}

function renderQuickChips() {
  const el = $("quickChips");
  if (!el) return;
  const mult = state.quickPortion || 1;
  const suffix = mult === 0.5 ? " (ครึ่งจาน)" : mult === 1.5 ? " (พิเศษ)" : "";
  el.innerHTML = "";
  QUICK_FOODS.forEach((food) => {
    const kcal = Math.round(food.calories * mult);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = `${food.emoji} ${food.name} (${kcal})`;
    btn.addEventListener("click", () =>
      addFoodItem({
        ...food,
        name: `${food.name}${suffix}`,
        calories: kcal,
        protein: Math.round(food.protein * mult * 10) / 10,
        carbs: Math.round(food.carbs * mult * 10) / 10,
        fat: Math.round(food.fat * mult * 10) / 10,
        meal: state.selectedModalMeal,
      })
    );
    el.appendChild(btn);
  });
}

function addFoodItem(food) {
  const entry = {
    name: food.name,
    emoji: food.emoji || guessFoodEmoji(food.name),
    calories: Math.round(Number(food.calories) || 0),
    protein: Number(food.protein) || 0,
    carbs: Number(food.carbs) || 0,
    fat: Number(food.fat) || 0,
    meal: food.meal || state.selectedModalMeal || getCurrentMealSlot(),
  };
  state.foodLog.unshift(entry);
  saveFoodLog();
  mascotHop();
  renderAll();
  showToast(`เพิ่ม ${entry.emoji} ${entry.name}`, () => {
    state.foodLog.shift();
    saveFoodLog();
    renderAll();
  });
}

function openFoodModal(mealSlot = null) {
  if (mealSlot) {
    state.selectedModalMeal = mealSlot;
    syncFormControls();
  }
  $("foodModal")?.classList.remove("hidden");
}

function closeFoodModal() {
  $("foodModal")?.classList.add("hidden");
}

async function fetchAvailableFlashModels(apiKey) {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
    if (!res.ok) return [];
    const data = await res.json();
    const models = (data.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .filter((id) => id.includes("gemini") && id.includes("flash") && !id.includes("tts") && !id.includes("image") && !id.includes("audio"));
    return models;
  } catch (_) {
    return [];
  }
}

function compressImageFile(file, maxDim = 800, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", quality);
      resolve({ dataUrl, base64: dataUrl.split(",")[1], mimeType: "image/jpeg" });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("ไม่สามารถอ่านไฟล์รูปได้"));
    };
    img.src = objectUrl;
  });
}

async function analyzeWithGemini(apiKey, base64Data, mimeType, onProgress = null) {
  const prompt = `คุณคือผู้เชี่ยวชาญด้านอาหารไทยและโภชนาการ วิเคราะห์รูปอาหารนี้เป็นภาษาไทยอย่างละเอียด
วิธีจำแนกเมนูไทยให้แม่นยำ:
- สังเกตสมุนไพรและใบไม้ในจานเสมอ: หากมีใบกะเพรา (ใบเขียวผัดกับซอสสีน้ำตาล/พริกกระเทียม) ให้เรียก "ผัดกะเพรา" ไม่ใช่ "ผัดพริกเกลือ" (ผัดพริกเกลือจะแห้งและใช้ต้นหอมซอย ไม่มีใบกะเพรา)
- หากมีหมูสามชั้นหนังกรอบให้ระบุ "หมูกรอบ"
- หากวางบนไข่เจียวทอด ให้ระบุ "ราดไข่เจียว" หรือ "บนไข่เจียว"
- ประเมินพลังงานและสารอาหาร (แคลอรี่ kcal, โปรตีน g, คาร์บ g, ไขมัน g) ตามปริมาณที่เห็นจริงในจาน (เฉพาะสิ่งที่มีในภาพ ไม่นับข้าวถ้าไม่เห็นข้าว)
ตอบกลับเป็น JSON เท่านั้น:
{"name":"ชื่อเมนูภาษาไทยที่แม่นยำ","calories":680,"protein":30,"carbs":12,"fat":55,"ingredients":"ส่วนประกอบที่เห็นสั้นๆ","note":"คำแนะนำสั้นๆ"}`;

  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: base64Data } }] }],
    generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
  });

  const candidates = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-flash-latest", "gemini-3.8-flash"];
  let lastError = "ไม่พบโมเดล Gemini ที่ใช้งานได้";
  const shouldRetryNext = (status) => status === 404 || status === 503 || status === 429 || status === "TIMEOUT";

  const tryModel = async (modelId) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        signal: controller.signal,
      });
      if (!response.ok) {
        let detail = "";
        try {
          const errData = await response.json();
          detail = errData?.error?.message || "";
        } catch (_) {}
        const err = new Error(detail ? `API Error (${response.status}): ${detail}` : `API Error (${response.status})`);
        err.status = response.status;
        throw err;
      }
      const data = await response.json();
      const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
      if (!cleaned) throw new Error("ไม่ได้รับผลลัพธ์จาก AI");
      return JSON.parse(cleaned);
    } catch (err) {
      if (err.name === "AbortError") {
        const timeoutErr = new Error("หมดเวลาตอบกลับ ลองใหม่หรือลดขนาดรูป");
        timeoutErr.status = "TIMEOUT";
        throw timeoutErr;
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }
  };

  for (let i = 0; i < candidates.length; i++) {
    const modelId = candidates[i];
    if (onProgress && i > 0) onProgress(`กำลังลองโมเดลสำรอง (${i + 1}/${candidates.length})...`);
    try {
      return await tryModel(modelId);
    } catch (err) {
      lastError = err.message;
      if (!shouldRetryNext(err.status)) throw err;
    }
  }

  if (onProgress) onProgress("กำลังค้นหาโมเดลที่ว่าง...");
  const liveModels = await fetchAvailableFlashModels(apiKey);
  for (const modelId of liveModels.slice(0, 3)) {
    if (candidates.includes(modelId)) continue;
    try {
      return await tryModel(modelId);
    } catch (err) {
      lastError = err.message;
      if (!shouldRetryNext(err.status)) throw err;
    }
  }

  throw new Error(lastError);
}

function bindEvents() {
  const profileForm = $("profileForm");
  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("userName")?.value.trim() || "";
      const gender = profileForm.querySelector('input[name="gender"]:checked')?.value || "male";
      const age = Math.max(10, Math.min(100, Number($("age")?.value) || 25));
      const weight = Math.max(25, Math.min(300, Number($("weight")?.value) || 65));
      const height = Math.max(100, Math.min(250, Number($("height")?.value) || 170));
      const activity = $("activity") ? Number($("activity").value) || 1.375 : state.profile.activity;
      const goal = $("goal") ? Number($("goal").value) : state.profile.goal;
      const macroPreset = $("macroPreset") ? $("macroPreset").value : state.profile.macroPreset;
      state.profile = { ...state.profile, name, gender, age, weight, height, activity, goal, macroPreset };
      state.isOnboarded = true;
      localStorage.setItem(STORAGE_KEYS.onboarded, "true");
      saveProfile();
      renderAll();
      closeOnboardingModal();
      mascotHop();
      launchConfetti(window.innerWidth / 2, window.innerHeight / 3);
      showToast(name ? `สร้างโปรไฟล์ของ ${name} เรียบร้อย! 🎉` : "บันทึกโปรไฟล์เรียบร้อยแล้ว! 🎉");
    });
  }

  $("editProfileBtn")?.addEventListener("click", () => openOnboardingModal(true));
  $("editProfileTopBtn")?.addEventListener("click", () => openOnboardingModal(true));
  $("cancelOnboardingBtn")?.addEventListener("click", closeOnboardingModal);

  document.querySelectorAll(".goal-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.goal);
      if ($("goal")) $("goal").value = String(val);
      if (state.draftProfile) {
        state.draftProfile.goal = val;
        syncFormControls(state.draftProfile);
      } else {
        state.profile.goal = val;
        saveProfile();
        syncFormControls();
        renderAll();
      }
    });
  });

  document.querySelectorAll(".act-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.activity);
      if ($("activity")) $("activity").value = String(val);
      if (state.draftProfile) {
        state.draftProfile.activity = val;
        syncFormControls(state.draftProfile);
      } else {
        state.profile.activity = val;
        saveProfile();
        syncFormControls();
        renderAll();
      }
    });
  });

  $("macroArcProtein")?.addEventListener("click", () => toggleMacroSelection("protein"));
  $("macroArcCarbs")?.addEventListener("click", () => toggleMacroSelection("carbs"));
  $("macroArcFat")?.addEventListener("click", () => toggleMacroSelection("fat"));
  $("macroCenterBtn")?.addEventListener("click", () => {
    state.selectedMacro = null;
    renderMacroDonut();
  });
  document.querySelectorAll(".legend-item[data-macro]").forEach((card) => {
    card.addEventListener("click", () => toggleMacroSelection(card.dataset.macro));
  });

  document.querySelectorAll(".preset-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.preset;
      if ($("macroPreset")) $("macroPreset").value = val;
      if (state.draftProfile) {
        state.draftProfile.macroPreset = val;
        syncFormControls(state.draftProfile);
      } else {
        state.profile.macroPreset = val;
        saveProfile();
        syncFormControls();
        renderAll();
      }
    });
  });

  document.querySelectorAll(".portion-btn[data-quick-portion]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.quickPortion = Number(btn.dataset.quickPortion) || 1;
      document.querySelectorAll(".portion-btn[data-quick-portion]").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderQuickChips();
    });
  });

  $("streakBadge")?.addEventListener("click", () => $("streakModal")?.classList.remove("hidden"));
  $("shareSummaryBtn")?.addEventListener("click", generateShareCard);

  document.querySelectorAll(".meal-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeMealFilter = btn.dataset.filter;
      document.querySelectorAll(".meal-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderFoodLog();
    });
  });

  document.querySelectorAll(".modal-meal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedModalMeal = btn.dataset.meal;
      syncFormControls();
    });
  });

  $("mealBoxMorning")?.addEventListener("click", () => openFoodModal("breakfast"));
  $("mealBoxLunch")?.addEventListener("click", () => openFoodModal("lunch"));
  $("mealBoxDinner")?.addEventListener("click", () => openFoodModal("dinner"));

  document.querySelector(".hero-mascot-lg")?.addEventListener("click", (e) => {
    mascotHop();
    const r = e.target.getBoundingClientRect();
    launchConfetti(r.left + r.width / 2, r.top + r.height / 2);
    showToast("สู้ๆ นะครับ! น้องอาโวคาโดเป็นกำลังใจให้ 💚");
  });

  $("waterPlusBtn")?.addEventListener("click", (e) => {
    const prev = state.waterMl;
    state.waterMl += 250;
    saveWater();
    mascotHop();
    if (state.waterMl >= state.targets.waterMl && prev < state.targets.waterMl) {
      const r = e.target.getBoundingClientRect();
      launchConfetti(r.left + r.width / 2, r.top);
      showToast("ดื่มน้ำครบเป้าแล้ว! เก่งมากๆ 🎉");
    } else {
      showToast("💧 +1 แก้ว (250 มล.)");
    }
    renderAll();
  });
  $("waterBottleBtn")?.addEventListener("click", (e) => {
    const prev = state.waterMl;
    state.waterMl += 500;
    saveWater();
    mascotHop();
    if (state.waterMl >= state.targets.waterMl && prev < state.targets.waterMl) {
      const r = e.target.getBoundingClientRect();
      launchConfetti(r.left + r.width / 2, r.top);
      showToast("ดื่มน้ำครบเป้าแล้ว! เก่งมากๆ 🎉");
    } else {
      showToast("💧 +500 มล.");
    }
    renderAll();
  });
  $("waterMinusBtn")?.addEventListener("click", () => {
    state.waterMl = Math.max(0, state.waterMl - 250);
    saveWater();
    renderAll();
  });

  $("resetAllBtn")?.addEventListener("click", () => {
    if (!confirm("ต้องการล้างรายการอาหารและน้ำดื่มของวันนี้ใช่ไหมครับ?")) return;
    state.foodLog = [];
    state.waterMl = 0;
    saveFoodLog();
    saveWater();
    renderAll();
    showToast("ล้างข้อมูลวันนี้เรียบร้อยแล้ว");
  });

  $("addFoodForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("foodName")?.value.trim();
    const calories = Number($("foodCalories")?.value);
    const protein = Number($("foodProtein")?.value) || 0;
    const carbs = Number($("foodCarbs")?.value) || 0;
    const fat = Number($("foodFat")?.value) || 0;
    if (!name || isNaN(calories)) return;
    addFoodItem({ name, calories, protein, carbs, fat, meal: state.selectedModalMeal });
    e.target.reset();
  });

  $("saveApiKeyBtn")?.addEventListener("click", () => {
    const key = $("geminiApiKey")?.value.trim();
    if (key) { localStorage.setItem(STORAGE_KEYS.apiKey, key); showToast("บันทึก API Key แล้ว"); }
    else { localStorage.removeItem(STORAGE_KEYS.apiKey); showToast("ลบ API Key แล้ว"); }
  });

  const cameraInput = $("foodCameraInput");
  const galleryInput = $("foodGalleryInput");
  const previewImg = $("foodPreviewImg");
  const placeholder = $("uploadPlaceholder");
  const analyzeBtn = $("analyzePhotoBtn");
  const clearBtn = $("clearPhotoBtn");
  const resultBox = $("analysisResultBox");

  const handleSelectedFile = async (file) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 1024, 0.85);
      if (previewImg) { previewImg.src = compressed.dataUrl; previewImg.classList.remove("hidden"); }
      placeholder?.classList.add("hidden");
      clearBtn?.classList.remove("hidden");
      if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.textContent = "วิเคราะห์รูปอาหาร"; }
      resultBox?.classList.add("hidden");
      state.selectedImageMime = compressed.mimeType;
      state.selectedImageBase64 = compressed.base64;
    } catch (_) {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        if (previewImg) { previewImg.src = dataUrl; previewImg.classList.remove("hidden"); }
        placeholder?.classList.add("hidden");
        clearBtn?.classList.remove("hidden");
        if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.textContent = "วิเคราะห์รูปอาหาร"; }
        resultBox?.classList.add("hidden");
        state.selectedImageMime = file.type || "image/jpeg";
        state.selectedImageBase64 = dataUrl.split(",")[1];
      };
      reader.readAsDataURL(file);
    }
  };

  cameraInput?.addEventListener("change", (e) => handleSelectedFile(e.target.files?.[0]));
  galleryInput?.addEventListener("change", (e) => handleSelectedFile(e.target.files?.[0]));

  clearBtn?.addEventListener("click", () => {
    if (cameraInput) cameraInput.value = "";
    if (galleryInput) galleryInput.value = "";
    state.selectedImageBase64 = null;
    state.selectedImageMime = null;
    previewImg?.classList.add("hidden");
    placeholder?.classList.remove("hidden");
    clearBtn?.classList.add("hidden");
    resultBox?.classList.add("hidden");
    if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.textContent = "วิเคราะห์รูปอาหาร"; }
  });

  analyzeBtn?.addEventListener("click", async () => {
    if (!state.selectedImageBase64) {
      showToast("กรุณากดถ่ายรูป หรือเลือกจากอัลบั้มก่อนนะครับ 📸");
      return;
    }
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "กำลังวิเคราะห์...";
    resultBox?.classList.add("hidden");
    try {
      const apiKey = $("geminiApiKey")?.value.trim();
      let result;
      let isDemo = false;
      if (apiKey) {
        result = await analyzeWithGemini(
          apiKey,
          state.selectedImageBase64,
          state.selectedImageMime,
          (statusText) => { analyzeBtn.textContent = statusText; }
        );
      } else {
        isDemo = true;
        await new Promise((r) => setTimeout(r, 600));
        result = DEMO_PHOTO_FOODS[Math.floor(Math.random() * DEMO_PHOTO_FOODS.length)];
        result = { ...result, note: "โหมดจำลอง (ใส่ Gemini API Key เพื่อวิเคราะห์จริง)" };
      }
      if (resultBox) {
        let photoMult = 1;
        const baseCal = Math.round(Number(result.calories) || 0);
        const baseP = Number(result.protein) || 0;
        const baseC = Number(result.carbs) || 0;
        const baseF = Number(result.fat) || 0;

        resultBox.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
            <input id="analyzedNameInput" type="text" value="${escapeHtml(result.name)}" style="flex:1;min-width:180px;font-weight:700;min-height:42px;padding:6px 10px;" aria-label="แก้ไขชื่อเมนู" />
            ${isDemo ? '<span class="badge">Demo</span>' : ""}
          </div>
          <div class="portion-bar" style="margin:6px 0;">
            <span class="portion-label">ปริมาณ:</span>
            <button type="button" class="portion-btn" data-photo-mult="0.5">ครึ่งจาน 0.5x</button>
            <button type="button" class="portion-btn active" data-photo-mult="1">ปกติ 1x</button>
            <button type="button" class="portion-btn" data-photo-mult="1.5">พิเศษ 1.5x</button>
          </div>
          <div style="margin:6px 0;">
            🔥 <input id="analyzedCalInput" type="number" value="${baseCal}" style="width:92px;display:inline-block;min-height:38px;padding:4px 8px;font-weight:700;" /> kcal
            &nbsp;•&nbsp; <span id="analyzedMacroLine">P ${baseP}g • C ${baseC}g • F ${baseF}g</span>
          </div>
          ${result.ingredients ? `<div style="font-size:0.82rem;color:#14532d;margin-bottom:4px;">👀 เห็น: ${escapeHtml(result.ingredients)}</div>` : ""}
          ${result.note ? `<div style="font-size:0.82rem;margin-bottom:8px;">${escapeHtml(result.note)}</div>` : ""}
          <button id="addAnalyzedBtn" class="btn btn-primary" type="button">+ เพิ่มเมนูนี้</button>
        `;
        resultBox.classList.remove("hidden");

        resultBox.querySelectorAll("[data-photo-mult]").forEach((pBtn) => {
          pBtn.addEventListener("click", () => {
            photoMult = Number(pBtn.dataset.photoMult) || 1;
            resultBox.querySelectorAll("[data-photo-mult]").forEach((b) => b.classList.toggle("active", b === pBtn));
            if ($("analyzedCalInput")) $("analyzedCalInput").value = Math.round(baseCal * photoMult);
            setText("analyzedMacroLine", `P ${Math.round(baseP * photoMult * 10) / 10}g • C ${Math.round(baseC * photoMult * 10) / 10}g • F ${Math.round(baseF * photoMult * 10) / 10}g`);
          });
        });

        $("addAnalyzedBtn")?.addEventListener("click", () => {
          const editedName = $("analyzedNameInput")?.value.trim() || result.name;
          const editedCalories = Number($("analyzedCalInput")?.value);
          const suffix = photoMult === 0.5 ? " (ครึ่งจาน)" : photoMult === 1.5 ? " (พิเศษ)" : "";
          addFoodItem({
            ...result,
            name: editedName.includes("(") ? editedName : `${editedName}${suffix}`,
            emoji: guessFoodEmoji(editedName),
            calories: isNaN(editedCalories) ? Math.round(baseCal * photoMult) : editedCalories,
            protein: Math.round(baseP * photoMult * 10) / 10,
            carbs: Math.round(baseC * photoMult * 10) / 10,
            fat: Math.round(baseF * photoMult * 10) / 10,
            meal: state.selectedModalMeal,
          });
          ignitePhotoFlameToday();
          if (cameraInput) cameraInput.value = "";
          if (galleryInput) galleryInput.value = "";
          state.selectedImageBase64 = null;
          state.selectedImageMime = null;
          previewImg?.classList.add("hidden");
          placeholder?.classList.remove("hidden");
          clearBtn?.classList.add("hidden");
          resultBox.classList.add("hidden");
          closeFoodModal();
        });
      }
    } catch (err) {
      if (resultBox) {
        resultBox.innerHTML = `<strong>เกิดข้อผิดพลาด:</strong> ${escapeHtml(err.message)}`;
        resultBox.classList.remove("hidden");
      }
    } finally {
      analyzeBtn.disabled = false;
      analyzeBtn.textContent = "วิเคราะห์รูปอาหาร";
    }
  });

  $("checkinTodayBtn")?.addEventListener("click", () => openFoodModal());
  $("modalOpenCamBtn")?.addEventListener("click", () => {
    $("streakModal")?.classList.add("hidden");
    openFoodModal();
  });
  $("closeStreakModalBtn")?.addEventListener("click", () => $("streakModal")?.classList.add("hidden"));
  $("streakModal")?.addEventListener("click", (e) => {
    if (e.target === $("streakModal")) $("streakModal")?.classList.add("hidden");
  });

  $("foodFabBtn")?.addEventListener("click", () => openFoodModal());
  $("openFoodModalInlineBtn")?.addEventListener("click", () => openFoodModal());
  $("closeFoodModalBtn")?.addEventListener("click", closeFoodModal);
  $("foodModal")?.addEventListener("click", (e) => { if (e.target === $("foodModal")) closeFoodModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeFoodModal();
      $("streakModal")?.classList.add("hidden");
      if (state.isOnboarded) closeOnboardingModal();
    }
  });
}

loadState();
renderQuickChips();
bindEvents();
initDraggableStreakWidget();
renderAll();
if (!state.isOnboarded) {
  openOnboardingModal(false);
}
