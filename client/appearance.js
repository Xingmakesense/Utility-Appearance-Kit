        // Reference: skin-master cssText and applySkin token/background rules.
        const UAK_GLASS_CSS = `
html.uak-liquid, html.uak-liquid body { background: transparent !important; }
html.uak-liquid body #root, html.uak-liquid body #app { background: transparent !important; }
#uak-skin-root { position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; background: #0d1117; }
#uak-skin-media { position: absolute; inset: 0; width: 100%; height: 100%; background-position: center; }
#uak-skin-blur { position: absolute; inset: 0; pointer-events: none; }
.uak-liquid-wash { position: fixed; inset: 0; z-index: 0; pointer-events: none; background: radial-gradient(circle at 15% 20%, rgb(96 165 250 / .15), transparent 40%), radial-gradient(circle at 85% 80%, rgb(168 85 247 / .12), transparent 45%); mix-blend-mode: overlay; }
/* No pseudo element and no injected layer here: a backdrop-filter (or a new
   stacking layer) on the sidebar is what moved the host's fixed collapse
   toggle, and the overlay also hid sidebar content. A flat tint only: the
   native left sidebar keeps the frosted look. */
html.uak-liquid [data-slot="sidebar"], html.uak-liquid [class*='_sidebarCol'] {
  background-color: rgb(20 25 35 / var(--uak-bg-alpha, .6)) !important;
  border-color: rgb(255 255 255 / .05) !important;
}
/* The right workbench column (better-sidebar's dock) is the one surface that
   gets an opaque paper: the file tree, tabs and diffs used to sit on top of
   the wallpaper through the tinted glass and lost contrast. The native left
   sidebar above is deliberately left untouched.

   There is no coloured base: the whole column is a clear frosted sheet, with
   light ink so it stays readable over the blurred wallpaper in either theme.

   Only tokens go on the panel box itself: it is an absolutely positioned
   layout container that keeps the width of its dock even while the dock is
   slid away (the closed state is a transform plus visibility:hidden, which
   still occupies layout), so painting it left a stale coloured slab that grew
   with the drag but never came back. The paper is painted on the dock
   surfaces instead, which move and resize with the visible column. */
html.uak-liquid [data-sidebar-right-panel] {
  /* The body of the workbench is one colourless frosted sheet: light ink over
     the blurred backdrop, and no per-card fills (a card is part of the sheet,
     not a plate of its own). */
  --dsw-alias-label-primary: #f4f1ea;
  --dsw-alias-label-secondary: rgb(244 241 234 / .82);
  --dsw-alias-label-tertiary: rgb(244 241 234 / .64);
  --dsw-alias-label-caption: rgb(244 241 234 / .64);
  --dsw-alias-bg-base: transparent;
  --dsw-alias-bg-layer-1: transparent;
  --dsw-alias-bg-layer-2: transparent;
  --dsw-alias-bg-layer-3: transparent;
  --dsw-alias-fill-secondary: rgb(255 255 255 / .10);
  --dsw-alias-interactive-bg-hover: rgb(255 255 255 / .14);
  --dsw-alias-border-l1: rgb(255 255 255 / .10);
  --dsw-alias-border-l2: rgb(255 255 255 / .16);
  --dsw-alias-border-l3: rgb(255 255 255 / .22);
}
/* One sheet: the whole dock blurs what is behind it and stays uncoloured, so
   the column stretches with the drag instead of showing fixed-size plates. */
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-host="dock"],
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-empty] {
  background-color: rgb(18 20 24 / .22) !important;
  backdrop-filter: blur(calc(var(--uak-glass-blur, 18px) * 1.2)) saturate(.9) !important;
  -webkit-backdrop-filter: blur(calc(var(--uak-glass-blur, 18px) * 1.2)) saturate(.9) !important;
}
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-pane] {
  background-color: transparent !important;
}
/* No coloured base anywhere: the whole column, title bar included, is the one
   frosted sheet. The bar only keeps a hairline divider and its wrap behaviour. */
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-strip] {
  background-color: transparent !important;
  border-bottom: 1px solid rgb(255 255 255 / .12);
}
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-strip] [data-dockkit-tab] {
  border-radius: 8px;
}
/* No width rules at all: the column keeps the shell's own inline width and the
   shell's own drag. Persistence is handled in JS (uakMountRightPanelWidthMemory)
   because DSH stores the layout but never the column width. The tab strip may
   still wrap onto a second row instead of clipping. */
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-strip] {
  flex-wrap: wrap;
  row-gap: 4px;
}
/* L2 composer card: the real container is the composer seat's card. */
html.uak-liquid [data-composer-card], html.uak-liquid [data-uak-glass-card],
html.uak-liquid [class*='_composerSeat'] [class*='_card'] {
  background-color: rgb(30 41 59 / var(--uak-input-alpha, .7)) !important;
  backdrop-filter: blur(var(--uak-glass-blur,18px)) saturate(1.15) !important;
  -webkit-backdrop-filter: blur(var(--uak-glass-blur,18px)) saturate(1.15) !important;
  border: 1px solid rgb(255 255 255 / .08) !important;
  box-shadow: 0 8px 32px rgb(0 0 0 / .15) !important;
}
html.uak-liquid [role="dialog"], html.uak-liquid [role="menu"],
html.uak-liquid [data-shell-overlay="true"] [data-slot] > *,
html.uak-liquid [class*='_portal_'], html.uak-liquid [class*='_list_'], html.uak-liquid [class*='_menu'] {
  --dsw-alias-bg-base: rgba(18,18,20,var(--uak-pop-alpha,1)) !important;
  --dsw-alias-bg-layer-1: rgba(24,24,27,var(--uak-pop-alpha,1)) !important;
  --dsw-alias-bg-layer-2: rgba(30,30,34,var(--uak-pop-alpha,1)) !important;
  --dsw-alias-bg-layer-3: rgba(36,36,40,var(--uak-pop-alpha,1)) !important;
  --dsw-specific-sidebar-fill: rgba(22,22,24,var(--uak-pop-alpha,1)) !important;
  --dsw-alias-bg-module-platform: rgba(40,40,44,var(--uak-pop-alpha,1)) !important;
  background-color: rgba(36,36,40,var(--uak-pop-alpha,1)) !important;
  backdrop-filter: blur(var(--uak-pop-blur,0px)) !important;
  -webkit-backdrop-filter: blur(var(--uak-pop-blur,0px)) !important;
}
/* Floating surfaces (hover cards, tooltips, popovers, dropdowns) are frosted:
   translucent tint over a blur, so the wallpaper shows through while the
   surface still separates from the page behind it. */
html.uak-liquid [role="tooltip"],
html.uak-liquid [class*='_popover'], html.uak-liquid [class*='popover_'],
html.uak-liquid [class*='_tooltip'], html.uak-liquid [class*='tooltip_'],
html.uak-liquid [class*='_hoverCard'], html.uak-liquid [class*='hoverCard_'],
html.uak-liquid [class*='_dropdown'], html.uak-liquid [class*='dropdown_'],
html.uak-liquid [class*='_flyout'],
html.uak-liquid [class*='_previewPanel'], html.uak-liquid [class*='_previewPopover'],
html.uak-liquid [class*='previewContent'], html.uak-liquid [class*='hoverContent'],
html.uak-liquid [data-radix-popper-content-wrapper],
html.uak-liquid [data-floating-ui-portal] {
  background-color: rgba(24 26 30 / var(--uak-pop-alpha, .55)) !important;
  backdrop-filter: blur(calc(var(--uak-pop-blur, 10px) * 1.5)) saturate(1.2) !important;
  -webkit-backdrop-filter: blur(calc(var(--uak-pop-blur, 10px) * 1.5)) saturate(1.2) !important;
  color: var(--dsw-alias-label-primary) !important;
  border: 1px solid rgb(255 255 255 / .14) !important;
  box-shadow: 0 18px 44px rgb(0 0 0 / .32) !important;
  border-radius: 10px;
}
html.uak-liquid [role="dialog"]::before, html.uak-liquid [role="menu"]::before,
html.uak-liquid [data-shell-overlay="true"] [data-slot] > *::before,
html.uak-liquid [class*='_portal_']::before, html.uak-liquid [class*='_list_']::before, html.uak-liquid [class*='_menu']::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit;
  background-image: none;
}
.uak-no-blur [data-slot="sidebar"], .uak-no-blur [class*='_sidebarCol'], .uak-no-blur [data-composer-card], .uak-no-blur [data-uak-glass-card], .uak-no-blur [class*='_composerSeat'] [class*='_card'], .uak-no-blur [role="dialog"], .uak-no-blur [role="menu"] { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }

`;
        let uakLastAppearance = null;
        let uakSkinNodes = null;
        let uakSkinStyleTag = null;
        const uakCssUrlEscape = (value) => String(value).replace(/["\\]/g, "\\$&");
        const uakScaleRatio = (value) => String(Math.max(100 + Math.min(Math.max(Number(value ?? 0), -100), 100), 10) / 100);
        // Reference: ensureSkinNodes / removeSkinNodes, UAK-owned ids.
        function uakEnsureSkinNodes() {
            if (uakSkinNodes && !document.body.contains(uakSkinNodes.root)) uakSkinNodes = null;
            if (uakSkinNodes) return uakSkinNodes;
            const root = document.createElement("div");
            root.id = "uak-skin-root";
            root.style.cssText = "position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:#0d1117";
            const media = document.createElement("div");
            media.id = "uak-skin-media";
            media.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
            const blur = document.createElement("div");
            blur.id = "uak-skin-blur";
            blur.style.cssText = "position:absolute;inset:0;width:100%;height:100%;backdrop-filter:none";
            root.appendChild(media); root.appendChild(blur);
            document.body.appendChild(root);
            uakSkinNodes = { root, media, blur };
            return uakSkinNodes;
        }
        function uakRemoveSkinNodes() {
            if (!uakSkinNodes) return;
            try { uakSkinNodes.root.remove(); } catch { /* already detached */ }
            uakSkinNodes = null;
        }
        // Reference: ensureSkinStyle and applySkin's dynamic rules.
        function uakEnsureSkinStyle() {
            if (uakSkinStyleTag && uakSkinStyleTag.isConnected) return uakSkinStyleTag;
            uakSkinStyleTag = document.createElement("style");
            uakSkinStyleTag.id = "uak-skin-css";
            document.head.appendChild(uakSkinStyleTag);
            return uakSkinStyleTag;
        }
        function uakClearAppearance(root) {
            root.classList.remove("uak-liquid", "uak-no-blur");
            for (const name of ["--uak-bg-alpha", "--uak-input-alpha", "--uak-glass-blur", "--uak-pop-alpha", "--uak-pop-blur"]) root.style.removeProperty(name);
            if (uakSkinStyleTag) uakSkinStyleTag.textContent = "";
            uakRemoveSkinNodes();
            document.querySelector(".uak-liquid-wash")?.remove();
        }
        function uakApplyAppearance(settings) {
            if (typeof document === "undefined" || !document.body) return;
            const cfg = uakSanitizeSettings(settings);
            const signature = JSON.stringify(cfg);
            // Reference: applySkin re-checks the live DOM on every call, so a
            // host-side wipe of the layer is rebuilt even when the config did
            // not change. Only a fully intact layer may take the shortcut.
            const layerAlive = uakSkinNodes !== null && document.body.contains(uakSkinNodes.root);
            const styleAlive = uakSkinStyleTag !== null && uakSkinStyleTag.isConnected;
            if (signature === uakLastAppearance && layerAlive && styleAlive) return;
            uakLastAppearance = signature;
            const root = document.documentElement;
            // Fixed once for every configuration: the monthly card's height is
            // no longer user-configurable.
            root.style.setProperty("--uak-stats-height", `${UAK_STATS_HEIGHT}px`);
            // Display switches. "液态玻璃" off restores DSH's own palette and
            // drops the wallpaper with it; "背景图片" off keeps the glass but
            // paints it over an opaque base, exactly like the no-image state.
            if (cfg.liquidGlass === false) {
                uakClearAppearance(root);
                root.classList.remove("uak-no-blur");
                return;
            }
            if (cfg.backgroundImage === false || !cfg.imageUrl) {
                uakClearAppearance(root);
                root.classList.add("uak-liquid", "uak-no-blur");
                root.style.setProperty("--uak-bg-alpha", "1");
                return;
            }
            root.classList.add("uak-liquid");
            root.classList.toggle("uak-no-blur", cfg.glassBlur === 0 || cfg.opacity >= 98);
            root.style.setProperty("--uak-bg-alpha", String(cfg.opacity / 100));
            root.style.setProperty("--uak-input-alpha", String(cfg.glassOpacity / 100));
            root.style.setProperty("--uak-glass-blur", `${cfg.glassBlur}px`);
            const nodes = uakEnsureSkinNodes();
            const a = Math.min(Math.max(Number(cfg.opacity ?? 100), 0), 100) / 100;
            const tint = (r, g, b) => `rgba(${r},${g},${b},${a})`;
            const palette = { base: [18, 18, 20], layer1: [24, 24, 27], layer2: [30, 30, 34], layer3: [36, 36, 40], sidebar: [22, 22, 24], platform: [40, 40, 44] };
            nodes.root.style.background = "#0d1117";
            nodes.media.style.backgroundImage = `url("${uakCssUrlEscape(cfg.imageUrl)}")`;
            nodes.media.style.backgroundSize = cfg.imageMode === "repeat" ? "auto" : (cfg.imageMode === "contain" ? "contain" : "cover");
            nodes.media.style.backgroundPosition = "center";
            nodes.media.style.backgroundRepeat = cfg.imageMode === "repeat" ? "repeat" : "no-repeat";
            nodes.media.style.filter = `brightness(${cfg.brightness}%)`;
            nodes.media.style.transform = "scale(1)";
            nodes.blur.style.backdropFilter = "none";
            // Reference: applySkin dynamic token rules. A dedicated style tag
            // owns these declarations so a host theme cannot keep an opaque
            // body over the wallpaper.
            const rules = [
                "html.uak-liquid,html.uak-liquid body{background:transparent}",
                "html.uak-liquid body #root,html.uak-liquid body #app{background:transparent}",
                "html.uak-liquid{",
                `--dsw-alias-bg-base:${tint(...palette.base)};`,
                `--dsw-alias-bg-layer-1:${tint(...palette.layer1)};`,
                `--dsw-alias-bg-layer-2:${tint(...palette.layer2)};`,
                `--dsw-alias-bg-layer-3:${tint(...palette.layer3)};`,
                `--dsw-specific-sidebar-fill:${tint(...palette.sidebar)};`,
                `--dsw-alias-bg-module-platform:${tint(...palette.platform)};`,
                "}",
                "html.uak-liquid body{",
                `--dsw-alias-bg-base:${tint(...palette.base)};`,
                `--dsw-alias-bg-layer-1:${tint(...palette.layer1)};`,
                `--dsw-alias-bg-layer-2:${tint(...palette.layer2)};`,
                `--dsw-alias-bg-layer-3:${tint(...palette.layer3)};`,
                `--dsw-specific-sidebar-fill:${tint(...palette.sidebar)};`,
                `--dsw-alias-bg-module-platform:${tint(...palette.platform)};`,
                "}"
            ];
            uakEnsureSkinStyle().textContent = rules.join("\n");
            root.style.setProperty("--uak-pop-alpha", String(cfg.popBg.alpha / 100));
            root.style.setProperty("--uak-pop-blur", `${cfg.popBg.blur}px`);
            if (!document.querySelector(".uak-liquid-wash")) {
                const wash = document.createElement("div"); wash.className = "uak-liquid-wash"; wash.setAttribute("aria-hidden", "true"); document.body.append(wash);
            }
        }
        function uakMarkGlassSurfaces(root = document) {
            if (typeof document === "undefined") return;
            const candidates = [];
            if (root.nodeType === 1 && root.matches('[data-lexical-editor="true"],textarea')) candidates.push(root);
            if (typeof root.querySelectorAll === "function") candidates.push(...root.querySelectorAll('[data-lexical-editor="true"],textarea'));
            for (const editor of candidates) {
                let node = editor.parentElement;
                while (node && node !== document.body) {
                    if (/card|composer|editor/i.test(String(node.className))) {
                        if (node.dataset.uakGlassCard !== "true") node.dataset.uakGlassCard = "true";
                        break;
                    }
                    node = node.parentElement;
                }
            }
        }
        // Leftover-workbench rule requested by the user: opening the panel by
        // hand arms a counter (1). While it is armed nothing is judged. Only a
        // tab deletion runs one judgement: if the home/guide pane is all that is
        // left, the counter drops back to 0 and the panel folds itself away.
        // A shell-invoked panel is therefore never closed; only work the user
        // opened and then emptied is.
        function uakMountRightPanelAutoCollapse() {
            if (typeof document === "undefined" || typeof MutationObserver !== "function") return () => {};
            if (typeof document.addEventListener !== "function" || typeof document.querySelector !== "function") return () => {};
            const HOME_LABELS = /^(首页|主页|指南|使用指南|新手引导|Home|Guide|Welcome)$/i;
            let disposed = false;
            let armed = 0;
            let pending = null;
            const markUser = (event) => {
                const target = event.target;
                if (!(target instanceof Element)) return;
                if (target.closest("[data-sidebar-right-toggle], [data-dockkit-strip]") !== null) armed = 1;
            };
            // Home-only means the WHOLE panel holds a single tab and that tab is
            // the home screen. Counting tabs inside the first pane was wrong:
            // switching a tab to the home view unmounted that pane's tabs and
            // looked like "only home" while the strip still carried the others.
            const homeOnly = (panel) => {
                const panes = panel.querySelectorAll("[data-dockkit-pane]");
                if (panes.length !== 1) return false;
                const tabs = panel.querySelectorAll("[data-dockkit-tab]");
                if (tabs.length !== 1) return false;
                if (HOME_LABELS.test((tabs[0].textContent || "").trim())) return true;
                return panel.querySelector("[data-dsh-guide-grid]") !== null;
            };
            const judgeAfterClose = () => {
                pending = null;
                if (disposed || armed !== 1) return;
                const panel = document.querySelector("[data-sidebar-right-panel]");
                if (!(panel instanceof HTMLElement) || !panel.hasAttribute("data-sidebar-right-open")) return;
                if (!homeOnly(panel)) return;
                armed = 0;
                const toggle = document.querySelector("[data-sidebar-right-toggle]");
                if (toggle instanceof HTMLElement) toggle.click();
            };
            const removedTab = (records) => records.some((record) => {
                for (const node of record.removedNodes) {
                    if (!(node instanceof Element)) continue;
                    if (node.matches("[data-dockkit-tab]") || node.querySelector("[data-dockkit-tab]") !== null) return true;
                }
                return false;
            });
            document.addEventListener("pointerdown", markUser, true);
            const observer = new MutationObserver((records) => {
                if (pending !== null || !removedTab(records)) return;
                pending = setTimeout(judgeAfterClose, 160);
            });
            observer.observe(document.documentElement, { childList: true, subtree: true });
            return () => {
                disposed = true;
                if (pending !== null) clearTimeout(pending);
                document.removeEventListener("pointerdown", markUser, true);
                observer.disconnect();
            };
        }
        // DSH restores its layout (tabs, split ratios) but never the column
        // width: the shell passes it in as a prop from an in-memory default, so
        // every restart resets it. There is no profile option for it either, so
        // the only supported place to remember it is the plugin: record the
        // ratio the user dragged to, then restore that ratio whenever the column
        // opens and when the window resizes. No cap, no minimum, no fighting the
        // drag itself.
        function uakMountRightPanelWidthMemory() {
            if (typeof document === "undefined" || typeof window === "undefined") return () => {};
            if (typeof document.addEventListener !== "function" || typeof document.querySelector !== "function") return () => {};
            if (typeof window.localStorage === "undefined" || typeof MutationObserver !== "function") return () => {};
            const KEY = "utility-appearance-kit/right-panel-ratio";
            let disposed = false;
            let pending = null;
            const panelOf = () => {
                const panel = document.querySelector("[data-sidebar-right-panel]");
                return panel instanceof HTMLElement ? panel : null;
            };
            const savedRatio = () => {
                try {
                    const value = Number(localStorage.getItem(KEY));
                    return Number.isFinite(value) && value > 0.08 && value < 0.92 ? value : 0;
                } catch {
                    return 0;
                }
            };
            const remember = () => {
                const panel = panelOf();
                if (panel === null || typeof window.innerWidth !== "number") return;
                const width = panel.getBoundingClientRect().width;
                if (width <= 0) return;
                const ratio = width / window.innerWidth;
                if (ratio <= 0.08 || ratio >= 0.92) return;
                try { localStorage.setItem(KEY, ratio.toFixed(4)); } catch { /* storage disabled */ }
            };
            const restore = () => {
                const ratio = savedRatio();
                const panel = panelOf();
                if (ratio === 0 || panel === null) return;
                if (!panel.hasAttribute("data-sidebar-right-open")) return;
                const width = Math.round(ratio * window.innerWidth);
                if (width < 200) return;
                if (Math.abs(panel.getBoundingClientRect().width - width) < 2) return;
                // Both the box and the shell's own variable so the slide-in
                // translation matches the restored width.
                panel.style.width = `${width}px`;
                panel.style.setProperty("--dsh-sidebar-width", `${width}px`);
            };
            const schedule = (task) => {
                if (pending !== null) clearTimeout(pending);
                pending = setTimeout(() => {
                    pending = null;
                    if (!disposed) task();
                }, 80);
            };
            const onPointerUp = () => schedule(remember);
            const onResize = () => schedule(restore);
            document.addEventListener("pointerup", onPointerUp, true);
            window.addEventListener("resize", onResize);
            const observer = new MutationObserver(() => {
                const panel = panelOf();
                if (panel !== null && panel.hasAttribute("data-sidebar-right-open")) schedule(restore);
            });
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ["data-sidebar-right-open"],
                subtree: true
            });
            return () => {
                disposed = true;
                if (pending !== null) clearTimeout(pending);
                document.removeEventListener("pointerup", onPointerUp, true);
                window.removeEventListener("resize", onResize);
                observer.disconnect();
            };
        }
        function uakMountAppearance() {
            if (typeof document === "undefined") return () => {};
            let disposed = false;
            let retry = null;
            let unsubscribe = null;
            let stopSync = null;
            let observer = null;
            let timer = null;
            // A host can compose client plugins before the document body exists
            // (the Web shell inserts the boot graph into <head>). Waiting for the
            // body and then mounting is what makes the wallpaper and every later
            // setting apply on that first paint; the old retry re-checked the
            // body and returned, so the layer was never mounted at all.
            const mount = () => {
                if (disposed || !document.body) return false;
                // Reference: initSkin retries the host load before applying. The
                // web server can still be cold on the first paint, and a single
                // failed fetch used to leave the wallpaper off for the session.
                const boot = async () => {
                    for (let attempt = 0; attempt < 5 && !disposed; attempt += 1) {
                        try {
                            const settings = await uakLoadSettings();
                            if (!disposed) uakApplyAppearance(settings);
                            return;
                        } catch {
                            await new Promise((resolve) => setTimeout(resolve, 400));
                        }
                    }
                    if (!disposed) uakApplyAppearance(uakSettingsStore.getState());
                };
                void boot();
                uakApplyAppearance(uakSettingsStore.getState());
                uakMarkGlassSurfaces();
                if (typeof MutationObserver === "function") {
                    observer = new MutationObserver((records) => {
                        const added = records.some((record) => record.addedNodes.length > 0);
                        if (!added || timer !== null) return;
                        timer = setTimeout(() => {
                            timer = null;
                            for (const record of records) {
                                for (const node of record.addedNodes) {
                                    if (node.nodeType === 1) uakMarkGlassSurfaces(node);
                                }
                            }
                        }, 80);
                    });
                    observer.observe(document.body, { childList: true, subtree: true });
                }
                unsubscribe = uakSettingsStore.subscribe(uakApplyAppearance);
                stopSync = uakMountSettingsSync();
                return true;
            };
            const start = () => {
                if (disposed) return;
                if (mount()) return;
                retry = setTimeout(start, 50);
            };
            start();
            return () => {
                disposed = true;
                if (retry !== null) clearTimeout(retry);
                observer?.disconnect();
                if (timer !== null) clearTimeout(timer);
                unsubscribe?.();
                stopSync?.();
            };
        }