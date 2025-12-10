// تشغيل بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  setupYear();
  animateCounters();
  startLiveAlerts();
  setupContactForm();
});

/* ============ YEAR IN FOOTER ============ */
function setupYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/* ============ COUNTERS ============ */
function animateCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  counters.forEach((el) => {
    const target = parseFloat(el.dataset.target);
    const hasDecimal = el.dataset.decimal;
    const decimals = hasDecimal ? parseInt(el.dataset.decimal, 10) || 0 : 0;

    const duration = 2000; // ms
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = target * progress;

      let formatted;
      if (decimals > 0) {
        formatted = current.toFixed(decimals);
      } else {
        formatted = Math.floor(current).toString();
      }

      // تنسيق حسب نوع النص
      if (el.textContent.includes("%") || String(target).includes("%")) {
        el.textContent = `${formatted}%`;
      } else if (el.textContent.includes("s") || String(target).includes("s")) {
        el.textContent = `${formatted}s`;
      } else if (target === 99.9 && el.classList.contains("stat-number")) {
        el.textContent = `${formatted}%`;
      } else if (target === 0.1) {
        el.textContent = `${formatted}s`;
      } else {
        el.textContent = formatted;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

/* ============ LIVE ALERTS & THREATS ============ */
function startLiveAlerts() {
  const alertsList = document.getElementById("live-alerts-list");
  const threatsList = document.getElementById("live-threats-list");

  if (!alertsList || !threatsList) return;

  // بيانات تجريبية
  const alertsData = [
    {
      type: "تم اكتشاف محاولة تجسس إلكتروني من الرياض",
      ip: "192.168.1.194",
      time: "قبل لحظات",
      level: "warning",
    },
    {
      type: "تم اكتشاف وجب رانسوم وير من الخبر",
      ip: "203.0.113.171",
      time: "قبل 3 دقائق",
      level: "danger",
    },
    {
      type: "تم اكتشاف وجب اختراق كلمة مرور من المدينة",
      ip: "198.51.100.10",
      time: "قبل 5 دقائق",
      level: "warning",
    },
    {
      type: "تم حجب اتصال مشبوه من الطائف",
      ip: "192.0.2.139",
      time: "قبل 8 دقائق",
      level: "warning",
    },
  ];

  const threatsData = [
    {
      type: "رانسوم وير",
      ip: "203.0.113.171",
      status: "محجوب نهائيًا",
      level: "danger",
    },
    {
      type: "تجسس إلكتروني",
      ip: "192.0.2.139",
      status: "محجوب جزئيًا",
      level: "warning",
    },
    {
      type: "اختراق كلمة مرور",
      ip: "198.51.100.10",
      status: "تحت المراقبة",
      level: "warning",
    },
  ];

  // دالة إنشاء عنصر في القائمة
  function createAlertItem(obj, isAlert = true) {
    const li = document.createElement("li");
    li.className = "alert-item";

    const main = document.createElement("div");
    main.className = "alert-main";

    const dot = document.createElement("span");
    dot.className = `alert-dot ${obj.level === "danger" ? "danger" : "warning"}`;
    main.appendChild(dot);

    const location = document.createElement("span");
    location.className = "alert-location";
    location.textContent = obj.type;
    main.appendChild(location);

    const meta = document.createElement("div");
    meta.className = "alert-meta";

    const ipSpan = document.createElement("span");
    ipSpan.textContent = `IP: ${obj.ip}`;
    meta.appendChild(ipSpan);

    const timeSpan = document.createElement("span");
    if (isAlert) {
      timeSpan.textContent = obj.time;
    } else {
      timeSpan.textContent = obj.status;
    }
    meta.appendChild(timeSpan);

    li.appendChild(main);
    li.appendChild(meta);

    return li;
  }

  // تعبئة أولية
  alertsData.forEach((a) => alertsList.appendChild(createAlertItem(a, true)));
  threatsData.forEach((t) => threatsList.appendChild(createAlertItem(t, false)));

  let alertIndex = 0;
  let threatIndex = 0;

  function pushNewAlert() {
    alertIndex = (alertIndex + 1) % alertsData.length;
    const base = alertsData[alertIndex];

    // نغيّر الزمن شوي عشان تحس أنه حيّ
    const clone = {
      ...base,
      time: "قبل لحظات",
    };

    alertsList.insertBefore(createAlertItem(clone, true), alertsList.firstChild);

    // نحافظ على عدد محدد
    while (alertsList.children.length > 5) {
      alertsList.removeChild(alertsList.lastChild);
    }
  }

  function pushNewThreat() {
    threatIndex = (threatIndex + 1) % threatsData.length;
    const base = threatsData[threatIndex];

    const clone = {
      ...base,
    };

    threatsList.insertBefore(createAlertItem(clone, false), threatsList.firstChild);

    while (threatsList.children.length > 5) {
      threatsList.removeChild(threatsList.lastChild);
    }
  }

  // كل 4–6 ثواني نضيف عنصر جديد
  setInterval(pushNewAlert, 4500);
  setInterval(pushNewThreat, 6000);
}

/* ============ CONTACT FORM ============ */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("تم استلام رسالتك بنجاح ✅\n(هذا نموذج تجريبي، لا يتم إرسال البيانات فعليًا)");
    form.reset();
  });
}
