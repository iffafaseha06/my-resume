/* =====================================
   PERSISTENT SPOTIFY PLAYER
===================================== */

if (!document.querySelector("body > .music-player")) {
    const player = document.createElement("details");
    player.className = "music-player";

    player.innerHTML = `
        <summary>
            <span>♫</span>
            <div class="music-info">
                <strong>My Favourite Playlist</strong>
                <small>Spotify</small>
            </div>
            <span class="music-arrow">⌄</span>
        </summary>

        <iframe
         src="https://open.spotify.com/embed/playlist/37i9dQZF1E37pYeaMZGJG1?utm_source=generator&si=bd8d932b37b14d45"   
            width="100%"
            height="152"
            frameborder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
        </iframe>
    `;

    document.body.insertBefore(
        player,
        document.querySelector("footer")
    );
}


/* =====================================
   LIVE FLIP CLOCK
===================================== */

if (!document.getElementById("liveClock")) {
    const clockBox = document.createElement("div");

    clockBox.className = "live-clock";

    clockBox.innerHTML = `
        <p>MALAYSIA TIME · MYT</p>
        <div id="liveClock" class="flip-clock"></div>
        <p id="liveDate"></p>
    `;

    document.querySelector("main").before(clockBox);
}

const clock = document.getElementById("liveClock");

clock.innerHTML = `
    <span class="flip-digit">0</span>
    <span class="flip-digit">0</span>
    <span class="flip-colon">:</span>
    <span class="flip-digit">0</span>
    <span class="flip-digit">0</span>
    <span class="flip-colon">:</span>
    <span class="flip-digit">0</span>
    <span class="flip-digit">0</span>
`;

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kuala_Lumpur",
        hour12: false
    }).replace(/:/g, "");

    const digits = clock.querySelectorAll(".flip-digit");

    digits.forEach((digit, index) => {

        if (digit.textContent !== time[index]) {

            digit.textContent = time[index];

            digit.classList.remove("flip-animation");

            void digit.offsetWidth;

            digit.classList.add("flip-animation");
        }
    });

    document.getElementById("liveDate").textContent =
        now.toLocaleDateString("en-GB", {
            timeZone: "Asia/Kuala_Lumpur",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();
setInterval(updateClock, 1000);

function toggleClock() {

    const clockBox = document.querySelector(".live-clock");

    const currentPage = window.location.pathname.split("/").pop();

    const isHome = currentPage === "index.html" || currentPage === "";

    if (clockBox) {
        clockBox.style.display = isHome ? "" : "none";
    }
}

toggleClock();

/* =====================================
   ABOUT ME - MY INTERESTS
===================================== */

function showInterest(id) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = panel.style.display === "block";

    document.querySelectorAll(".interest-panel")
        .forEach(item => {
            item.style.display = "none";
        });

    document.querySelectorAll(".interest-card")
        .forEach(card => {
            card.classList.remove("active");
        });

    document.querySelectorAll(".song-item audio")
        .forEach(audio => {
            audio.pause();
        });

    if (!isOpen) {

        panel.style.display = "block";

        document.querySelector(
            '.interest-card[onclick="showInterest(\'' + id + '\')"]'
        )?.classList.add("active");
    }
}


/* PLAY ONE MP3 SONG AT A TIME */

document.addEventListener("play", function(event) {

    document.querySelectorAll("audio").forEach(audio => {

        if (audio !== event.target) {
            audio.pause();
        }

    });

}, true);


/* =====================================
   EXPERIENCE - AREAS OF INVOLVEMENT
===================================== */

function openArea(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".area-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".area-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   FAMILY - FAMILY MEMBERS
===================================== */

function openFamily(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".family-member-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".family-member-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   GALLERY - FAVOURITE MEMORIES
===================================== */

function openAlbum(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".gallery-album-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".gallery-album-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   GALLERY - MY ACHIEVEMENTS
===================================== */

function openAchievement(id, button) {

    const panel = document.getElementById(id);

    if (!panel) return;

    const isOpen = !panel.hidden;

    document.querySelectorAll(".achievement-panel")
        .forEach(item => {
            item.hidden = true;
        });

    document.querySelectorAll(".achievement-card")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (!isOpen) {
        panel.hidden = false;
        button.classList.add("active");
    }
}


/* =====================================
   LUCIDE ICONS
===================================== */

function refreshIcons() {

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

refreshIcons();


/* =====================================
   PAGE NAVIGATION WITHOUT RELOADING
===================================== */

async function loadPage(url, push = true) {

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Page not found");
        }

        const html = await response.text();

        const parser = new DOMParser();

        const doc = parser.parseFromString(
            html, "text/html"
        );

        const newMain = doc.querySelector("main");

        const currentMain = document.querySelector("main");

        if (!newMain || !currentMain) {
            throw new Error("Main section not found");
        }

        currentMain.querySelectorAll("audio")
            .forEach(audio => audio.pause());

        currentMain.innerHTML = newMain.innerHTML;

        document.title = doc.title;

        if (push) {
            history.pushState({}, "", url);
        }

        document.querySelectorAll(".nav-links a")
            .forEach(link => {

                link.classList.toggle(
                    "active",
                    link.href === new URL(
                        url, location.href
                    ).href
                );

            });

        document.querySelector(".menu")
            ?.removeAttribute("open");

        refreshIcons();

toggleClock();

initializeEduJourney();

window.scrollTo(0, 0);
    } catch (error) {

        window.location.href = url;

    }
}


/* =====================================
   NAVIGATION CLICK
===================================== */

document.addEventListener("click", function(event) {

    const link = event.target.closest(
        ".nav-links a, .logo, .home-grid a, .hero a.btn"
    );

    if (
        link &&
        event.button === 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey
    ) {

        event.preventDefault();

        loadPage(link.href);
    }
});


/* =====================================
   BROWSER BACK & FORWARD BUTTON
===================================== */

window.addEventListener("popstate", function() {

    loadPage(location.href, false);

});


/* =========================================
   INTERACTIVE EDUCATION CHAPTERS
========================================= */

function selectEduChapter(id) {

    const section = document.querySelector(
        ".edu-journey-section"
    );

    if (!section) return;

    const chapters = Array.from(
        section.querySelectorAll(".edu-chapter")
    );

    const currentIndex = chapters.findIndex(
        chapter => chapter.id === id
    );

    if (currentIndex === -1) return;


    /* SHOW SELECTED CHAPTER */

    chapters.forEach((chapter, index) => {
        chapter.hidden = index !== currentIndex;
    });


    /* ACTIVE TIMELINE CARD */

    section.querySelectorAll(
        ".edu-journey-list a"
    ).forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + id;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "true");
        } else {
            link.removeAttribute("aria-current");
        }

    });


    /* PREVIOUS & NEXT BUTTONS */

    const previousButton = section.querySelector(
        '[data-chapter-step="-1"]'
    );

    const nextButton = section.querySelector(
        '[data-chapter-step="1"]'
    );

    if (previousButton) {
        previousButton.disabled = currentIndex === 0;
    }

    if (nextButton) {
        nextButton.disabled =
            currentIndex === chapters.length - 1;
    }


    /* UPDATE CHAPTER COUNTER */

    const counter = section.querySelector(
        "#edu-chapter-counter"
    );

    if (counter) {

        counter.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(chapters.length).padStart(2, "0");

    }

}


/* CLICKABLE ACADEMIC TIMELINE */

document.addEventListener("click", function(event) {

    const link = event.target.closest(
        ".edu-journey-list a"
    );

    if (link) {

        if (
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) return;

        event.preventDefault();

        const id = link.getAttribute("href").substring(1);

        selectEduChapter(id);

        history.replaceState(
            history.state,
            "",
            "#" + id
        );

        document.getElementById(id)?.scrollIntoView({
            block: "start"
        });

        return;

    }


    /* PREVIOUS & NEXT NAVIGATION */

    const button = event.target.closest(
        "[data-chapter-step]"
    );

    if (!button || button.disabled) return;

    const section = button.closest(
        ".edu-journey-section"
    );

    if (!section) return;

    const chapters = Array.from(
        section.querySelectorAll(".edu-chapter")
    );

    const currentIndex = chapters.findIndex(
        chapter => !chapter.hidden
    );

    const nextIndex =
        currentIndex + Number(button.dataset.chapterStep);

    if (chapters[nextIndex]) {

        selectEduChapter(chapters[nextIndex].id);

        history.replaceState(
            history.state,
            "",
            "#" + chapters[nextIndex].id
        );

    }

});


/* INITIALIZE EDUCATION PAGE */

function initializeEduJourney() {

    const section = document.querySelector(
        ".edu-journey-section"
    );

    if (!section) return;

    const chapters = Array.from(
        section.querySelectorAll(".edu-chapter")
    );

    const hash = window.location.hash.substring(1);

    const selectedChapter = chapters.find(
        chapter => chapter.id === hash
    ) || chapters[0];

    if (selectedChapter) {
        selectEduChapter(selectedChapter.id);
    }

}

initializeEduJourney();

window.addEventListener(
    "hashchange",
    initializeEduJourney
);

/* FLOATING BACK TO TOP */

const backToTop = document.createElement("button");

backToTop.className = "floating-back-top";
backToTop.type = "button";
backToTop.innerHTML = "↑";
backToTop.title = "Back to Top";
backToTop.setAttribute("aria-label", "Back to Top");

document.body.appendChild(backToTop);

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
});

function updateBackToTop() {
    backToTop.classList.toggle(
        "show",
        window.scrollY > 300
    );
}

window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
);

updateBackToTop();

/* CONTACT FORM - EMAIL SUBMISSION */

document.addEventListener("submit", async function (event) {

    if (event.target.id !== "contact-form") return;

    event.preventDefault();

    const form = event.target;
    const status = form.querySelector("#contact-status");
    const button = form.querySelector(".contact-submit");
    const originalButton = button.innerHTML;

    if (form.action.includes("YOUR_FORM_ID")) {
        status.textContent = "Contact form is not configured yet.";
        return;
    }

    button.disabled = true;
    button.textContent = "Sending...";
    status.textContent = "";

    try {

        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            status.textContent =
                "✓ Message sent successfully! Thank you for reaching out. ♡";

            status.style.color = "#C8FFD9";

            form.reset();

        } else {

            status.textContent =
                "Unable to send your message. Please try again.";

            status.style.color = "#FFD0D0";

        }

    } catch (error) {

        status.textContent =
            "Connection error. Please try again.";

        status.style.color = "#FFD0D0";

    } finally {

        button.disabled = false;
        button.innerHTML = originalButton;

        if (window.lucide) {
            window.lucide.createIcons();
        }

    }

});
/* WEBSITE SEARCH ENGINE */

const searchBox = document.createElement("div");

searchBox.className = "website-search";

searchBox.innerHTML = `
    <input type="search"
           id="website-search-input"
           placeholder="Search website..."
           aria-label="Search website">

    <div id="website-search-results"
         aria-live="polite"
         hidden></div>
`;

const searchMenu = document.querySelector(".menu");

if (searchMenu) {
    searchMenu.before(searchBox);
}

const searchInput = searchBox.querySelector("input");

const searchResults = document.getElementById(
    "website-search-results"
);

const websitePages = [
    { title: "Home", url: "index.html" },
    { title: "About Me", url: "about.html" },
    { title: "Education", url: "education.html" },
    { title: "Experience", url: "experience.html" },
    { title: "Family", url: "family.html" },
    { title: "Gallery", url: "gallery.html" }
];

let searchIndex = null;
let searchRequest = 0;

async function buildSearchIndex() {

    if (!searchIndex) {

        searchIndex = Promise.allSettled(

            websitePages.map(async page => {

                const response = await fetch(page.url);

                if (!response.ok) {
                    throw new Error("Page unavailable");
                }

                const html = await response.text();

                const doc = new DOMParser()
                    .parseFromString(html, "text/html");

                const main = doc.querySelector("main");

                return {
                    ...page,
                    content: main
                        ? main.textContent.toLowerCase()
                        : ""
                };

            })

        );
    }

    return searchIndex;
}

searchInput.addEventListener("input", async function () {

    const request = ++searchRequest;

    const keyword = this.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (!keyword) {
        searchResults.hidden = true;
        return;
    }

    searchResults.hidden = false;
    searchResults.textContent = "Searching...";

    const pages = await buildSearchIndex();

    if (request !== searchRequest) return;

    searchResults.replaceChildren();

    const matches = websitePages.filter(page => {

    const indexedPage = pages.find(item =>
        item.status === "fulfilled" &&
        item.value.url === page.url
    );

    return (
        page.title.toLowerCase().includes(keyword) ||
        (indexedPage &&
         indexedPage.value.content.includes(keyword))
    );

});

    if (!matches.length) {
        searchResults.textContent = "No results found.";
    }

    matches.forEach(page => {

        const link = document.createElement("a");

        link.href = page.url;
        link.textContent = page.title + " ↗";

        link.addEventListener("click", function (event) {

            if (event.ctrlKey || event.metaKey ||
                event.shiftKey || event.altKey) return;

            event.preventDefault();

            searchResults.hidden = true;
            searchInput.value = "";

            if (typeof loadPage === "function") {
                loadPage(link.href);
            } else {
                window.location.href = link.href;
            }

        });

        searchResults.appendChild(link);

    });

    if (pages.some(page => page.status === "rejected")) {

        const note = document.createElement("small");

        note.textContent = "Some pages could not be searched.";

        searchResults.appendChild(note);
    }

});

document.addEventListener("click", function (event) {

    if (!searchBox.contains(event.target)) {
        searchResults.hidden = true;
    }

});

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        searchResults.hidden = true;
    }

});
/* =====================================
   ACCESSIBILITY TOOLS
===================================== */

const accessibility = document.createElement("div");

accessibility.className = "accessibility-widget";

accessibility.innerHTML = `

    <button id="accessibility-toggle"
            type="button"
            aria-label="Accessibility Tools"
            aria-expanded="false"
            aria-controls="accessibility-panel">

        <i data-lucide="accessibility"></i>

    </button>

    <div id="accessibility-panel" hidden>

        <h3>Accessibility Tools</h3>

        <button data-tool="increase">
            <i data-lucide="zoom-in"></i>
            Increase Text
        </button>

        <button data-tool="decrease">
            <i data-lucide="zoom-out"></i>
            Decrease Text
        </button>

        <button data-tool="high-contrast">
            <i data-lucide="contrast"></i>
            High Contrast
        </button>

        <button data-tool="light">
            <i data-lucide="sun"></i>
            Light Background
        </button>

        <button data-tool="underline">
            <i data-lucide="link"></i>
            Underline Links
        </button>

        <button data-tool="readable">
            <i data-lucide="type"></i>
            Readable Font
        </button>

        <button data-tool="text-only">
            <i data-lucide="file-text"></i>
            Text Only Mode
        </button>

        <button data-tool="reduce-motion">
            <i data-lucide="pause-circle"></i>
            Reduce Motion
        </button>

        <button data-tool="reset">
            <i data-lucide="rotate-ccw"></i>
            Reset Settings
        </button>

        <small id="accessibility-status"
               aria-live="polite">
            Text size: 100%
        </small>

        <a href="https://www.nvaccess.org/download/"
           target="_blank"
           rel="noopener noreferrer">

            Screen Reader Support ↗

        </a>

    </div>
`;

document.body.appendChild(accessibility);

const accessibilityToggle =
    document.getElementById("accessibility-toggle");

const accessibilityPanel =
    document.getElementById("accessibility-panel");

/* OPEN AND CLOSE ACCESSIBILITY MENU */

accessibilityToggle.addEventListener("click", function () {

    accessibilityPanel.hidden =
        !accessibilityPanel.hidden;

    this.setAttribute(
        "aria-expanded",
        String(!accessibilityPanel.hidden)
    );

});

/* TEXT SIZE SETTINGS */

let accessibilityFontSize = 100;

const originalFontSizes = new WeakMap();

function applyAccessibilityTextSize() {

    const elements = document.querySelectorAll(
        "main *, header *, footer *, .live-clock *"
    );

    elements.forEach(element => {

        if (element instanceof SVGElement) return;

        if (!originalFontSizes.has(element)) {

            originalFontSizes.set(element, {
                inline: element.style.fontSize,
                computed: parseFloat(
                    getComputedStyle(element).fontSize
                )
            });

        }

    });

    elements.forEach(element => {

        if (!originalFontSizes.has(element)) return;

        const original = originalFontSizes.get(element);

        element.style.fontSize =
            accessibilityFontSize === 100
            ? original.inline
            : original.computed *
              accessibilityFontSize / 100 + "px";

    });

}

/* ACCESSIBILITY OPTIONS */

const accessibilityModes = [
    "high-contrast",
    "light",
    "text-only"
];

const accessibilityOptions = [
    ...accessibilityModes,
    "underline",
    "readable",
    "reduce-motion"
];

accessibilityPanel.addEventListener("click", function (event) {

    const button = event.target.closest("[data-tool]");

    if (!button) return;

    const tool = button.dataset.tool;
    const body = document.body;

    if (tool === "increase") {

        accessibilityFontSize = Math.min(
            accessibilityFontSize + 10, 150
        );

        applyAccessibilityTextSize();

    } else if (tool === "decrease") {

        accessibilityFontSize = Math.max(
            accessibilityFontSize - 10, 80
        );

        applyAccessibilityTextSize();

    } else if (tool === "reset") {

        accessibilityOptions.forEach(option => {
            body.classList.remove("access-" + option);
        });

        accessibilityFontSize = 100;

        applyAccessibilityTextSize();

    } else if (accessibilityModes.includes(tool)) {

        const wasActive = body.classList.contains(
            "access-" + tool
        );

        accessibilityModes.forEach(mode => {
            body.classList.remove("access-" + mode);
        });

        if (!wasActive) {
            body.classList.add("access-" + tool);
        }

    } else {

        body.classList.toggle("access-" + tool);

    }

    updateAccessibilityStatus();

});

/* UPDATE ACTIVE BUTTONS */

function updateAccessibilityStatus() {

    accessibilityPanel
        .querySelectorAll("[data-tool]")
        .forEach(item => {

            if (accessibilityOptions.includes(
                item.dataset.tool
            )) {

                item.setAttribute(
                    "aria-pressed",
                    String(document.body.classList.contains(
                        "access-" + item.dataset.tool
                    ))
                );

            }

        });

    document.getElementById(
        "accessibility-status"
    ).textContent =
        "Text size: " + accessibilityFontSize + "%";

}

updateAccessibilityStatus();

/* KEEP SETTINGS DURING PAGE NAVIGATION */

const accessibilityObserver = new MutationObserver(
    function () {

        if (accessibilityFontSize !== 100) {
            applyAccessibilityTextSize();
        }

    }
);

accessibilityObserver.observe(
    document.querySelector("main"),
    { childList: true }
);

/* CLOSE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    if (!accessibility.contains(event.target)) {

        accessibilityPanel.hidden = true;

        accessibilityToggle.setAttribute(
            "aria-expanded", "false"
        );

    }

});

/* CLOSE MENU USING ESCAPE KEY */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        !accessibilityPanel.hidden) {

        accessibilityPanel.hidden = true;

        accessibilityToggle.setAttribute(
            "aria-expanded", "false"
        );

        accessibilityToggle.focus();

    }

});

refreshIcons();
/* FOOTER - SITE MAP & WEBSITE DATES */

const portfolioFooter = document.querySelector("footer");

if (portfolioFooter) {

    portfolioFooter.innerHTML = `

        <div class="footer-sitemap">

            <h3>Site Map</h3>

            <nav class="sitemap-links" aria-label="Site Map">

                <a href="index.html">Home</a>
                <a href="about.html">About Me</a>
                <a href="education.html">Education</a>
                <a href="experience.html">Experience</a>
                <a href="family.html">Family</a>
                <a href="gallery.html">Gallery</a>

            </nav>

        </div>

        <div class="website-dates">

            <p>Created On: 11 November 2026</p>
            <p>Last Updated: 2 December 2026</p>
            <p>Data Collection: November 2026</p>

        </div>

        <div class="footer-copyright">

            <p>
                © 2026 My Personal Portfolio |
                By Iffa Fasiha Mokhtar ♡
            </p>

        </div>

    `;

}

/* SITE MAP NAVIGATION */

document.addEventListener("click", function(event) {

    const link = event.target.closest(".sitemap-links a");

    if (
        link &&
        event.button === 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey
    ) {

        event.preventDefault();
        loadPage(link.href);

    }

});