(function () {
    const records = {
        cn: [
            ["HSK 6", "243/300", "2026.07.18",
             "L/R/W: 78/92/73", "certificates/hsk-2026.png"],
            ["HSK 6", "218/300", "2022.02.19",
             "L/R/W: 80/72/66", "certificates/hsk-2022.png"],
            ["HSK 6", "188/300", "2020.10.17",
             "L/R/W: 68/56/64", "certificates/hsk-2020.png"]
        ],
        en: [
            ["TOEFL", "4.5/6 (90/120)", "2026.12.06",
             "L/R/W/S: 5/4/5/3.5", "certificates/toefl-2026.png"],
            ["TOEIC", "860/990", "2026.02.28",
             "LC/RC: 450/410", "certificates/toeic-2026.png"],
            ["IELTS", "6.5/9", "2024.08.24",
             "L/R/W/S: 7/6.5/6.5/6.5", "certificates/ielts-2024.png"]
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
                        <span class="v8-components">(${r[3]})</span>
                        <time>${r[2]}</time>
                    </div>
                </div>
                ${certificate(r,t)}
            </div>
        `).join("");
    }


    function englishComparison(t) {
        const lang = Object.keys(labels).find(
            k => labels[k] === t
        ) || "en";

        const l = {
            en: {
                title: "English Proficiency Score Concordance",
                legend: "My score range",
                note: "Approximate alignment",
                missing: "— No reliable corresponding score available.",
                date: "As of December 2026",
                sources: "Sources"
            },
            zh: {
                title: "英语考试成绩对照表",
                legend: "个人成绩区间",
                note: "仅供参考",
                missing: "— 暂无可靠的对应分数。",
                date: "截至2026年12月",
                sources: "参考来源"
            },
            ko: {
                title: "영어시험 점수 환산표",
                legend: "개인 성적 구간",
                note: "참고용 환산",
                missing: "— 신뢰할 만한 대응 점수 없음.",
                date: "2026년 12월 기준",
                sources: "참고출처"
            }
        }[lang];

        const headers = [
            "TOEFL 2026 (Legacy)",
            "IELTS",
            "TOEIC",
            "CET-6 六级",
            "CET-4 四级",
            "Cambridge"
        ];

        const rows = [
            ["6.0 (114–120)", "8.0–9.0", "—",
             "—", "—", "200–230"],

            ["5.5 (107–113)", "7.5", "945–990",
             "580+", "—", "191–199"],

            ["5.0 (95–106)", "7.0", "945–990",
             "530–579", "580+", "185–190"],

            ["4.5 (86–94)", "6.5", "785–940",
             "480–529", "530–579", "176–184"],

            ["4.0 (72–85)", "6.0", "785–940",
             "425–479", "480–529", "169–175"],

            ["3.5 (58–71)", "5.5", "550–780",
             "—", "—", "162–168"],

            ["…", "…", "…", "…", "…", "…"]
        ];

        const sources = [
            ["ETS TOEFL", "https://www.ets.org/toefl.html"],
            ["IELTS", "https://ielts.org/"],
            ["ETS TOEIC", "https://www.ets.org/toeic.html"],
            ["安庆师范大学", "https://www.aqnu.edu.cn/"],
            ["新东方", "https://www.xdf.cn/"],
            ["Cambridge", "https://www.cambridgeenglish.org/"]
        ];

        function highlighted(i, j) {
            return (
                (i === 3 && (j === 0 || j === 1)) ||
                ((i === 3 || i === 4) && j === 2)
            );
        }

        return `
            <div class="v10-concordance">
                <button type="button"
                        class="v10-info"
                        aria-label="${l.title}"
                        aria-expanded="false"
                        title="${l.title}">
                    <svg width="15" height="15"
                         viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.7">
                        <circle cx="12" cy="12" r="9"/>
                        <path d="M12 11v6"/>
                        <circle cx="12" cy="7.5"
                                r=".8"
                                fill="currentColor"/>
                    </svg>
                </button>

                <div class="v10-popup" hidden>
                    <div class="v10-title">
    <span>${l.title}</span>
    <span class="v104-title-note">${l.note}</span>
    <span class="v105-compiled">Compiled: 2026.12</span>
</div>

                    <div class="v10-table-scroll">
                        <table class="v10-table">
                            <thead>
                                <tr>
                                    ${headers.map(h =>
                                        `<th>${h}</th>`
                                    ).join("")}
                                </tr>
                            </thead>

                            <tbody>
                                ${rows.map((row,i) => `
                                    <tr>
                                        ${row.map((value,j) => `
                                            <td class="${
                                                highlighted(i,j)
                                                ? "v10-highlight"
                                                : ""
                                            }">${value}</td>
                                        `).join("")}
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>

                                        <div class="v103-footer">
                        <div class="v103-left">
                            <span class="v103-swatch"></span>
                            <span>${l.legend}</span>
                            
                        </div>

                        <div class="v103-right">
    <span class="v106-source-label">${l.sources}${lang === "zh" ? "：" : ":"}</span>
                            

                            <a href="https://www.ets.org/"
                               target="_blank"
                               rel="noopener noreferrer">ETS</a>

                            <a href="https://ielts.org/"
                               target="_blank"
                               rel="noopener noreferrer">IELTS</a>

                            <a href="https://www.cambridgeenglish.org/"
                               target="_blank"
                               rel="noopener noreferrer">Cambridge</a>

                            <a href="https://www.aqnu.edu.cn/"
                               target="_blank"
                               rel="noopener noreferrer">安庆师范大学</a>

                            <a href="https://www.xdf.cn/"
                               target="_blank"
                               rel="noopener noreferrer">新东方</a>
                        
<a href="https://www.coe.int/en/web/common-european-framework-reference-languages"
   target="_blank"
   rel="noopener noreferrer">CEFR (CoE)</a>
</div>
                    </div>
            </div>`;
    }
    function languageRow(key, name, score, t) {
        return `
            <div class="v8-language-group">
                <div class="v10-row-wrap">
                    <button type="button"
                            class="v8-language-row"
                            data-language="${key}"
                            aria-expanded="${expanded[key]}">
                        <strong>${name}</strong>
                        <span class="v8-summary-score">
                            ${score}
                        </span>
                        <span class="v8-chevron"></span>
                    </button>

                    ${key === "en" ? englishComparison(t) : ""}
                </div>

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

        // V10.1: viewport-level hover popup

        document.querySelectorAll(".v101-floating-popup")
            .forEach(el => el.remove());

        if (window.__v101Cleanup) {
            window.__v101Cleanup();
        }

        const info = panel.querySelector(".v10-info");
        const popup = panel.querySelector(".v10-popup");

        if (info && popup) {

            const score = panel.querySelector(
                '[data-language="en"] .v8-summary-score'
            );

            popup.classList.add("v101-floating-popup");
            document.body.appendChild(popup);

            let closeTimer = null;
            const controller = new AbortController();
            const opts = {signal: controller.signal};

            function openPopup() {
                clearTimeout(closeTimer);

                popup.hidden = false;
                popup.style.setProperty(
                    "display", "block", "important"
                );

                const anchor = info.getBoundingClientRect();
                const width = popup.offsetWidth;
                const height = popup.offsetHeight;

                let left = anchor.right - width;

                left = Math.max(
                    12,
                    Math.min(
                        left,
                        window.innerWidth - width - 12
                    )
                );

                let top = anchor.bottom + 8;

                if (top + height > window.innerHeight - 12) {
                    top = anchor.top - height - 8;
                }

                top = Math.max(
                    12,
                    Math.min(
                        top,
                        window.innerHeight - height - 12
                    )
                );

                popup.style.left = left + "px";
                popup.style.top = top + "px";

                info.setAttribute("aria-expanded", "true");
            }

            function closePopup() {
                clearTimeout(closeTimer);

                popup.hidden = true;
                popup.style.setProperty(
                    "display", "none", "important"
                );

                info.setAttribute("aria-expanded", "false");
            }

            function delayedClose() {
                clearTimeout(closeTimer);

                closeTimer = setTimeout(() => {

                    if (
                        info.matches(":hover") ||
                        popup.matches(":hover") ||
                        (score && score.matches(":hover"))
                    ) {
                        return;
                    }

                    closePopup();

                }, 280);
            }

            // Instant hover
            [info, score].filter(Boolean).forEach(el => {

                el.addEventListener(
                    "mouseenter", openPopup, opts
                );

                el.addEventListener(
                    "mouseleave", delayedClose, opts
                );

            });

            // Keep popup visible while reading
            popup.addEventListener(
                "mouseenter",
                () => clearTimeout(closeTimer),
                opts
            );

            popup.addEventListener(
                "mouseleave", delayedClose, opts
            );

            // Keyboard and mobile support
            info.addEventListener("focus", openPopup, opts);
            info.addEventListener("blur", delayedClose, opts);

            info.addEventListener("click", e => {
                e.preventDefault();
                e.stopPropagation();
                openPopup();
            }, opts);

            document.addEventListener("pointerdown", e => {

                if (
                    !popup.contains(e.target) &&
                    !info.contains(e.target) &&
                    !(score && score.contains(e.target))
                ) {
                    closePopup();
                }

            }, opts);

            document.addEventListener("keydown", e => {
                if (e.key === "Escape") closePopup();
            }, opts);

            window.addEventListener("resize", () => {
                if (!popup.hidden) openPopup();
            }, opts);

            window.addEventListener("scroll", e => {
                if (!popup.contains(e.target)) {
                    closePopup();
                }
            }, {capture:true, signal:controller.signal});

            window.__v101Cleanup = () => {
                clearTimeout(closeTimer);
                controller.abort();
                popup.remove();
            };

            closePopup();
        }
        panel.querySelectorAll("button[data-language]").forEach(btn => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.language;
                expanded[key] = !expanded[key];

                btn.setAttribute("aria-expanded", expanded[key]);
                btn.closest(".v8-language-group").querySelector(".v8-details").hidden = !expanded[key];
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
/* Portfolio V11.1 CEFR */

(() => {
    const levels = {
        "6.0": "C2",
        "5.5": "C1",
        "5.0": "C1",
        "4.5": "B2",
        "4.0": "B2",
        "3.5": "B1",
        "3.0": "B1",
        "2.5": "A2",
        "2.0": "A2",
        "1.5": "A1",
        "1.0": "A1"
    };

    function addCEFR() {
        document.querySelectorAll(".v10-table").forEach(table => {
            if (table.dataset.cefrAdded === "true") return;

            const rows = Array.from(table.rows);
            if (!rows.length) return;

            table.dataset.cefrAdded = "true";

            rows.forEach((row, index) => {
                const first = row.cells[0];
                if (!first) return;

                const cell = document.createElement(
                    index === 0 ? "th" : "td"
                );

                cell.className = "v111-cefr";

                if (index === 0) {
                    cell.textContent = "CEFR";
                } else {
                    const score = first.textContent.trim()
                        .match(/^\d+(?:\.\d+)?/);

                    const level = score
                        ? levels[Number(score[0]).toFixed(1)]
                        : null;

                    cell.textContent = level || "…";

                    
                }

                row.insertBefore(cell, first);
            });
        });
    }

    const observer = new MutationObserver(addCEFR);

    function init() {
        addCEFR();

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();

/* End V11.1 CEFR */
