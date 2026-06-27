// توليد 10 سنوات مالية قادمة
function generateYears() {
    const select = document.getElementById("yearSelector");
    if (!select) return;

    const currentYear = new Date().getFullYear();

    for (let i = 0; i < 10; i++) {
        const start = currentYear + i;
        const end = start + 1;

        const option = document.createElement("option");
        option.value = `${start}-${end}`;
        option.textContent = `${start}/${end}`;

        select.appendChild(option);
    }
}

document.addEventListener("DOMContentLoaded", generateYears);

// قائمة الجهات (احترافية - تدعم لغتين)
const entities = [
    { ar: "شركة الاستثمار", en: "Investment Company" },
    { ar: "وزارة المالية", en: "Ministry of Finance" },
    { ar: "هيئة المشاريع", en: "Projects Authority" },
    { ar: "شركة التطوير", en: "Development Company" }
];

function generateEntities(lang) {
    const select = document.getElementById("entitySelector");
    if (!select) return;

    select.innerHTML = "";
    entities.forEach(entity => {
        const option = document.createElement("option");
        option.value = entity.en;
        option.textContent = entity[lang];
        select.appendChild(option);
    });
}

// file: static/js/lang.js

document.addEventListener("DOMContentLoaded", () => {
    const langButtons = document.querySelectorAll("[data-lang]");

    // تحميل اللغة المحفوظة
    const savedLang = localStorage.getItem("lang") || "ar";
    setLanguage(savedLang);

    langButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            localStorage.setItem("lang", lang);
            setLanguage(lang);
        });
    });
});

function setLanguage(lang) {
    document.documentElement.lang = lang;

    if (lang === "ar") {
        document.body.dir = "rtl";
    } else {
        document.body.dir = "ltr";
    }

    // تغيير النصوص
    translateText(lang);
    generateEntities(lang);
    adjustLayout(lang);
}

function adjustLayout(lang) {
    const container = document.querySelector(".top-bar");
    if (!container) return;

    container.style.direction = lang === "en" ? "ltr" : "rtl";
}

function translateText(lang) {
    const elements = document.querySelectorAll("[data-key]");

    const translations = {
        ar: {
            title: "ميزانية المشاريع الإنشائية والصيانة",
            work_paths: "مسارات العمل",
            approved: "الميزانية المعتمدة",
            proposal: "مشروع الميزانية",
            archive: "الأرشيف",
            reports: "التقارير والمقارنة",
            year_label: "السنة المالية",
            entity_label: "اسم الجهة",
            entity_value: "شركة الاستثمار",

            // login
            login_subtitle: "تسجيل الدخول إلى النظام",
            username: "اسم المستخدم",
            password: "كلمة المرور",
            username_placeholder: "أدخل اسم المستخدم",
            password_placeholder: "أدخل كلمة المرور",
            login_btn: "دخول"
        },
        en: {
            title: "Construction & Maintenance Budget",
            work_paths: "Work Paths",
            approved: "Approved Budget",
            proposal: "Budget Proposal",
            archive: "Archive",
            reports: "Reports & Comparison",
            year_label: "Fiscal Year",
            entity_label: "Entity Name",
            entity_value: "Investment Company",

            // login
            login_subtitle: "Login to the system",
            username: "Username",
            password: "Password",
            username_placeholder: "Enter username",
            password_placeholder: "Enter password",
            login_btn: "Login"
        }
    };

    elements.forEach(el => {
        const key = el.getAttribute("data-key");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // ترجمة placeholder للحقول
    document.querySelectorAll("[data-key-placeholder]").forEach(el => {
        const key = el.getAttribute("data-key-placeholder");
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}
