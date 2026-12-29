// Studio Motion & Progressive Enhancement Layer
// 100% of semantic HTML content is pre-rendered in index.html for SEO & instant first paint.

(function () {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    // -------------------------------------------------------------------------
    // 1. EDITORIAL SPLIT-WORD BASELINE REVEALS (Preserves Accessible Text)
    // -------------------------------------------------------------------------
    function initSplitWordReveals() {
        const headings = document.querySelectorAll("[data-split-words]");
        if (!headings.length || prefersReducedMotion) {
            headings.forEach(h => h.classList.add("is-revealed"));
            return;
        }

        headings.forEach(heading => {
            // Preserve clean screen-reader label before wrapping visual word tokens
            const plainText = heading.textContent.replace(/\s+/g, " ").trim();
            heading.setAttribute("aria-label", plainText);

            let wordIndex = 0;

            function wrapTextNodes(node) {
                if (node.nodeType === Node.TEXT_NODE) {
                    const text = node.textContent;
                    if (!text || !text.trim()) return;
                    const frag = document.createDocumentFragment();
                    const parts = text.split(/(\s+)/);
                    parts.forEach(part => {
                        if (!part) return;
                        if (/^\s+$/.test(part)) {
                            frag.appendChild(document.createTextNode(" "));
                        } else {
                            const mask = document.createElement("span");
                            mask.className = "word-mask";
                            mask.setAttribute("aria-hidden", "true");

                            const inner = document.createElement("span");
                            inner.className = "word-inner";
                            inner.style.setProperty("--word-delay", `${wordIndex * 34}ms`);
                            inner.textContent = part;

                            mask.appendChild(inner);
                            frag.appendChild(mask);
                            wordIndex++;
                        }
                    });
                    node.parentNode.replaceChild(frag, node);
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    Array.from(node.childNodes).forEach(wrapTextNodes);
                }
            }

            wrapTextNodes(heading);
        });

        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        headings.forEach(h => {
            if (h.getBoundingClientRect().top < window.innerHeight * 0.95) {
                h.classList.add("is-revealed");
            } else {
                obs.observe(h);
            }
        });
    }

    // -------------------------------------------------------------------------
    // 2. PROJECT FILTER TABS (In-Place Progressive Enhancement)
    // -------------------------------------------------------------------------
    const ALL_SPAN_CLASSES = ["lg:col-span-12", "lg:col-span-7", "lg:col-span-6", "lg:col-span-5", "lg:col-span-4"];

    function getColSpan(index, total) {
        if (total === 7) {
            return ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"][index] || "lg:col-span-4";
        }
        if (total === 5) {
            return ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"][index] || "lg:col-span-4";
        }
        if (total === 4 || total === 2) return "lg:col-span-6";
        if (total === 3) return "lg:col-span-4";
        return "lg:col-span-12";
    }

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
                    tab.className = "filter-tab magnetic-btn px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 bg-[#f2f2ee] text-graphite-950 border-[#f2f2ee]";
                    if (countSpan) countSpan.className = "font-mono text-[11px] text-zinc-700";
                } else {
                    tab.className = "filter-tab magnetic-btn px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-xs font-medium text-zinc-300 flex items-center gap-1.5";
                    if (countSpan) countSpan.className = "font-mono text-[11px] text-zinc-500";
                }
            });

            const showSpotlight = filterId === "all" || filterId === "webapp";
            if (spotlightEl) spotlightEl.classList.toggle("hidden", !showSpotlight);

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

                card.classList.remove("card-enter");
                void card.offsetWidth;
                card.style.animationDelay = `${idx * 50}ms`;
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
    // 3. VELOCITY-STRETCH PRECISION CURSOR + CLICK RIPPLE
    // -------------------------------------------------------------------------
    function initCustomCursor() {
        if (!isFinePointer || prefersReducedMotion) return;

        const dot = document.getElementById("cursor-dot");
        const ringWrap = document.getElementById("cursor-ring-wrap");
        const ring = document.getElementById("cursor-ring");
        const pill = document.getElementById("cursor-pill");
        if (!dot || !ringWrap || !ring || !pill) return;

        const root = document.documentElement;
        root.classList.add("has-custom-cursor");

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;
        let pillX = mouseX;
        let pillY = mouseY;
        let isVisible = false;
        let cursorRaf = null;

        function tick() {
            const dx = mouseX - ringX;
            const dy = mouseY - ringY;
            const pdx = mouseX + 18 - pillX;
            const pdy = mouseY + 16 - pillY;

            ringX += dx * 0.22;
            ringY += dy * 0.22;
            pillX += pdx * 0.24;
            pillY += pdy * 0.24;

            const speed = Math.min(Math.hypot(dx, dy), 90);
            const stretch = 1 + (speed / 90) * 0.28;
            const squeeze = 1 / Math.sqrt(stretch);
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);

            const isHovering = ring.classList.contains("is-interactive");
            const deform = (isHovering || speed < 0.4)
                ? ""
                : ` rotate(${angle.toFixed(1)}deg) scale(${stretch.toFixed(3)}, ${squeeze.toFixed(3)})`;

            ringWrap.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)${deform}`;
            pill.style.transform = `translate3d(${pillX.toFixed(2)}px, ${pillY.toFixed(2)}px, 0)`;

            if (Math.hypot(dx, dy) > 0.08 || Math.hypot(pdx, pdy) > 0.08) {
                cursorRaf = requestAnimationFrame(tick);
            } else {
                cursorRaf = null;
            }
        }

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
            if (!cursorRaf) cursorRaf = requestAnimationFrame(tick);
        }, { passive: true });

        window.addEventListener("keydown", e => {
            if (e.key === "Tab") root.classList.remove("cursor-visible");
        });

        document.addEventListener("mouseleave", () => {
            isVisible = false;
            root.classList.remove("cursor-visible");
        });

        document.addEventListener("mouseenter", () => {
            isVisible = true;
            root.classList.add("cursor-visible");
        });

        window.addEventListener("mousedown", e => {
            ring.classList.add("is-pressed");
            // Spawn subtle architectural click ripple
            const ripple = document.createElement("div");
            ripple.className = "click-ripple";
            ripple.style.left = `${e.clientX}px`;
            ripple.style.top = `${e.clientY}px`;
            document.body.appendChild(ripple);
            setTimeout(() => ripple.remove(), 580);
        });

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
    }

    // -------------------------------------------------------------------------
    // 4. GLOBAL PROXIMITY 1PX BORDER ILLUMINATION, SPRING 3D TILT & MAGNETIC
    // -------------------------------------------------------------------------
    function initProximityCardsAndTilt() {
        if (!isFinePointer) return;

        const surfaceCards = Array.from(document.querySelectorAll(".surface-card"));

        // Global pointer tracking illuminates nearby 1px card borders smoothly
        window.addEventListener("mousemove", e => {
            const cx = e.clientX;
            const cy = e.clientY;

            for (let i = 0; i < surfaceCards.length; i++) {
                const card = surfaceCards[i];
                if (card.classList.contains("hidden")) continue;
                const rect = card.getBoundingClientRect();

                // Skip offscreen cards for 60fps efficiency
                if (rect.bottom < -120 || rect.top > window.innerHeight + 120) continue;

                const localX = cx - rect.left;
                const localY = cy - rect.top;

                // Distance to card box
                const distX = cx < rect.left ? rect.left - cx : (cx > rect.right ? cx - rect.right : 0);
                const distY = cy < rect.top ? rect.top - cy : (cy > rect.bottom ? cy - rect.bottom : 0);
                const dist = Math.hypot(distX, distY);

                if (dist < 180) {
                    card.style.setProperty("--mouse-x", `${localX.toFixed(1)}px`);
                    card.style.setProperty("--mouse-y", `${localY.toFixed(1)}px`);
                    card.style.setProperty("--border-opacity", (1 - dist / 180).toFixed(2));
                    card.style.setProperty("--glow-opacity", dist === 0 ? "1" : "0");
                } else {
                    card.style.setProperty("--border-opacity", "0");
                    card.style.setProperty("--glow-opacity", "0");
                }
            }
        }, { passive: true });

        if (prefersReducedMotion) return;

        // Smooth spring-interpolated 3D micro-tilt on .tilt-card
        document.querySelectorAll(".tilt-card").forEach(card => {
            let targetRX = 0, targetRY = 0, targetLift = 0;
            let currRX = 0, currRY = 0, currLift = 0;
            let rafId = null;

            function updateTilt() {
                currRX += (targetRX - currRX) * 0.14;
                currRY += (targetRY - currRY) * 0.14;
                currLift += (targetLift - currLift) * 0.14;

                if (Math.abs(currRX) < 0.01 && Math.abs(currRY) < 0.01 && Math.abs(currLift) < 0.05 && targetLift === 0) {
                    card.style.transform = "";
                    rafId = null;
                    return;
                }

                card.style.transform = `perspective(1100px) rotateX(${currRX.toFixed(2)}deg) rotateY(${currRY.toFixed(2)}deg) translate3d(0, ${currLift.toFixed(2)}px, 0)`;
                rafId = requestAnimationFrame(updateTilt);
            }

            card.addEventListener("mousemove", e => {
                const rect = card.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                targetRY = nx * 3.4;
                targetRX = -ny * 3.4;
                targetLift = -3;
                if (!rafId) rafId = requestAnimationFrame(updateTilt);
            }, { passive: true });

            card.addEventListener("mouseleave", () => {
                targetRX = 0;
                targetRY = 0;
                targetLift = 0;
                if (!rafId) rafId = requestAnimationFrame(updateTilt);
            });
        });

        // Magnetic micro-pull on buttons
        document.querySelectorAll(".magnetic-btn").forEach(btn => {
            btn.addEventListener("mousemove", e => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
                btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            }, { passive: true });

            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "";
            });
        });
    }

    // -------------------------------------------------------------------------
    // 5. SLIDING NAVBAR HOVER PILL
    // -------------------------------------------------------------------------
    function initSlidingNavPill() {
        const navGroup = document.getElementById("desktop-nav-group");
        const slider = document.getElementById("nav-slider");
        if (!navGroup || !slider) return;

        const links = navGroup.querySelectorAll(".nav-link");
        links.forEach(link => {
            link.addEventListener("mouseenter", () => {
                const groupRect = navGroup.getBoundingClientRect();
                const rect = link.getBoundingClientRect();
                slider.style.width = `${rect.width}px`;
                slider.style.transform = `translate3d(${(rect.left - groupRect.left).toFixed(1)}px, -50%, 0)`;
                slider.style.opacity = "1";
            });
        });

        navGroup.addEventListener("mouseleave", () => {
            slider.style.opacity = "0";
        });
    }

    // -------------------------------------------------------------------------
    // 6. VELOCITY-RESPONSIVE INFINITE STACK TICKER
    // -------------------------------------------------------------------------
    function initVelocityTicker() {
        const ticker = document.getElementById("stack-ticker");
        if (!ticker || prefersReducedMotion) return;

        const track = ticker.querySelector(".ticker-track");
        const firstSeg = ticker.querySelector(".ticker-segment");
        if (!track || !firstSeg) return;

        let offset = 0;
        let baseSpeed = 0.42;
        let scrollBoost = 0;
        let isHovered = false;
        let isInView = true;
        let tickerRaf = null;
        let lastScrollY = window.scrollY;

        ticker.addEventListener("mouseenter", () => { isHovered = true; });
        ticker.addEventListener("mouseleave", () => { isHovered = false; });

        window.addEventListener("scroll", () => {
            const delta = Math.abs(window.scrollY - lastScrollY);
            lastScrollY = window.scrollY;
            scrollBoost = Math.min(delta * 0.09, 3.2);
        }, { passive: true });

        function loop() {
            if (!isInView) {
                tickerRaf = null;
                return;
            }
            const segWidth = firstSeg.offsetWidth;
            scrollBoost *= 0.92;
            const currentSpeed = (isHovered ? 0.12 : baseSpeed) + scrollBoost;

            offset -= currentSpeed;
            if (segWidth > 0 && Math.abs(offset) >= segWidth) {
                offset += segWidth;
            }
            track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
            tickerRaf = requestAnimationFrame(loop);
        }

        const tickerObs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                isInView = entry.isIntersecting;
                if (isInView && !tickerRaf) {
                    tickerRaf = requestAnimationFrame(loop);
                }
            });
        }, { threshold: 0 });
        tickerObs.observe(ticker);
        tickerRaf = requestAnimationFrame(loop);
    }

    // -------------------------------------------------------------------------
    // 7. SCROLL REVEALS, SELF-DRAWING RULES, IMAGE PARALLAX & COUNTERS
    // -------------------------------------------------------------------------
    function initScrollChoreography() {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

        document.querySelectorAll(".reveal").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
                el.classList.add("is-visible");
            } else {
                revealObserver.observe(el);
            }
        });

        // Self-drawing hairline section dividers
        const ruleObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-drawn");
                    ruleObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        document.querySelectorAll(".draw-rule").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
                el.classList.add("is-drawn");
            } else {
                ruleObserver.observe(el);
            }
        });

        // Metric counters
        const counterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                counterObserver.unobserve(el);

                const target = parseInt(el.getAttribute("data-count-target") || "0", 10);
                const prefix = el.getAttribute("data-count-prefix") || "";
                const suffix = el.getAttribute("data-count-suffix") || "";
                const duration = 950;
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

        document.querySelectorAll("[data-count-target]").forEach(el => counterObserver.observe(el));

        // Scroll progress, active nav dot & subtle image frame parallax
        const progressEl = document.getElementById("scroll-progress");
        const navLinks = document.querySelectorAll(".nav-link[data-nav-section]");
        const parallaxImgs = Array.from(document.querySelectorAll(".parallax-img"));
        const sectionIds = ["spotlight", "projects", "experience", "skills", "testimonials", "contact"];

        function onScroll() {
            const scrollTop = window.scrollY;
            const vh = window.innerHeight;
            const maxScroll = document.documentElement.scrollHeight - vh;

            if (progressEl && maxScroll > 0) {
                const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
                progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
            }

            if (!prefersReducedMotion) {
                for (let i = 0; i < parallaxImgs.length; i++) {
                    const img = parallaxImgs[i];
                    const rect = img.getBoundingClientRect();
                    if (rect.bottom < 0 || rect.top > vh) continue;
                    const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
                    const shift = (centerOffset * -4.5).toFixed(1);
                    img.style.setProperty("--parallax-y", `${shift}px`);
                }
            }

            let activeId = "";
            const threshold = vh * 0.34;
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
    // 8. COPY EMAIL, MOBILE MENU & ZERO-REDIRECT AJAX CONTACT FORM
    // -------------------------------------------------------------------------
    function showToast(message, isError = false) {
        const toast = document.createElement("div");
        toast.setAttribute("role", "status");
        toast.className = `fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg border text-xs font-medium shadow-xl card-enter ${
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
            statusEl.className = `rounded-lg border px-4 py-3 text-xs card-enter ${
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
        initSplitWordReveals();
        initProjectFilters();
        initCustomCursor();
        initProximityCardsAndTilt();
        initSlidingNavPill();
        initScrollChoreography();
        initCopyButtons();
        initMobileMenu();
        initContactForm();
    });
})();
