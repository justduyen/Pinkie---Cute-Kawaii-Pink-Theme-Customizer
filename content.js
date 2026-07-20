(function() {
    const hostname = window.location.hostname;
    const isFB = hostname.includes('facebook.com');
    const isYT = hostname.includes('youtube.com');
    const isTT = hostname.includes('tiktok.com');
    const isRD = hostname.includes('reddit.com');
    const isIG = hostname.includes('instagram.com');
    const isTW = hostname.includes('x.com') || hostname.includes('twitter.com');
    const isGH = hostname.includes('github.com');

    if (!isFB && !isYT && !isTT && !isRD && !isIG && !isTW && !isGH) return;

    // Unique style tag ID
    const STYLET_ID = 'pinkie-styler-inject';
    let styleElement = document.getElementById(STYLET_ID);

    // Initial default settings
    let settings = {
        fbEnabled: true,
        ytEnabled: true,
        ttEnabled: true,
        rdEnabled: true,
        igEnabled: true,
        twEnabled: true,
        ghEnabled: true,
        hue: 335,      // Standard sweet pink hue
        radius: 12,    // Soft round corners
        customCssFb: '',
        customCssYt: '',
        customCssTt: '',
        customCssRd: '',
        customCssIg: '',
        customCssTw: '',
        customCssGh: ''
    };

    // Load from storage and inject
    chrome.storage.local.get([
        'fbEnabled', 'ytEnabled', 'ttEnabled', 'rdEnabled', 'igEnabled', 'twEnabled', 'ghEnabled',
        'hue', 'radius',
        'customCssFb', 'customCssYt', 'customCssTt', 'customCssRd', 'customCssIg', 'customCssTw', 'customCssGh'
    ], (res) => {
        if (res.fbEnabled !== undefined) settings.fbEnabled = res.fbEnabled;
        if (res.ytEnabled !== undefined) settings.ytEnabled = res.ytEnabled;
        if (res.ttEnabled !== undefined) settings.ttEnabled = res.ttEnabled;
        if (res.rdEnabled !== undefined) settings.rdEnabled = res.rdEnabled;
        if (res.igEnabled !== undefined) settings.igEnabled = res.igEnabled;
        if (res.twEnabled !== undefined) settings.twEnabled = res.twEnabled;
        if (res.ghEnabled !== undefined) settings.ghEnabled = res.ghEnabled;

        if (res.hue !== undefined) settings.hue = parseInt(res.hue);
        if (res.radius !== undefined) settings.radius = parseInt(res.radius);

        if (res.customCssFb !== undefined) settings.customCssFb = res.customCssFb;
        if (res.customCssYt !== undefined) settings.customCssYt = res.customCssYt;
        if (res.customCssTt !== undefined) settings.customCssTt = res.customCssTt;
        if (res.customCssRd !== undefined) settings.customCssRd = res.customCssRd;
        if (res.customCssIg !== undefined) settings.customCssIg = res.customCssIg;
        if (res.customCssTw !== undefined) settings.customCssTw = res.customCssTw;
        if (res.customCssGh !== undefined) settings.customCssGh = res.customCssGh;

        injectStyles();
    });

    // Listen to changes in storage to update styles on the fly!
    chrome.storage.onChanged.addListener((changes) => {
        for (let key in changes) {
            settings[key] = changes[key].newValue;
        }
        injectStyles();
    });

    function injectStyles() {
        if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.id = STYLET_ID;
            // Append directly to documentElement (available at document_start!)
            document.documentElement.appendChild(styleElement);
        }

        // Generate Custom HSL colors based on the Hue slider
        const hueVal = settings.hue;
        const radiusVal = settings.radius;
        const mainAccent = `hsl(${hueVal}, 60%, 56%)`;
        const accentHover = `hsl(${hueVal}, 65%, 48%)`;
        const softBg = `hsl(${hueVal}, 70%, 97%)`;
        const washBg = `hsl(${hueVal}, 70%, 95%)`;
        const borderCol = `hsl(${hueVal}, 60%, 88%)`;

        let finalCSS = `
            :root {
                --pinkie-hue: ${hueVal} !important;
                --pinkie-accent: ${mainAccent} !important;
                --pinkie-accent-hover: ${accentHover} !important;
                --pinkie-bg: ${softBg} !important;
                --pinkie-wash: ${washBg} !important;
                --pinkie-border: ${borderCol} !important;
                --pinkie-radius: ${radiusVal}px !important;
            }
        `;

        if (isFB && settings.fbEnabled) {
            finalCSS += getFacebookCSS();
            if (settings.customCssFb) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssFb;
        }

        if (isYT && settings.ytEnabled) {
            finalCSS += getYouTubeCSS();
            if (settings.customCssYt) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssYt;
        }

        if (isTT && settings.ttEnabled) {
            finalCSS += getTikTokCSS();
            if (settings.customCssTt) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssTt;
        }

        if (isRD && settings.rdEnabled) {
            finalCSS += getRedditCSS();
            if (settings.customCssRd) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssRd;
        }

        if (isIG && settings.igEnabled) {
            finalCSS += getInstagramCSS();
            if (settings.customCssIg) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssIg;
        }

        if (isTW && settings.twEnabled) {
            finalCSS += getTwitterCSS();
            if (settings.customCssTw) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssTw;
        }

        if (isGH && settings.ghEnabled) {
            finalCSS += getGitHubCSS();
            if (settings.customCssGh) finalCSS += `\n/* Custom User CSS */\n` + settings.customCssGh;
        }

        // Set CSS text content
        styleElement.textContent = finalCSS;
    }

    function getFacebookCSS() {
        return `
            /* Facebook Overrides */
            :root, html {
                --web-wash: var(--pinkie-bg) !important;
                --surface-background: #ffffff !important;
                --surface-background-hover: var(--pinkie-bg) !important;
                --wash-selected: var(--pinkie-wash) !important;
                --accent: var(--pinkie-accent) !important;
                --primary-icon: var(--pinkie-accent) !important;
                --primary-button-background: var(--pinkie-accent) !important;
                --primary-button-background-active: var(--pinkie-accent-hover) !important;
                --primary-deemphasized-button-text: var(--pinkie-accent) !important;
                --primary-deemphasized-button-background: var(--pinkie-wash) !important;
                --border-color: var(--pinkie-border) !important;
                --divider: var(--pinkie-border) !important;
            }
            div[role="feed"] > div, 
            div[role="main"] div[data-pagelet="LeftRail"],
            div[role="main"] div[role="complementary"] {
                border-radius: var(--pinkie-radius) !important;
                border: 1.5px solid var(--pinkie-border) !important;
                overflow: hidden !important;
            }
            div[role="dialog"] {
                border-radius: var(--pinkie-radius) !important;
                border: 2px solid var(--pinkie-border) !important;
            }
            /* Hide Sponsored Ads */
            div[data-pagelet="RightRail"] > div > div > div:has(span[data-testid="sponsored-label"]),
            div:has(> span:has-text("Sponsored")),
            div:has(> span:has-text("Được tài trợ")) {
                display: none !important;
            }
        `;
    }

    function getYouTubeCSS() {
        return `
            /* YouTube Overrides */
            .ytp-play-progress {
                background: linear-gradient(90deg, var(--pinkie-border) 0%, var(--pinkie-accent) 100%) !important;
            }
            .ytp-scrubber-button {
                background: var(--pinkie-accent) !important;
                border-color: var(--pinkie-border) !important;
                box-shadow: 0 0 6px var(--pinkie-accent) !important;
            }
            ytd-thumbnail, ytd-playlist-thumbnail, #ytd-player, .html5-video-player {
                border-radius: var(--pinkie-radius) !important;
                overflow: hidden !important;
            }
            html {
                --yt-spec-brand-red: var(--pinkie-accent) !important;
                --yt-spec-icon-active-other: var(--pinkie-accent) !important;
                --yt-brand-color: var(--pinkie-accent) !important;
                --yt-spec-static-brand-red: var(--pinkie-accent) !important;
            }
            html[dark] {
                --yt-spec-general-background-a: #1c1015 !important;
                --yt-spec-general-background-b: #26191f !important;
                --yt-spec-general-background-c: #331d27 !important;
                --yt-spec-text-primary: #ffdbe7 !important;
                --yt-spec-text-secondary: #c9b4bd !important;
                --yt-spec-brand-button-background: var(--pinkie-accent) !important;
            }
            html:not([dark]) {
                --yt-spec-general-background-a: var(--pinkie-bg) !important;
                --yt-spec-general-background-b: #ffffff !important;
                --yt-spec-general-background-c: var(--pinkie-wash) !important;
                --yt-spec-text-primary: #4a3e47 !important;
                --yt-spec-text-secondary: #8a7c87 !important;
            }
            ytd-subscribe-button-renderer yt-button-shape button {
                background-color: var(--pinkie-accent) !important;
                color: white !important;
            }
            yt-icon, .yt-icon-shape, ytd-button-renderer, yt-formatted-string[has-link-only_] a {
                color: var(--pinkie-accent) !important;
            }
        `;
    }

    function getTikTokCSS() {
        return `
            /* TikTok Overrides */
            :root {
                --theme-primary: var(--pinkie-accent) !important;
                --theme-accent: var(--pinkie-accent) !important;
            }
            [class*="ButtonFollow"], button[type="submit"]:has(span:has-text("Follow")), button:has(span:has-text("Đăng ký")) {
                background-color: var(--pinkie-accent) !important;
                color: white !important;
                border-radius: var(--pinkie-radius) !important;
            }
            [class*="DivVideoWrapper"], [class*="DivPlayerContainer"], [class*="StyledVideoCard"] {
                border-radius: var(--pinkie-radius) !important;
                overflow: hidden !important;
            }
            [class*="StyledInboxIcon"], [class*="DivMentionContainer"] {
                color: var(--pinkie-accent) !important;
            }
        `;
    }

    function getRedditCSS() {
        return `
            /* Reddit Overrides */
            :root, html {
                --canvas: var(--pinkie-bg) !important;
                --canvas-secondary: var(--pinkie-wash) !important;
                --brand-color: var(--pinkie-accent) !important;
                --brand-color-hover: var(--pinkie-accent-hover) !important;
                --interactive-primary: var(--pinkie-accent) !important;
                --interactive-primary-hover: var(--pinkie-accent-hover) !important;
                --interactive-primary-active: var(--pinkie-accent-hover) !important;
            }
            shreddit-post, .post-container, faceplate-tracker {
                border-radius: var(--pinkie-radius) !important;
                border-color: var(--pinkie-border) !important;
            }
            shreddit-post {
                box-shadow: 0 4px 12px rgba(212, 75, 139, 0.03) !important;
            }
        `;
    }

    function getInstagramCSS() {
        return `
            /* Instagram Overrides */
            :root, html {
                --ig-primary-background: var(--pinkie-bg) !important;
                --ig-secondary-background: var(--pinkie-wash) !important;
                --ig-primary-button: var(--pinkie-accent) !important;
                --ig-primary-button-hover: var(--pinkie-accent-hover) !important;
                --ig-link: var(--pinkie-accent) !important;
                --ig-stroke: var(--pinkie-border) !important;
            }
            article, div[role="dialog"], ._ac7v {
                border-radius: var(--pinkie-radius) !important;
                border: 1px solid var(--pinkie-border) !important;
                overflow: hidden !important;
            }
        `;
    }

    function getTwitterCSS() {
        return `
            /* Twitter/X Overrides */
            :root {
                --color-accent: var(--pinkie-accent) !important;
                --color-accent-hover: var(--pinkie-accent-hover) !important;
                --color-brand: var(--pinkie-accent) !important;
            }
            div[data-testid="cellInnerDiv"], article {
                border-bottom: 1.5px solid var(--pinkie-border) !important;
            }
            [data-testid="primaryColumn"], [data-testid="sidebarColumn"] {
                border-radius: var(--pinkie-radius) !important;
            }
            /* Subscribe / Follow button */
            [data-testid="editProfileButton"], [data-testid*="-follow"] {
                background-color: var(--pinkie-accent) !important;
                color: white !important;
                border-color: var(--pinkie-accent) !important;
            }
        `;
    }

    function getGitHubCSS() {
        return `
            /* GitHub Overrides — Pinkie Styler 🌸 */
            :root, [data-color-mode] {
                --color-accent-fg: var(--pinkie-accent) !important;
                --color-accent-emphasis: var(--pinkie-accent) !important;
                --color-accent-muted: var(--pinkie-border) !important;
                --color-accent-subtle: var(--pinkie-bg) !important;
                --color-border-default: var(--pinkie-border) !important;
                --color-border-muted: var(--pinkie-border) !important;
            }
            /* Sắc độ lưới đóng góp (GitHub Contribution Grid) nhuộm hồng theo Hue */
            .ContributionCalendar-day[data-level="1"] { fill: hsl(var(--pinkie-hue), 80%, 88%) !important; background-color: hsl(var(--pinkie-hue), 80%, 88%) !important; }
            .ContributionCalendar-day[data-level="2"] { fill: hsl(var(--pinkie-hue), 75%, 72%) !important; background-color: hsl(var(--pinkie-hue), 75%, 72%) !important; }
            .ContributionCalendar-day[data-level="3"] { fill: hsl(var(--pinkie-hue), 70%, 56%) !important; background-color: hsl(var(--pinkie-hue), 70%, 56%) !important; }
            .ContributionCalendar-day[data-level="4"] { fill: hsl(var(--pinkie-hue), 80%, 40%) !important; background-color: hsl(var(--pinkie-hue), 80%, 40%) !important; }
            
            .Box, .boxed-group, .timeline-comment, .discussion-item {
                border-radius: var(--pinkie-radius) !important;
                border-color: var(--pinkie-border) !important;
            }

            /* 🌸 NÚT BẤM (BUTTONS) CỰC XINH 🌸 */
            /* Nút Primary (Mặc định màu xanh lá trên GitHub) -> Hồng Pastel */
            .btn-primary, .Button--primary, button.Button--primary, a.Button--primary, [data-component="Button--primary"] {
                background-color: var(--pinkie-accent) !important;
                color: #ffffff !important;
                border: 1px solid var(--pinkie-accent) !important;
                border-radius: var(--pinkie-radius) !important;
                font-weight: 600 !important;
                box-shadow: 0 2px 6px rgba(255, 111, 145, 0.15) !important;
                transition: all 0.2s ease !important;
            }
            .btn-primary:hover, .Button--primary:hover, button.Button--primary:hover, a.Button--primary:hover {
                background-color: var(--pinkie-accent-hover) !important;
                border-color: var(--pinkie-accent-hover) !important;
                transform: translateY(-1px) !important;
            }

            /* Nút Secondary / Standard -> Bo tròn kính mờ */
            .btn, .Button, .Button--secondary, button.Button, a.Button {
                border-radius: var(--pinkie-radius) !important;
                border: 1px solid var(--pinkie-border) !important;
                font-weight: 600 !important;
                transition: all 0.2s ease !important;
            }
            .btn:hover, .Button:hover, .Button--secondary:hover {
                background-color: var(--pinkie-bg) !important;
                color: var(--pinkie-accent) !important;
                border-color: var(--pinkie-accent) !important;
            }

            /* 🌸 CÁC TAGS / CHỦ ĐỀ / NHÃN (TOPICS & LABELS) 🌸 */
            /* Thẻ chủ đề repository (Topic tags) -> Bo tròn cute */
            .topic-tag, a.topic-tag, .topic-tag-link {
                background-color: var(--pinkie-bg) !important;
                color: var(--pinkie-accent) !important;
                border: 1px solid var(--pinkie-border) !important;
                border-radius: 20px !important;
                padding: 4px 12px !important;
                font-weight: 600 !important;
                transition: all 0.2s ease !important;
            }
            .topic-tag:hover, a.topic-tag:hover, .topic-tag-link:hover {
                background-color: var(--pinkie-accent) !important;
                color: #ffffff !important;
                border-color: var(--pinkie-accent) !important;
                text-decoration: none !important;
            }

            /* Các nhãn Issue, Pull Request -> Bo tròn mềm mại */
            .Label, .IssueLabel {
                border-radius: 20px !important;
                font-weight: 600 !important;
            }

            /* Thanh điều hướng / Menu Tabs */
            .UnderlineNav-item[aria-current="page"], 
            .UnderlineNav-item.selected,
            .js-selected-navigation-item.selected {
                border-bottom-color: var(--pinkie-accent) !important;
                color: var(--pinkie-accent) !important;
            }
            .UnderlineNav-item:hover, 
            .js-selected-navigation-item:hover {
                color: var(--pinkie-accent) !important;
            }
        `;
    }

    // Ensure style stays active on theme toggles
    const observer = new MutationObserver(() => {
        injectStyles();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dark'] });

})();
