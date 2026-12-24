/* ==========================================================================
   MoonWalkers FTC #38056 - Connected Stories & Journals Renderer
   ========================================================================== */

let storiesData = [];
let journalsData = [];
let decisionsData = [];
let currentTag = "ALL";

document.addEventListener("DOMContentLoaded", () => {
    if (typeof marked !== "undefined") {
        marked.setOptions({ gfm: true, breaks: true });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLogModal();
    });
    initConnectedBlog();
});

function resolveMdPath(filename, defaultFolder = "") {
    if (filename.startsWith("assets/")) return filename;
    if (filename.includes("/")) return `assets/blogs/${filename}`;
    return defaultFolder ? `assets/blogs/${defaultFolder}/${filename}` : `assets/blogs/${filename}`;
}

async function initConnectedBlog() {
    try {
        const [storiesRes, jPrimaryRes, decisionsRes] = await Promise.all([
            fetch("assets/blogs/blog-list.json?v=" + Date.now()),
            fetch("assets/blogs/journal-index.json?v=" + Date.now()),
            fetch("assets/blogs/decisions.json?v=" + Date.now())
        ]);
        const journalsRes = jPrimaryRes.ok
            ? jPrimaryRes
            : await fetch("assets/blogs/journal-list.json?v=" + Date.now());
        const rawStories = storiesRes.ok ? await storiesRes.json() : [];
        const rawJournals = journalsRes.ok ? await journalsRes.json() : [];
        decisionsData = decisionsRes.ok ? await decisionsRes.json() : [];

        // Fetch Markdown contents in parallel
        storiesData = await Promise.all(
            rawStories
                .filter(s => !s.archived)
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(async (story) => {
                    const md = await fetchMarkdown(resolveMdPath(story.filename, "stories"));
                    return { ...story, ...md };
                })
        );

        journalsData = await Promise.all(
            rawJournals
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(async (entry) => {
                    const title = entry.title || formatTitleFromFilename(entry.filename);
                    const md = await fetchMarkdown(resolveMdPath(entry.filename));
                    return { ...entry, title, ...md };
                })
        );

        renderSidebarControls();
        renderAllViews("ALL");
        handleUrlDeepLinks();

        if (typeof lucide !== "undefined") lucide.createIcons();
    } catch (err) {
        console.error("Blog initialization error:", err);
    }
}

async function fetchMarkdown(path) {
    try {
        const res = await fetch(`${path}?v=${Date.now()}`);
        if (!res.ok) return { html: `<p class="text-amber-400 font-code text-xs">File not found: ${path}</p>`, excerpt: "Entry pending." };
        const raw = await res.text();
        const html = typeof marked !== "undefined" ? marked.parse(raw) : `<p>${raw}</p>`;
        const excerpt = raw.replace(/[#*`>\-\[\]()!]/g, "").replace(/\s+/g, " ").trim().slice(0, 125) + "...";
        return { html, excerpt };
    } catch {
        return { html: `<p class="text-red-400 font-code text-xs">Error loading ${path}</p>`, excerpt: "Error loading content." };
    }
}

function formatTitleFromFilename(filename) {
    return filename
        .replace(/^journal\//, "")
        .replace(/^\d{4}-\d{2}-\d{2}-/, "")
        .replace(/\.md$/, "")
        .replace(/[-,]+/g, " ")
        .replace(/\b\w/g, c => c.toUpperCase());
}

function filterByTag(tag) {
    currentTag = tag;
    renderSidebarControls();
    renderAllViews(tag);
    if (typeof lucide !== "undefined") lucide.createIcons();
}

function renderAllViews(tag) {
    const filteredStories = tag === "ALL"
        ? storiesData
        : storiesData.filter(s => (s.tags || []).includes(tag));

    const filteredJournals = tag === "ALL"
        ? journalsData
        : journalsData.filter(j => {
            const linkedStoryObjs = storiesData.filter(s => (j.stories || []).includes(s.filename));
            return linkedStoryObjs.some(s => (s.tags || []).includes(tag));
        });

    renderStoryMatrix(filteredStories);
    renderJournalAccordion(filteredJournals);
}

function renderStoryMatrix(stories) {
    const container = document.getElementById("blog-matrix-container");
    const badge = document.getElementById("blog-count-badge");
    if (badge) badge.textContent = `${stories.length} Stories`;
    if (!container) return;

    container.innerHTML = stories.map((story) => {
        const globalIdx = storiesData.findIndex(s => s.filename === story.filename);
        const tagsHtml = (story.tags || []).slice(0, 2)
            .map(t => `<span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-code">${t}</span>`)
            .join("");

        return `
            <article onclick="openStoryModal(${globalIdx})"
                class="cursor-pointer group glass-card p-5 rounded-2xl border border-slate-800 hover:border-cyberCyan/60 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between h-full">
                <div class="space-y-2.5">
                    <div class="flex items-center justify-between text-[11px] font-code text-cyberCyan">
                        <span>${story.date}</span>
                        <span class="text-slate-400">${(story.journal_refs || []).length} logs</span>
                    </div>
                    <h3 class="font-heading text-base font-bold text-white group-hover:text-cyberCyan transition-colors line-clamp-2 leading-snug">
                        ${story.title}
                    </h3>
                    <p class="text-slate-400 text-xs leading-relaxed line-clamp-3">${story.excerpt}</p>
                </div>
                <div class="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <div class="flex flex-wrap gap-1">${tagsHtml}</div>
                    <span class="text-[11px] font-code text-cyberCyan font-semibold flex items-center gap-1 whitespace-nowrap">
                        Story <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                    </span>
                </div>
            </article>
        `;
    }).join("");
}

function renderJournalAccordion(journals) {
    const container = document.getElementById("journal-list-container");
    const badge = document.getElementById("journal-count-badge");
    if (badge) badge.textContent = `${journals.length} Entries`;
    if (!container) return;

    container.innerHTML = journals.map((entry, idx) => {
        const storyLinksHtml = (entry.stories || []).map(storyFile => {
            const sIdx = storiesData.findIndex(s => s.filename === storyFile);
            const sObj = storiesData[sIdx];
            if (!sObj) return "";
            return `<button onclick="openStoryModal(${sIdx})" class="px-2 py-0.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyberCyan border border-cyan-500/30 text-[10px] font-code transition-colors">
                Story: ${sObj.title}
            </button>`;
        }).join("");

        return `
            <div data-journal-file="${entry.filename}" class="journal-item glass-card rounded-xl border border-slate-800 overflow-hidden scroll-mt-28">
                <button onclick="toggleJournalRow(this)" class="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-slate-900/50 transition-colors">
                    <div class="flex flex-wrap items-center gap-3">
                        <span class="font-code text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded">
                            ${entry.date}
                        </span>
                        <h3 class="font-heading text-sm sm:text-base font-bold text-white">${entry.title}</h3>
                    </div>
                    <i data-lucide="chevron-down" class="journal-chevron w-4 h-4 text-cyberCyan shrink-0"></i>
                </button>
                <div class="journal-body ${idx === 0 ? "" : "hidden"} px-5 pb-5 pt-3 border-t border-slate-800/70 space-y-3">
                    ${storyLinksHtml ? `<div class="flex flex-wrap items-center gap-1.5"><span class="font-code text-[10px] text-slate-400 uppercase mr-1">Featured In:</span>${storyLinksHtml}</div>` : ""}
                    <div class="prose prose-invert prose-headings:font-heading prose-headings:text-cyberCyan prose-headings:text-sm max-w-none text-slate-300 text-sm leading-relaxed">
                        ${entry.html}
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function openStoryModal(idx) {
    const story = storiesData[idx];
    if (!story) return;

    document.getElementById("modal-meta").textContent = `${story.date} • ${story.category || "Engineering Story"}`;
    document.getElementById("modal-title").textContent = story.title;
    document.getElementById("modal-tags").innerHTML = (story.tags || [])
        .map(t => `<span class="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyberCyan border border-cyan-500/30 text-xs font-code">${t}</span>`)
        .join("");

    // Dynamically match ADRs from decisions.json where adr.stories includes this story
    const cleanFilename = story.filename.replace(/^stories\//, "");
    const relatedAdrs = decisionsData.filter(adr =>
        (adr.stories || []).some(s => s.replace(/^stories\//, "") === cleanFilename)
    );

    const adrBlock = relatedAdrs.length > 0
        ? `<div class="mt-6 pt-4 border-t border-slate-800 space-y-2">
             <p class="font-code text-xs text-cyberCyan uppercase font-bold">Related Engineering Decisions (${relatedAdrs.length}):</p>
             <div class="flex flex-wrap gap-2">
                 ${relatedAdrs.map(adr => `
                     <a href="about.html?adr=${encodeURIComponent(adr.id)}#decisions" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs font-code text-cyberCyan transition-colors">
                         <span>${adr.id}: ${adr.title}</span>
                         <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                     </a>
                 `).join("")}
             </div>
           </div>`
        : "";

    const linkedJournalsHtml = (story.journal_refs || []).map(jFile => {
        const jObj = journalsData.find(j => j.filename === jFile);
        const label = jObj ? `${jObj.date}: ${jObj.title}` : jFile;
        return `<button onclick="jumpToJournal('${jFile}')" class="text-left px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-code text-emerald-400 transition-colors">
            ↳ ${label}
        </button>`;
    }).join("");

    const refsBlock = linkedJournalsHtml
        ? `<div class="mt-5 pt-4 border-t border-slate-800 space-y-2">
             <p class="font-code text-xs text-slate-400 uppercase font-bold">Supporting Session Journals (${story.journal_refs.length}):</p>
             <div class="flex flex-col gap-1.5">${linkedJournalsHtml}</div>
           </div>`
        : "";

    document.getElementById("modal-body").innerHTML = story.html + adrBlock + refsBlock;
    document.getElementById("log-modal").classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    if (typeof lucide !== "undefined") lucide.createIcons();
}

function jumpToJournal(journalFilename) {
    closeLogModal();
    const target = document.querySelector(`[data-journal-file="${journalFilename}"]`);
    if (!target) return;

    const body = target.querySelector(".journal-body");
    const icon = target.querySelector(".journal-chevron");
    if (body) body.classList.remove("hidden");
    if (icon) icon.setAttribute("data-lucide", "chevron-up");

    target.classList.add("border-emerald-400");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (typeof lucide !== "undefined") lucide.createIcons();
}

function handleUrlDeepLinks() {
    const params = new URLSearchParams(window.location.search);
    const storyParam = params.get("story");
    const journalParam = params.get("journal");

    if (storyParam) {
        const cleanStory = storyParam.replace(/^stories\//, "");
        const idx = storiesData.findIndex(s => s.filename === cleanStory || s.filename === storyParam);
        if (idx !== -1) openStoryModal(idx);
    } else if (journalParam) {
        jumpToJournal(journalParam);
    }
}

function toggleJournalRow(btn) {
    const item = btn.closest(".journal-item");
    const body = item.querySelector(".journal-body");
    const icon = item.querySelector(".journal-chevron");
    const willOpen = body.classList.contains("hidden");

    body.classList.toggle("hidden");
    if (icon) icon.setAttribute("data-lucide", willOpen ? "chevron-up" : "chevron-down");
    if (typeof lucide !== "undefined") lucide.createIcons();
}

function toggleAllJournals(expand) {
    document.querySelectorAll(".journal-item").forEach(item => {
        const body = item.querySelector(".journal-body");
        const icon = item.querySelector(".journal-chevron");
        if (body) body.classList.toggle("hidden", !expand);
        if (icon) icon.setAttribute("data-lucide", expand ? "chevron-up" : "chevron-down");
    });
    if (typeof lucide !== "undefined") lucide.createIcons();
}

function closeLogModal() {
    const modal = document.getElementById("log-modal");
    if (modal) modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
}

function renderSidebarControls() {
    const tagContainer = document.getElementById("tag-filter-container");
    if (tagContainer) {
        const tags = ["ALL", ...new Set(storiesData.flatMap(s => s.tags || []))];
        tagContainer.innerHTML = tags.map(tag => `
            <button onclick="filterByTag('${tag}')" class="px-2 py-1 rounded-md font-code text-[10px] border transition-colors ${
                tag === currentTag
                    ? "bg-cyberCyan/20 text-cyberCyan border-cyberCyan/50 font-bold"
                    : "bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white"
            }">${tag}</button>
        `).join("");
    }

    const jumpList = document.getElementById("quick-jump-list");
    if (jumpList) {
        jumpList.innerHTML = storiesData.map((s, idx) => `
            <li>
                <button onclick="openStoryModal(${idx})" class="w-full text-left py-1 text-slate-400 hover:text-cyberCyan truncate transition-colors">
                    <span class="text-cyberCyan mr-1">★</span>${s.title}
                </button>
            </li>
        `).join("");
    }
}
