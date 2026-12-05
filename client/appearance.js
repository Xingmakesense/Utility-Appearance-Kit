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
   the wallpaper through the tinted glass and lost contrast. #FAA364 is a warm
   mid-tone that keeps the same dark ink legible in both themes. The native
   left sidebar above is deliberately left untouched.

   Only tokens go on the panel box itself: it is an absolutely positioned
   layout container that keeps the width of its dock even while the dock is
   slid away (the closed state is a transform plus visibility:hidden, which
   still occupies layout), so painting it left a stale coloured slab that grew
   with the drag but never came back. The paper is painted on the dock
   surfaces instead, which move and resize with the visible column. */
html.uak-liquid [data-sidebar-right-panel] {
  --dsw-specific-sidebar-fill: #FAA364;
  --dsw-alias-bg-base: #FAA364;
  --dsw-alias-bg-layer-1: #FAA364;
  --dsw-alias-bg-layer-2: #f8b079;
  --dsw-alias-bg-layer-3: #f6bd8c;
  --dsw-alias-label-primary: #2a1508;
  --dsw-alias-label-secondary: #46250f;
  --dsw-alias-label-tertiary: #633a1c;
  --dsw-alias-label-caption: #633a1c;
  --dsw-alias-fill-secondary: rgb(42 21 8 / .10);
  --dsw-alias-interactive-bg-hover: rgb(42 21 8 / .12);
  --dsw-alias-border-l1: rgb(42 21 8 / .12);
  --dsw-alias-border-l2: rgb(42 21 8 / .18);
  --dsw-alias-border-l3: rgb(42 21 8 / .24);
}
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-host="dock"],
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-empty],
html.uak-liquid [data-sidebar-right-panel] [data-dockkit-pane] {
  background-color: #FAA364 !important;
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