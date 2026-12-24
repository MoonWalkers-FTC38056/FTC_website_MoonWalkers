/* ==========================================================================
   Dynamic Navigation Manager - MoonWalkers FTC #38056
   ========================================================================== */

const navLinks = [
    { name: "Home", href: "index.html" },
    { name: "Our Journey", href: "journey.html" },
    { name: "Meet The Team", href: "team.html" },
    { name: "Milestones", href: "achievements.html" },
    { name: "Engineering Blogs", href: "blog.html" },
    { name: "Outreach", href: "connect.html" },
    { name: "The Robot", href: "about.html" },
    { name: "Sponsor Us", href: "sponsors.html", isCta: true }
];

document.addEventListener("DOMContentLoaded", () => {
    renderNavigation();
});

function renderNavigation() {
    const desktopNav = document.getElementById("desktop-nav");
    const mobileNav = document.getElementById("mobile-nav-links");

    if (!desktopNav || !mobileNav) return;

    // Tighten desktop nav spacing & force single-line items
    desktopNav.className = "hidden lg:flex items-center gap-4 xl:gap-6 ml-6 text-[11px] font-heading font-semibold uppercase tracking-wider whitespace-nowrap";

    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    let desktopHtml = "";
    let mobileHtml = "";

    navLinks.forEach(link => {
        const isActive = currentPath === link.href;

        if (link.isCta) {
            desktopHtml += `
                <a href="${link.href}" class="bg-cyberCyan text-black px-3.5 py-2 rounded-lg font-extrabold hover:bg-cyan-300 transition whitespace-nowrap shrink-0">
                    ${link.name}
                </a>`;
            mobileHtml += `
                <a href="${link.href}" class="bg-cyberCyan text-black text-center py-2.5 rounded-lg font-extrabold block">
                    ${link.name}
                </a>`;
        } else {
            const activeDesktopClasses = isActive
                ? "text-cyberCyan border-b-2 border-cyberCyan pb-1 whitespace-nowrap"
                : "text-slate-300 hover:text-cyberCyan transition-colors whitespace-nowrap";

            const activeMobileClasses = isActive
                ? "text-cyberCyan font-bold"
                : "text-slate-300 hover:text-cyberCyan";

            desktopHtml += `<a href="${link.href}" class="${activeDesktopClasses}">${link.name}</a>`;
            mobileHtml += `<a href="${link.href}" class="${activeMobileClasses}">${link.name}</a>`;
        }
    });

    desktopNav.innerHTML = desktopHtml;
    mobileNav.innerHTML = mobileHtml;
}
