// Interactive Enhancement Layer for Pre-Rendered Semantic HTML
// Progressive enhancement: 100% of content is already in index.html for SEO & zero-CLS rendering.

(function () {
    "use strict";

    // Compute balanced 12-column spans when filtering pre-rendered project cards
    function getColSpan(index, total) {
        if (total === 7) {
            return ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"][index] || "lg:col-span-4";
        }
        if (total === 5) {
            return ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"][index] || "lg:col-span-4";
        }
        if (total === 4 || total === 2) {
            return "lg:col-span-6";
        }
        if (total === 3) {
            return "lg:col-span-4";
        }
        return "lg:col-span-12";
    }

    const ALL_SPAN_CLASSES = ["lg:col-span-12", "lg:col-span-7", "lg:col-span-6", "lg:col-span-5", "lg:col-span-4"];

    // -------------------------------------------------------------------------
    // 1. PROJECT FILTER TABS (enhances pre-rendered DOM cards in place)
    // -------------------------------------------------------------------------
    function initProjectFilters() {
        const filterContainer = document.getElementById("project-filters");
        const spotlightEl = document.getElementById("spotlight");
        const gridEl = document.getElementById("projects-grid");
        const liveStatus = document.getElementById("filter-status");
        if (!filterContainer || !gridEl) return;

        const tabs = Array.from(filterContainer.querySelectorAll("button[data-filter]"));
        const cards = Array.from(gridEl.querySelectorAll(".project-card"));

        function applyFilter(filterId) {
            tabs.forEach(tab => {
                const isSelected = tab.getAttribute("data-filter") === filterId;
                tab.setAttribute("aria-selected", String(isSelected));
                const countSpan = tab.querySelector("span:last-child");

                if (isSelected) {
                    tab.className = "filter-tab px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 bg-[#f2f2ee] text-graphite-950 border-[#f2f2ee]";
                    if (countSpan) countSpan.className = "font-mono text-[11px] text-zinc-700";
                } else {
                    tab.className = "filter-tab px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-xs font-medium text-zinc-300 flex items-center gap-1.5";
                    if (countSpan) countSpan.className = "font-mono text-[11px] text-zinc-500";
                }
            });

            const showSpotlight = filterId === "all" || filterId === "webapp";
            if (spotlightEl) {
                spotlightEl.classList.toggle("hidden", !showSpotlight);
            }

            const matchingCards = [];
            cards.forEach(card => {
                const primary = card.getAttribute("data-category") || "";
                const extras = (card.getAttribute("data-extra-categories") || "").split(",").filter(Boolean);
                const matches = filterId === "all" || primary === filterId || extras.includes(filterId);

                if (matches) {
                    card.classList.remove("hidden");
                    matchingCards.push(card);
                } else {
                    card.classList.add("hidden");
                }
            });

            gridEl.classList.toggle("hidden", matchingCards.length === 0);

            matchingCards.forEach((card, idx) => {
                ALL_SPAN_CLASSES.forEach(cls => card.classList.remove(cls));
                card.classList.add(getColSpan(idx, matchingCards.length));

                // Re-trigger subtle staggered entrance
                card.classList.remove("card-enter");
                void card.offsetWidth;
                card.style.animationDelay = `${idx * 45}ms`;
                card.classList.add("card-enter");
            });

            if (liveStatus) {
                const totalShown = (showSpotlight ? 1 : 0) + matchingCards.length;
                liveStatus.textContent = `Showing ${totalShown} project${totalShown === 1 ? "" : "s"}.`;
            }
        }

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                applyFilter(tab.getAttribute("data-filter") || "all");
            });
        });
    }

    // -------------------------------------------------------------------------
    // 2. REFINED PRECISION CURSOR + OFFSET ACTION TAG
    // -------------------------------------------------------------------------
    function initCustomCursor() {
        const isFinePointer = window.matchMedia("(pointer: fine)").matches;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!isFinePointer || prefersReducedMotion) return;

        const dot = document.getElementById("cursor-dot");
        const ring = document.getElementById("cursor-ring");
        const pill = document.getElementById("cursor-pill");
        if (!dot || !ring || !pill) return;

        const root = document.documentElement;
        root.classList.add("has-custom-cursor");

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;
        let pillX = mouseX;
        let pillY = mouseY;
        let isVisible = false;

        window.addEventListener("mousemove", e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!isVisible) {
                isVisible = true;
                ringX = pillX = mouseX;
                ringY = pillY = mouseY;
                root.classList.add("cursor-visible");
            }
            dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        }, { passive: true });

        // Restore native cursor cleanly if user navigates via Tab keyboard
        window.addEventListener("keydown", e => {
            if (e.key === "Tab") {
                root.classList.remove("cursor-visible");
            }
        });

        document.addEventListener("mouseleave", () => {
            isVisible = false;
            root.classList.remove("cursor-visible");
        });

        document.addEventListener("mouseenter", () => {
            isVisible = true;
            root.classList.add("cursor-visible");
        });

        window.addEventListener("mousedown", () => ring.classList.add("is-pressed"));
        window.addEventListener("mouseup", () => ring.classList.remove("is-pressed"));

        document.addEventListener("mouseover", e => {
            const target = e.target;
            if (!(target instanceof Element)) return;

            if (target.closest("input, textarea")) {
                dot.classList.add("is-ibeam");
                dot.classList.remove("is-active");
                ring.classList.remove("is-interactive");
                pill.classList.remove("is-shown");
                return;
            }

            dot.classList.remove("is-ibeam");

            const labeled = target.closest("[data-cursor-label]");
            if (labeled) {
                pill.textContent = labeled.getAttribute("data-cursor-label") || "Open ↗";
                pill.classList.add("is-shown");
                ring.classList.add("is-interactive");
                dot.classList.add("is-active");
                return;
            }

            pill.classList.remove("is-shown");

            if (target.closest("a, button, [role='tab']")) {
                ring.classList.add("is-interactive");
                dot.classList.add("is-active");
            } else {
                ring.classList.remove("is-interactive");
                dot.classList.remove("is-active");
            }
        });

        function tick() {
            ringX += (mouseX - ringX) * 0.2;
            ringY += (mouseY - ringY) * 0.2;
            pillX += (mouseX + 18 - pillX) * 0.22;
            pillY += (mouseY + 16 - pillY) * 0.22;

            ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
            pill.style.transform = `translate3d(${pillX.toFixed(2)}px, ${pillY.toFixed(2)}px, 0)`;
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // -------------------------------------------------------------------------
    // 3. SUBTLE SURFACE RADIAL HIGHLIGHT & MAGNETIC BUTTONS
    // -------------------------------------------------------------------------
    function initSurfaceAndMagnetic() {
        const isFinePointer = window.matchMedia("(pointer: fine)").matches;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!isFinePointer) return;

        document.querySelectorAll(".surface-card").forEach(card => {
            card.addEventListener("mousemove", e => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
            }, { passive: true });
        });

        if (prefersReducedMotion) return;

        document.querySelectorAll(".magnetic-btn").forEach(btn => {
            btn.addEventListener("mousemove", e => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
                btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            }, { passive: true });

            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "";
            });
        });
    }

    // -------------------------------------------------------------------------
    // 4. SCROLL REVEAL, METRIC COUNTERS & SCROLL SPY
    // -------------------------------------------------------------------------
    function initScrollAndReveals() {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -25px 0px" });

        document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

        const counters = document.querySelectorAll("[data-count-target]");
        const counterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                counterObserver.unobserve(el);

                const target = parseInt(el.getAttribute("data-count-target") || "0", 10);
                const prefix = el.getAttribute("data-count-prefix") || "";
                const suffix = el.getAttribute("data-count-suffix") || "";
                const duration = 900;
                const start = performance.now();

                function step(now) {
                    const p = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - p, 3);
                    el.textContent = `${prefix}${Math.round(eased * target)}${suffix}`;
                    if (p < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
            });
        }, { threshold: 0.5 });

        counters.forEach(el => counterObserver.observe(el));

        const progressEl = document.getElementById("scroll-progress");
        const navLinks = document.querySelectorAll(".nav-link[data-nav-section]");
        const sectionIds = ["spotlight", "projects", "experience", "skills", "testimonials", "contact"];

        function onScroll() {
            const scrollTop = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (progressEl && maxScroll > 0) {
                const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
                progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
            }

            let activeId = "";
            const threshold = window.innerHeight * 0.34;
            for (const id of sectionIds) {
                const sec = document.getElementById(id);
                if (!sec || sec.classList.contains("hidden")) continue;
                if (sec.getBoundingClientRect().top <= threshold) {
                    activeId = id;
                }
            }

            navLinks.forEach(link => {
                link.classList.toggle("is-active", link.getAttribute("data-nav-section") === activeId);
            });
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    // -------------------------------------------------------------------------
    // 5. COPY EMAIL, MOBILE MENU & ZERO-REDIRECT AJAX CONTACT FORM
    // -------------------------------------------------------------------------
    function showToast(message, isError = false) {
        const toast = document.createElement("div");
        toast.setAttribute("role", "status");
        toast.className = `fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg border text-xs font-medium shadow-xl ${
            isError
                ? "bg-graphite-900 border-amber-500/40 text-amber-200"
                : "bg-graphite-900 border-white/15 text-[#f2f2ee]"
        }`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3800);
    }

    function initCopyButtons() {
        document.querySelectorAll("button[data-copy]").forEach(btn => {
            btn.addEventListener("click", () => {
                const value = btn.getAttribute("data-copy");
                if (!value || !navigator.clipboard) return;
                navigator.clipboard.writeText(value).then(() => {
                    const prev = btn.textContent;
                    btn.textContent = "Copied";
                    showToast("Email address copied to clipboard.");
                    setTimeout(() => { btn.textContent = prev; }, 2000);
                });
            });
        });
    }

    function initMobileMenu() {
        const btn = document.getElementById("mobile-menu-btn");
        const menu = document.getElementById("mobile-menu");
        const openIcon = document.getElementById("menu-icon-open");
        const closeIcon = document.getElementById("menu-icon-close");
        if (!btn || !menu) return;

        const close = () => {
            menu.classList.add("hidden");
            btn.setAttribute("aria-expanded", "false");
            if (openIcon) openIcon.classList.remove("hidden");
            if (closeIcon) closeIcon.classList.add("hidden");
        };

        btn.addEventListener("click", () => {
            const hidden = menu.classList.contains("hidden");
            if (hidden) {
                menu.classList.remove("hidden");
                btn.setAttribute("aria-expanded", "true");
                if (openIcon) openIcon.classList.add("hidden");
                if (closeIcon) closeIcon.classList.remove("hidden");
            } else {
                close();
            }
        });

        menu.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
    }

    function openMailtoFallback(data) {
        const subject = encodeURIComponent(`Portfolio Inquiry: ${data.subject}`);
        const body = encodeURIComponent(
            `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\nMessage:\n${data.message}`
        );
        window.location.href = `mailto:ramueltolentino@gmail.com?subject=${subject}&body=${body}`;
    }

    function initContactForm() {
        const form = document.getElementById("contact-form");
        if (!form) return;

        let statusEl = document.getElementById("contact-form-status");
        if (!statusEl) {
            statusEl = document.createElement("div");
            statusEl.id = "contact-form-status";
            statusEl.setAttribute("role", "status");
            statusEl.className = "hidden rounded-lg border px-4 py-3 text-xs";
            form.appendChild(statusEl);
        }

        const setStatus = (text, warn = false) => {
            statusEl.textContent = text;
            statusEl.className = `rounded-lg border px-4 py-3 text-xs ${
                warn
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                    : "bg-teal-500/10 border-teal-500/30 text-teal-200"
            }`;
        };

        form.addEventListener("submit", async e => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(form));
            if (data._honey) return;

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.classList.add("opacity-70");
            submitBtn.innerHTML = `<span>Sending…</span>`;
            statusEl.classList.add("hidden");

            try {
                const res = await fetch("https://formsubmit.co/ajax/ramueltolentino@gmail.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        name: data.name,
                        email: data.email,
                        subject: data.subject,
                        message: data.message,
                        _replyto: data.email,
                        _subject: `Portfolio Inquiry: ${data.subject}`,
                        _template: "table",
                        _captcha: "false",
                        _honey: data._honey || ""
                    })
                });

                const json = await res.json().catch(() => ({}));
                if (!res.ok || String(json.success) === "false") {
                    throw new Error(json.message || "Submission error");
                }

                form.reset();
                setStatus("Message sent. Thanks for reaching out — I'll get back to you shortly.");
                showToast("Message sent.");
            } catch (err) {
                const msg = (err && err.message) ? err.message : "";
                if (/activate|activation|confirm/i.test(msg)) {
                    setStatus(`One-time setup notice: ${msg} (Check ramueltolentino@gmail.com to click FormSubmit's Activate link.)`, true);
                    showToast("Check Gmail to activate FormSubmit for this URL.", true);
                } else {
                    openMailtoFallback(data);
                    setStatus("Couldn't reach the form endpoint — opened your email client with the message pre-filled.", true);
                    form.reset();
                }
            } finally {
                submitBtn.innerHTML = originalHtml;
                submitBtn.disabled = false;
                submitBtn.classList.remove("opacity-70");
            }
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initProjectFilters();
        initCustomCursor();
        initSurfaceAndMagnetic();
        initScrollAndReveals();
        initCopyButtons();
        initMobileMenu();
        initContactForm();
    });
})();
