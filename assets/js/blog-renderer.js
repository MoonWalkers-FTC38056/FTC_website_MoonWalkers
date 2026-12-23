/* ==========================================================================
  MoonWalkers FTC #38056 - Enhanced Markdown Blog Renderer Manager
  ========================================================================== */

let allPostsCache = [];
let currentArchiveFilter = false;
let currentTagFilter = "ALL";

document.addEventListener("DOMContentLoaded", () => {
    if (typeof marked !== 'undefined') {
        marked.setOptions({
            gfm: true,
            breaks: true
        });
    }
    initBlog();
});

async function initBlog() {
    const container = document.getElementById("blog-container");
    if (!container) return;

    try {
        const manifestRes = await fetch("assets/blogs/blog-list.json");
        if (!manifestRes.ok) throw new Error("Could not locate assets/blogs/blog-list.json");

        const posts = await manifestRes.json();
        // Sort newest first
        allPostsCache = posts.sort((a, b) => new Date(b.date) - new Date(a.date));

        renderBlogPosts(false, "ALL");
    } catch (error) {
        container.innerHTML = `
            <div class="p-6 border border-red-500/30 rounded-2xl bg-red-500/10 text-red-400 font-code text-xs">
                <strong class="block text-white mb-1">Manifest Fetch Error</strong>
                Ensure <code>assets/blogs/blog-list.json</code> is valid JSON and served via a local web server.
            </div>`;
    }
}

function loadBlogPosts(showArchived = false) {
    renderBlogPosts(showArchived, "ALL");
}

function filterByTag(tag) {
    renderBlogPosts(currentArchiveFilter, tag);
}

async function renderBlogPosts(showArchived = false, selectedTag = "ALL") {
    currentArchiveFilter = showArchived;
    currentTagFilter = selectedTag;

    const container = document.getElementById("blog-container");
    if (!container) return;

    updateArchiveButtonsUI(showArchived);

    // Filter by archive status
    const archiveFiltered = allPostsCache.filter(p => Boolean(p.archived) === showArchived);

    // Update dynamic tag pills & quick-jump sidebar
    updateSidebarControls(archiveFiltered, selectedTag);

    // Filter by subsystem tag
    const targetPosts = selectedTag === "ALL"
        ? archiveFiltered
        : archiveFiltered.filter(p => (p.tags || []).includes(selectedTag));

    if (targetPosts.length === 0) {
        container.innerHTML = `
            <div class="p-8 text-center text-slate-400 font-code text-xs border border-slate-800 rounded-2xl bg-slate-900/40">
                No matching ${showArchived ? 'archived' : 'active'} log entries found.
            </div>`;
        return;
    }

    // Fetch all Markdown files in parallel
    const renderedPosts = await Promise.all(
        targetPosts.map(async (post, idx) => {
            let markdownHtml = "";
            let wordCount = 0;

            try {
                const mdRes = await fetch(`assets/blogs/${post.filename}`);
                if (mdRes.ok) {
                    const rawMarkdown = await mdRes.text();
                    wordCount = rawMarkdown.trim().split(/\s+/).length;
                    markdownHtml = typeof marked !== 'undefined'
                        ? marked.parse(rawMarkdown)
                        : `<p>${rawMarkdown}</p>`;
                } else {
                    markdownHtml = `<p class="text-amber-400 font-code text-xs">Warning: <code>assets/blogs/${post.filename}</code> not found.</p>`;
                }
            } catch (err) {
                markdownHtml = `<p class="text-red-400 font-code text-xs">Error parsing markdown content.</p>`;
            }

            const readTime = Math.max(1, Math.ceil(wordCount / 200));
            const postId = `log-entry-${idx}`;
            const tagsHtml = (post.tags || [])
                .map(t => `<span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-code">${t}</span>`)
                .join("");

            const authorHtml = post.author
                ? `<span class="text-slate-400 flex items-center gap-1"><i data-lucide="user" class="w-3.5 h-3.5 text-cyberCyan"></i> ${post.author}</span>`
                : "";

            // Expand the newest post by default, collapse older ones for clean scanning
            const isExpanded = idx === 0;

            return `
                <article id="${postId}" class="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-colors space-y-4 scroll-mt-24">
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-code pb-3 border-b border-slate-800/80">
                        <div class="flex flex-wrap items-center gap-4">
                            <span class="text-cyberCyan font-semibold flex items-center gap-1.5">
                                <i data-lucide="calendar" class="w-4 h-4"></i> ${post.date}
                            </span>
                            ${authorHtml}
                            <span class="text-slate-500">${readTime} min read</span>
                        </div>
                        <div class="flex items-center gap-2">
                            ${tagsHtml}
                            ${post.archived
                                ? '<span class="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[10px] uppercase font-bold">Archived</span>'
                                : '<span class="bg-cyan-500/10 text-cyberCyan border border-cyan-500/30 px-2 py-0.5 rounded text-[10px] uppercase font-bold">Active</span>'}
                        </div>
                    </div>

                    <h2 class="font-heading text-xl sm:text-2xl font-bold text-white tracking-wide">${post.title}</h2>

                    <div class="relative">
                        <div id="${postId}-body" class="blog-content prose prose-invert prose-headings:font-heading prose-headings:text-cyberCyan prose-headings:text-base prose-headings:mt-4 prose-headings:mb-2 prose-p:my-2 prose-ul:my-2 prose-li:my-0.5 prose-img:rounded-xl prose-img:border prose-img:border-slate-700 max-w-none text-slate-300 text-sm leading-relaxed transition-all duration-300 ${isExpanded ? '' : 'max-h-44 overflow-hidden'}">
                            ${markdownHtml}
                        </div>
                        <div id="${postId}-fade" class="${isExpanded ? 'hidden' : ''} pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0b1120] to-transparent"></div>
                    </div>

                    <div class="pt-2">
                        <button onclick="togglePostExpand('${postId}')" id="${postId}-btn" class="inline-flex items-center gap-1.5 text-xs font-code font-semibold text-cyberCyan hover:text-white transition-colors">
                            <span>${isExpanded ? 'Collapse Log' : 'Read Full Log'}</span>
                            <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4"></i>
                        </button>
                    </div>
                </article>
            `;
        })
    );

    container.innerHTML = renderedPosts.join("");

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function togglePostExpand(postId) {
    const body = document.getElementById(`${postId}-body`);
    const fade = document.getElementById(`${postId}-fade`);
    const btn = document.getElementById(`${postId}-btn`);
    if (!body || !btn) return;

    const isCollapsed = body.classList.contains("max-h-44");
    if (isCollapsed) {
        body.classList.remove("max-h-44", "overflow-hidden");
        if (fade) fade.classList.add("hidden");
        btn.innerHTML = `<span>Collapse Log</span><i data-lucide="chevron-up" class="w-4 h-4"></i>`;
    } else {
        body.classList.add("max-h-44", "overflow-hidden");
        if (fade) fade.classList.remove("hidden");
        btn.innerHTML = `<span>Read Full Log</span><i data-lucide="chevron-down" class="w-4 h-4"></i>`;
    }

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function updateArchiveButtonsUI(showArchived) {
    const activeBtn = document.getElementById("filter-active");
    const archivedBtn = document.getElementById("filter-archived");
    if (!activeBtn || !archivedBtn) return;

    activeBtn.className = !showArchived
        ? "px-3 py-2 rounded-lg bg-cyberCyan/20 text-cyberCyan border border-cyberCyan/40 text-left font-bold transition-colors"
        : "px-3 py-2 rounded-lg bg-slate-900 text-slate-400 border border-slate-800 text-left hover:text-white transition-colors";
    archivedBtn.className = showArchived
        ? "px-3 py-2 rounded-lg bg-cyberCyan/20 text-cyberCyan border border-cyberCyan/40 text-left font-bold transition-colors"
        : "px-3 py-2 rounded-lg bg-slate-900 text-slate-400 border border-slate-800 text-left hover:text-white transition-colors";
}

function updateSidebarControls(posts, selectedTag) {
    // Populate Subsystem Tag Filter if #tag-filter-container exists in blog.html
    const tagContainer = document.getElementById("tag-filter-container");
    if (tagContainer) {
        const uniqueTags = ["ALL", ...new Set(posts.flatMap(p => p.tags || []))];
        tagContainer.innerHTML = uniqueTags.map(tag => {
            const active = tag === selectedTag;
            return `<button onclick="filterByTag('${tag}')" class="px-2.5 py-1 rounded-md font-code text-[11px] border transition-colors ${
                active
                    ? "bg-cyberCyan/20 text-cyberCyan border-cyberCyan/50 font-bold"
                    : "bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white"
            }">${tag}</button>`;
        }).join("");
    }

    // Populate Quick-Jump Index if #quick-jump-list exists in blog.html
    const jumpList = document.getElementById("quick-jump-list");
    if (jumpList) {
        jumpList.innerHTML = posts.map((post, idx) => ``).join("");
    }
}
