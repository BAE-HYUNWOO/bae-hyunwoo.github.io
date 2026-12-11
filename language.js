(function () {
    const records = {
        cn: [
            ["HSK 6", "243/300", "2026.07.18",
             "L 78 / R 92 / W 73", null],
            ["HSK 6", "218/300", "2022.02.19",
             "L 80 / R 72 / W 66", null],
            ["HSK 6", "188/300", "2020.10.17",
             "L 68 / R 56 / W 64", null]
        ],
        en: [
            ["TOEFL iBT", "4.5/6 (90/120)", "2026.12.06",
             "L 5.0 / R 4.0 / W 5.0 / S 3.5", null],
            ["TOEIC", "860/990", "2026.02.28",
             "LC 450 / RC 410", null],
            ["IELTS Academic", "6.5/9", "2024.08.24",
             "L 7.0 / R 6.5 / W 6.5 / S 6.5", null]
        ]
    };

    const labels = {
        en: {
            title: "Language Proficiency",
            korean: "Korean",
            chinese: "Chinese",
            english: "English",
            native: "Native",
            unavailable: "Certificate not yet uploaded",
            certificate: "View certificate"
        },
        zh: {
            title: "\u8bed\u8a00\u80fd\u529b",
            korean: "\u97e9\u8bed",
            chinese: "\u4e2d\u6587",
            english: "\u82f1\u8bed",
            native: "\u6bcd\u8bed",
            unavailable: "\u6682\u672a\u4e0a\u4f20\u6210\u7ee9\u8bc1\u660e",
            certificate: "\u67e5\u770b\u6210\u7ee9\u8bc1\u660e"
        },
        ko: {
            title: "\uc5b4\ud559 \uc5ed\ub7c9",
            korean: "\ud55c\uad6d\uc5b4",
            chinese: "\uc911\uad6d\uc5b4",
            english: "\uc601\uc5b4",
            native: "\ubaa8\uad6d\uc5b4",
            unavailable: "\uc99d\ube59 \uc774\ubbf8\uc9c0 \ubbf8\ub4f1\ub85d",
            certificate: "\uc131\uc801\ud45c \ubcf4\uae30"
        }
    };

    const expanded = {cn:false, en:false};

    function certificate(record, t) {
        const src = record[4];

        const icon = `
            <svg width="15" height="15"
                 viewBox="0 0 24 24"
                 fill="none" stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <rect x="3" y="3" width="18"
                      height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="m21 15-5-5L5 21"/>
            </svg>`;

        if (!src) {
            return `
                <span class="v8-proof unavailable"
                      title="${t.unavailable}"
                      aria-label="${t.unavailable}">
                    ${icon}
                </span>`;
        }

        return `
            <a class="v8-proof available"
               href="${src}" target="_blank"
               rel="noopener noreferrer"
               title="${t.certificate}">
                ${icon}
                <span class="v8-preview">
                    <img src="${src}" alt="${t.certificate}">
                </span>
            </a>`;
    }

    function detailRows(key, t) {
        return records[key].map(r => `
            <div class="v8-record">
                <div class="v8-record-info">
                    <div class="v8-record-top">
                        <strong>${r[0]}</strong>
                        <span class="v8-record-score">${r[1]}</span>
                        <time>${r[2]}</time>
                    </div>
                    <div class="v8-components">(${r[3]})</div>
                </div>
                ${certificate(r,t)}
            </div>
        `).join("");
    }

    function languageRow(key, name, score, t) {
        return `
            <div class="v8-language-group">
                <button type="button"
                        class="v8-language-row"
                        data-language="${key}"
                        aria-expanded="${expanded[key]}">
                    <strong>${name}</strong>
                    <span class="v8-summary-score">${score}</span>
                    <span class="v8-chevron"></span>
                </button>
                <div class="v8-details"
                     ${expanded[key] ? "" : "hidden"}>
                    ${detailRows(key,t)}
                </div>
            </div>`;
    }

    function findPanel() {
        const direct = document.querySelector(".language-panel");
        if (direct) return direct;

        const headings = Object.values(labels).map(t => t.title);

        const heading = [...document.querySelectorAll("main h2, main h3")]
            .find(el => headings.includes(el.textContent.trim()));

        return heading ? heading.parentElement : null;
    }

    function enhance() {
        const panel = findPanel();
        if (!panel) return;

        const heading = panel.querySelector("h2,h3");
        const headingText = heading ? heading.textContent.trim() : "";

        const lang = Object.keys(labels).find(
            key => labels[key].title === headingText
        ) || (document.documentElement.lang || "en").slice(0,2);

        const t = labels[lang] || labels.en;

        if (panel.querySelector(".v8-language-list") &&
            panel.dataset.v8Lang === lang) return;

        panel.dataset.v8Lang = lang;

        panel.innerHTML = `
            <h2 class="v8-language-title">${t.title}</h2>
            <div class="v8-language-list">
                <div class="v8-language-row v8-native">
                    <strong>${t.korean}</strong>
                    <span class="v8-summary-score">${t.native}</span>
                    <span></span>
                </div>
                ${languageRow("cn",t.chinese,"HSK 6 - 243/300",t)}
                ${languageRow("en",t.english,"IELTS - 6.5",t)}
            </div>`;

        panel.querySelectorAll("button[data-language]").forEach(btn => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.language;
                expanded[key] = !expanded[key];

                btn.setAttribute("aria-expanded", expanded[key]);
                btn.nextElementSibling.hidden = !expanded[key];
            });
        });
    }

    function start() {
        enhance();

        const main = document.querySelector("main");

        if (main) {
            new MutationObserver(enhance).observe(main, {
                childList:true,
                subtree:true
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",start);
    } else {
        start();
    }
})();