// Builds the Time Tracker and Cleaning Plan Manager projects (loaded after main.js)
const drive = "https://drive.google.com/file/d/";
const showcases = [
  {
    id: "tt",
    tone: "",
    repo: "time-tracker",
    demo: "1fuDb69YWKqYwaDZma9YVrFXcVVeEe4Cl",
    walk: "1qvXX2Hw6CraWjbpD3K8HkfkFcb9v9nHD",
    web: "timetracker-1-dashboard",
    phone: "timetracker-4-clock",
    thumbs: [
      "timetracker-2-shifts",
      "timetracker-3-reports",
      "timetracker-5-history",
    ],
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Fastify",
      "Zod",
      "React",
      "Tailwind CSS",
      "Supabase",
    ],
    en: {
      label: "Mobile app + web dashboard",
      title: "Time Tracker",
      desc: "Shift and time tracking: employees clock in from their phones, while managers follow attendance live and plan shifts from the web.",
      f1: "Clock in and out with breaks, a live timer and break rules",
      f2: "Live view of who is working, weekly shift planner and CSV reports",
      f3: "Admin, manager and employee roles with row level security",
      problem:
        "Managers need to know who is working now and how many hours each person worked.",
      solution:
        "One API shared by a mobile app for employees and a role-based dashboard for managers.",
      challenge:
        "Blocking two open time entries for the same employee with a unique index.",
    },
    ar: {
      label: "تطبيق موبايل ولوحة تحكم",
      title: "Time Tracker",
      desc: "نظام متابعة الورديات وساعات العمل: يسجل الموظف حضوره من الموبايل، ويتابع المدير الحضور لحظيًا ويخطط الورديات من الويب.",
      f1: "تسجيل الحضور والانصراف مع الاستراحات ومؤقت مباشر وقواعد للاستراحة",
      f2: "عرض لحظي للموجودين في العمل، ومخطط أسبوعي للورديات وتقارير CSV",
      f3: "أدوار المسؤول والمدير والموظف مع أمان على مستوى الصفوف",
      problem: "يحتاج المدير إلى معرفة من يعمل الآن وعدد ساعات كل موظف.",
      solution:
        "واجهة API واحدة يستخدمها تطبيق الموظفين ولوحة تحكم المديرين حسب الأدوار.",
      challenge: "منع وجود تسجيلي حضور مفتوحين لنفس الموظف باستخدام قيد فريد.",
    },
  },
  {
    id: "cp",
    tone: "green",
    repo: "cleaning-plan-manager",
    demo: "1j2rPtIuv7TrOA24zunVwCB_BG1WTp6wI",
    walk: "1LBZoTtcIhPaf_zYjMTn1U30ZjIBqQkiJ",
    web: "cleaning-1-dashboard",
    phone: "cleaning-4-rooms",
    thumbs: ["cleaning-2-proof-trail", "cleaning-3-qr", "cleaning-5-checklist"],
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Fastify",
      "Zod",
      "React",
      "Tailwind CSS",
      "Supabase",
    ],
    en: {
      label: "QR verification system",
      title: "Cleaning Plan Manager",
      desc: "Cleaning verification for hotels and facilities: staff scan a QR code in each room, and the admin follows every cleaning from the web.",
      f1: "A cleaning counts only after scanning the room QR code",
      f2: "Offline scans are stored on the phone and synced later",
      f3: "Live activity, proof trail with PDF and CSV export, and audit log",
      problem:
        "A paper checklist does not prove that a room was really cleaned.",
      solution:
        "A QR scan from the staff app creates a timestamped record that the admin can review.",
      challenge:
        "Syncing offline scans without duplicates while keeping the original scan time.",
    },
    ar: {
      label: "نظام تحقق باستخدام QR",
      title: "Cleaning Plan Manager",
      desc: "نظام للتحقق من النظافة في الفنادق والمنشآت: يمسح الموظف رمز QR في كل غرفة، ويتابع المسؤول كل عملية تنظيف من الويب.",
      f1: "لا يُحتسب التنظيف إلا بعد مسح رمز الغرفة",
      f2: "تُحفظ عمليات المسح دون إنترنت على الهاتف وتتم مزامنتها لاحقًا",
      f3: "نشاط مباشر وسجل إثبات مع تصدير PDF وCSV وسجل تدقيق",
      problem: "قائمة المهام الورقية لا تثبت أن الغرفة نُظفت فعلًا.",
      solution: "مسح رمز QR من تطبيق الموظف ينشئ سجلًا بالوقت يراجعه المسؤول.",
      challenge:
        "مزامنة عمليات المسح دون تكرار مع الحفاظ على وقت المسح الأصلي.",
    },
  },
];

translations.en["sh.demo"] = "Watch demo";
translations.en["sh.walk"] = "Walkthrough";
translations.ar["sh.demo"] = "شاهد العرض";
translations.ar["sh.walk"] = "الشرح الكامل";

function shot(name, className, title) {
  // Phone screenshots are portrait, all other screenshots are 1920x1080
  const phoneSizes = {
    "timetracker-4-clock": 'width="592" height="1280"',
    "timetracker-5-history": 'width="592" height="1280"',
    "cleaning-4-rooms": 'width="740" height="1600"',
    "cleaning-5-checklist": 'width="740" height="1600"',
  };
  const size = phoneSizes[name] || 'width="1920" height="1080"';

  return (
    '<button type="button" class="shot ' +
    className +
    '" data-full="images/' +
    name +
    '.png" data-caption="' +
    title +
    '"><img src="images/' +
    name +
    '.png" ' +
    size +
    ' alt="' +
    title +
    ' screenshot" loading="lazy"></button>'
  );
}

function buildShowcase(p) {
  ["en", "ar"].forEach(function (lang) {
    Object.keys(p[lang]).forEach(function (key) {
      translations[lang][p.id + "." + key] = p[lang][key];
    });
  });

  const t = function (tag, key, extra) {
    return (
      "<" +
      tag +
      " " +
      (extra || "") +
      ' data-i18n="' +
      key +
      '">' +
      translations.en[key] +
      "</" +
      tag +
      ">"
    );
  };
  const own = function (tag, key, extra) {
    return t(tag, p.id + "." + key, extra);
  };
  const title = p.en.title;

  const article = document.createElement("article");
  article.className = "showcase " + p.tone;
  article.id = p.id;
  article.innerHTML =
    '<div class="project-info">' +
    own("p", "label", 'class="project-label"') +
    own("h3", "title") +
    own("p", "desc") +
    "</div>" +
    '<div data-gallery="' +
    p.id +
    '"><div class="stage"><div class="tilt">' +
    shot(p.web, "browser", title) +
    shot(p.phone, "phone", title) +
    "</div></div>" +
    '<div class="showcase-grid"><div class="project-info">' +
    '<ul class="feature-list">' +
    own("li", "f1") +
    own("li", "f2") +
    own("li", "f3") +
    "</ul>" +
    '<ul class="tags">' +
    p.tags
      .map(function (tag) {
        return "<li>" + tag + "</li>";
      })
      .join("") +
    "</ul>" +
    '<details class="case-study">' +
    t("summary", "case.summary") +
    '<div class="case-grid">' +
    '<div class="case-block">' +
    t("h4", "case.problem") +
    own("p", "problem") +
    "</div>" +
    '<div class="case-block">' +
    t("h4", "case.solution") +
    own("p", "solution") +
    "</div>" +
    '<div class="case-block case-wide">' +
    t("h4", "case.challenges") +
    own("p", "challenge") +
    "</div></div></details>" +
    '<div class="project-links">' +
    t(
      "button",
      "sh.demo",
      'type="button" class="btn btn-primary btn-sm" data-video="' +
        p.demo +
        '"',
    ) +
    t(
      "button",
      "sh.walk",
      'type="button" class="btn btn-ghost btn-sm" data-video="' + p.walk + '"',
    ) +
    t(
      "a",
      "proj.source",
      'class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://github.com/Ahmed-ashraf1111/' +
        p.repo +
        '"',
    ) +
    '</div></div><div class="thumbs">' +
    p.thumbs
      .map(function (name) {
        return shot(name, "", title);
      })
      .join("") +
    "</div></div></div>";

  // Connect the new images to the existing lightbox
  const shots = Array.from(article.querySelectorAll(".shot"));
  shots.forEach(function (el, index) {
    el.addEventListener("click", function () {
      openLightbox(shots, index);
    });
  });

  // Small 3D tilt that follows the mouse
  const stage = article.querySelector(".stage");
  if (!reduceMotion) {
    stage.addEventListener("mousemove", function (event) {
      const box = stage.getBoundingClientRect();
      stage.style.setProperty(
        "--ry",
        ((event.clientX - box.left) / box.width - 0.5) * 8 + "deg",
      );
      stage.style.setProperty(
        "--rx",
        (0.5 - (event.clientY - box.top) / box.height) * 8 + "deg",
      );
    });
    stage.addEventListener("mouseleave", function () {
      stage.style.setProperty("--rx", "0deg");
      stage.style.setProperty("--ry", "0deg");
    });
  }

  paletteItems.push({ label: title, group: "Project", selector: "#" + p.id });
  return article;
}

// Video popup using the Google Drive player
function openVideo(id) {
  const modal = document.createElement("div");
  modal.className = "video-modal";
  modal.innerHTML =
    '<button type="button" class="btn btn-ghost btn-sm">&times;</button>' +
    '<iframe src="' +
    drive +
    id +
    '/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>';

  function close() {
    modal.remove();
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onKey);
  }
  function onKey(event) {
    if (event.key === "Escape") close();
  }

  modal.addEventListener("click", function (event) {
    if (event.target !== modal.querySelector("iframe")) close();
  });
  document.addEventListener("keydown", onKey);
  document.body.appendChild(modal);
  document.body.classList.add("no-scroll");
}

const firstProject = document.getElementById("domus");
showcases.forEach(function (p) {
  firstProject.before(buildShowcase(p));
});

// main.js runs before these cards exist, so they need their own reveal observer
if (!reduceMotion && "IntersectionObserver" in window) {
  const showcaseObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 },
  );

  document.querySelectorAll(".showcase").forEach(function (el) {
    el.classList.add("reveal");
    showcaseObserver.observe(el);
  });
}

document.querySelectorAll("[data-video]").forEach(function (button) {
  button.addEventListener("click", function () {
    // Phones get the full screen Drive player, the small popup is hard to use there
    if (window.matchMedia("(max-width: 768px)").matches) {
      window.open(drive + button.dataset.video + "/view", "_blank");
    } else {
      openVideo(button.dataset.video);
    }
  });
});

// Update the project counters and add the new skills
document.querySelector(".hero-stats strong").textContent = "6";
apiBody.textContent = apiBody.textContent.replace(
  '"projects": 4',
  '"projects": 6',
);
if (reduceMotion) apiBody.innerHTML = highlightJson(apiBody.textContent);

const skillLists = document.querySelectorAll(".skill-card .tags");
[
  ["React Native", "Expo", "TypeScript", "Offline sync", "QR code scanning"],
  ["Fastify", "Zod", "Role-based access"],
  ["Supabase", "Row Level Security"],
].forEach(function (names, i) {
  names.forEach(function (name) {
    const item = document.createElement("li");
    item.textContent = name;
    skillLists[i].appendChild(item);
  });
});

applyLang(currentLang);
