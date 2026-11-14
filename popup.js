document.addEventListener('DOMContentLoaded', () => {
    // Translation dictionary
    const TRANSLATIONS = {
        vi: {
            tabThemes: "🌸 Pinkie Themes",
            tabEditor: "📑 Custom CSS",
            lblTogglesTitle: "🎯 Bật/Tắt giao diện trang web:",
            lblSlidersTitle: "🎨 Tùy chỉnh màu sắc & bo góc:",
            lblHueSlider: "🌸 Pink Accent Hue (Tông màu)",
            lblRadiusSlider: "🌀 Corner Rounding (Độ bo góc)",
            lblTargetSite: "🎯 Áp dụng cho trang web (Target Website):",
            lblCustomCss: "✏️ Viết CSS của bạn tại đây (Your Custom CSS):",
            btnSaveCss: "Lưu CSS & Áp Dụng 📌",
            btnSaveCssSuccess: "Đã Áp Dụng! ✅",
            lblFooterText: "Made with coding love for the sweetest girls & boys 💕"
        },
        en: {
            tabThemes: "🌸 Pinkie Themes",
            tabEditor: "📑 Custom CSS",
            lblTogglesTitle: "🎯 Toggle Website Themes:",
            lblSlidersTitle: "🎨 Customize Colors & Corners:",
            lblHueSlider: "🌸 Pink Accent Hue (Color Tone)",
            lblRadiusSlider: "🌀 Corner Rounding (Border Radius)",
            lblTargetSite: "🎯 Target Website:",
            lblCustomCss: "✏️ Write Your Custom CSS Here:",
            btnSaveCss: "Save CSS & Apply 📌",
            btnSaveCssSuccess: "Applied! ✅",
            lblFooterText: "Made with coding love for the sweetest girls & boys 💕"
        }
    };

    // Tab toggles
    const tabButtons = document.querySelectorAll('.tab-btn');
    const viewPanes = document.querySelectorAll('.view-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            viewPanes.forEach(pane => pane.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // Language handling
    const langSelect = document.getElementById('lang-select');
    function applyLanguage(lang) {
        const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;
        document.getElementById('btn-tab-themes').textContent = t.tabThemes;
        document.getElementById('btn-tab-editor').textContent = t.tabEditor;
        document.getElementById('lbl-toggles-title').textContent = t.lblTogglesTitle;
        document.getElementById('lbl-sliders-title').textContent = t.lblSlidersTitle;
        document.getElementById('lbl-hue-slider').textContent = t.lblHueSlider;
        document.getElementById('lbl-radius-slider').textContent = t.lblRadiusSlider;
        document.getElementById('lbl-target-site').textContent = t.lblTargetSite;
        document.getElementById('lbl-custom-css').textContent = t.lblCustomCss;
        document.getElementById('btn-save-css').textContent = t.btnSaveCss;
        document.getElementById('lbl-footer-text').textContent = t.lblFooterText;
    }

    langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        chrome.storage.local.set({ pinkieLang: lang }, () => {
            applyLanguage(lang);
        });
    });

    // Toggles mapping
    const toggles = {
        fb: document.getElementById('toggle-fb'),
        yt: document.getElementById('toggle-yt'),
        tt: document.getElementById('toggle-tt'),
        rd: document.getElementById('toggle-rd'),
        ig: document.getElementById('toggle-ig'),
        tw: document.getElementById('toggle-tw'),
        gh: document.getElementById('toggle-gh')
    };

    // Sliders
    const sliderHue = document.getElementById('slider-hue');
    const hueVal = document.getElementById('hue-val');
    const sliderRadius = document.getElementById('slider-radius');
    const radiusVal = document.getElementById('radius-val');

    // Editor elements
    const siteSelect = document.getElementById('editor-site-select');
    const cssInput = document.getElementById('editor-css-input');
    const btnSaveCss = document.getElementById('btn-save-css');

    // Load initial values from storage
    chrome.storage.local.get([
        'pinkieLang',
        'fbEnabled', 'ytEnabled', 'ttEnabled', 'rdEnabled', 'igEnabled', 'twEnabled', 'ghEnabled',
        'hue', 'radius',
        'customCssFb', 'customCssYt', 'customCssTt', 'customCssRd', 'customCssIg', 'customCssTw', 'customCssGh'
    ], (res) => {
        // Set Language
        const lang = res.pinkieLang || 'vi';
        langSelect.value = lang;
        applyLanguage(lang);

        // Set Toggles (default true)
        if (toggles.fb) toggles.fb.checked = res.fbEnabled !== false;
        if (toggles.yt) toggles.yt.checked = res.ytEnabled !== false;
        if (toggles.tt) toggles.tt.checked = res.ttEnabled !== false;
        if (toggles.rd) toggles.rd.checked = res.rdEnabled !== false;
        if (toggles.ig) toggles.ig.checked = res.igEnabled !== false;
        if (toggles.tw) toggles.tw.checked = res.twEnabled !== false;
        if (toggles.gh) toggles.gh.checked = res.ghEnabled !== false;

        // Set Sliders
        const hue = res.hue !== undefined ? res.hue : 335;
        sliderHue.value = hue;
        hueVal.textContent = hue + '°';

        const radius = res.radius !== undefined ? res.radius : 12;
        sliderRadius.value = radius;
        radiusVal.textContent = radius + 'px';

        // Load custom CSS for the default selected site
        updateEditorFromStorage(siteSelect.value, res);
    });

    // Helper to update CSS input based on selected site
    function updateEditorFromStorage(siteKey, storageData) {
        if (!storageData) {
            chrome.storage.local.get([
                'customCssFb', 'customCssYt', 'customCssTt', 'customCssRd', 'customCssIg', 'customCssTw', 'customCssGh'
            ], (res) => {
                updateEditorFromStorage(siteKey, res);
            });
            return;
        }

        const map = {
            fb: storageData.customCssFb || '',
            yt: storageData.customCssYt || '',
            tt: storageData.customCssTt || '',
            rd: storageData.customCssRd || '',
            ig: storageData.customCssIg || '',
            tw: storageData.customCssTw || '',
            gh: storageData.customCssGh || ''
        };
        cssInput.value = map[siteKey] || '';
    }

    // Toggle event listeners
    Object.keys(toggles).forEach(key => {
        const toggleEl = toggles[key];
        if (toggleEl) {
            toggleEl.addEventListener('change', () => {
                const storageKey = key + 'Enabled';
                const data = {};
                data[storageKey] = toggleEl.checked;
                chrome.storage.local.set(data);
            });
        }
    });

    // Slider event listeners
    sliderHue.addEventListener('input', (e) => {
        const val = e.target.value;
        hueVal.textContent = val + '°';
        chrome.storage.local.set({ hue: parseInt(val) });
    });

    sliderRadius.addEventListener('input', (e) => {
        const val = e.target.value;
        radiusVal.textContent = val + 'px';
        chrome.storage.local.set({ radius: parseInt(val) });
    });

    // Site select change
    siteSelect.addEventListener('change', () => {
        updateEditorFromStorage(siteSelect.value);
    });

    // Save CSS Button
    btnSaveCss.addEventListener('click', () => {
        const currentSite = siteSelect.value;
        const currentCss = cssInput.value;
        const keyMap = {
            fb: 'customCssFb',
            yt: 'customCssYt',
            tt: 'customCssTt',
            rd: 'customCssRd',
            ig: 'customCssIg',
            tw: 'customCssTw',
            gh: 'customCssGh'
        };

        const storageKey = keyMap[currentSite];
        if (storageKey) {
            const data = {};
            data[storageKey] = currentCss;
            chrome.storage.local.set(data, () => {
                const lang = langSelect.value;
                const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;
                btnSaveCss.textContent = t.btnSaveCssSuccess;
                btnSaveCss.style.background = "#2f9e88";
                setTimeout(() => {
                    btnSaveCss.textContent = t.btnSaveCss;
                    btnSaveCss.style.background = "";
                }, 1600);
            });
        }
    });
});