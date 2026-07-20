document.addEventListener('DOMContentLoaded', () => {
    // Translation dictionary
    const TRANSLATIONS = {
        vi: {
            tabThemes: "🌸 Pinkie Themes",
            tabEditor: "📝 Custom CSS",
            lblTogglesTitle: "🎯 Bật/Tắt giao diện trang web:",
            lblSlidersTitle: "🎨 Tùy chỉnh màu sắc & bo góc:",
            lblHueSlider: "🌸 Pink Accent Hue (Tông màu)",
            lblRadiusSlider: "🌀 Corner Rounding (Độ bo góc)",
            lblTargetSite: "🎯 Áp dụng cho trang web (Target Website):",
            lblCustomCss: "✍️ Viết CSS của bạn tại đây (Your Custom CSS):",
            btnSaveCss: "Lưu CSS & Áp Dụng 📌",
            btnSaveCssSuccess: "Đã Áp Dụng! ✅",
            lblFooterText: "Made with coding love for the sweetest girls & boys 💕"
        },
        en: {
            tabThemes: "🌸 Pinkie Themes",
            tabEditor: "📝 Custom CSS",
            lblTogglesTitle: "🎯 Toggle Website Themes:",
            lblSlidersTitle: "🎨 Customize Colors & Corners:",
            lblHueSlider: "🌸 Pink Accent Hue (Color Tone)",
            lblRadiusSlider: "🌀 Corner Rounding (Border Radius)",
            lblTargetSite: "🎯 Target Website:",
            lblCustomCss: "✍️ Write Your Custom CSS Here:",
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
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Language Selector
    const langSelect = document.getElementById('lang-select');

    // UI elements to translate
    const btnTabThemes = document.getElementById('btn-tab-themes');
    const btnTabEditor = document.getElementById('btn-tab-editor');
    const lblTogglesTitle = document.getElementById('lbl-toggles-title');
    const lblSlidersTitle = document.getElementById('lbl-sliders-title');
    const lblHueSlider = document.getElementById('lbl-hue-slider');
    const lblRadiusSlider = document.getElementById('lbl-radius-slider');
    const lblTargetSite = document.getElementById('lbl-target-site');
    const lblCustomCss = document.getElementById('lbl-custom-css');
    const saveBtn = document.getElementById('btn-save-css');
    const lblFooterText = document.getElementById('lbl-footer-text');

    // Theme toggles
    const toggleFb = document.getElementById('toggle-fb');
    const toggleYt = document.getElementById('toggle-yt');
    const toggleTt = document.getElementById('toggle-tt');
    const toggleRd = document.getElementById('toggle-rd');
    const toggleIg = document.getElementById('toggle-ig');
    const toggleTw = document.getElementById('toggle-tw');
    const toggleGh = document.getElementById('toggle-gh');

    // Sliders
    const sliderHue = document.getElementById('slider-hue');
    const sliderRadius = document.getElementById('slider-radius');
    const hueVal = document.getElementById('hue-val');
    const radiusVal = document.getElementById('radius-val');

    // Editor elements
    const siteSelect = document.getElementById('editor-site-select');
    const cssInput = document.getElementById('editor-css-input');

    // Memory buffer for unsaved custom CSS text
    let tempCustomCss = {
        fb: '', yt: '', tt: '', rd: '', ig: '', tw: '', gh: ''
    };

    let activeLang = 'vi';

    function applyLanguage(lang) {
        activeLang = lang;
        const dict = TRANSLATIONS[lang];
        
        btnTabThemes.textContent = dict.tabThemes;
        btnTabEditor.textContent = dict.tabEditor;
        lblTogglesTitle.textContent = dict.lblTogglesTitle;
        lblSlidersTitle.textContent = dict.lblSlidersTitle;
        lblHueSlider.textContent = dict.lblHueSlider;
        lblRadiusSlider.textContent = dict.lblRadiusSlider;
        lblTargetSite.textContent = dict.lblTargetSite;
        lblCustomCss.textContent = dict.lblCustomCss;
        
        // Only set save button text if not in successful animation state
        if (!saveBtn.textContent.includes('✅')) {
            saveBtn.textContent = dict.btnSaveCss;
        }
        
        lblFooterText.textContent = dict.lblFooterText;
    }

    // Load persisted settings
    chrome.storage.local.get([
        'lang', 'fbEnabled', 'ytEnabled', 'ttEnabled', 'rdEnabled', 'igEnabled', 'twEnabled', 'ghEnabled',
        'hue', 'radius',
        'customCssFb', 'customCssYt', 'customCssTt', 'customCssRd', 'customCssIg', 'customCssTw', 'customCssGh'
    ], (res) => {
        // Load language preference
        if (res.lang !== undefined) {
            langSelect.value = res.lang;
            applyLanguage(res.lang);
        } else {
            applyLanguage('vi');
        }

        // Toggles
        if (res.fbEnabled !== undefined) toggleFb.checked = res.fbEnabled;
        if (res.ytEnabled !== undefined) toggleYt.checked = res.ytEnabled;
        if (res.ttEnabled !== undefined) toggleTt.checked = res.ttEnabled;
        if (res.rdEnabled !== undefined) toggleRd.checked = res.rdEnabled;
        if (res.igEnabled !== undefined) toggleIg.checked = res.igEnabled;
        if (res.twEnabled !== undefined) toggleTw.checked = res.twEnabled;
        if (res.ghEnabled !== undefined) toggleGh.checked = res.ghEnabled;
        
        // Sliders
        if (res.hue !== undefined) {
            sliderHue.value = res.hue;
            hueVal.textContent = res.hue + '°';
        }
        if (res.radius !== undefined) {
            sliderRadius.value = res.radius;
            radiusVal.textContent = res.radius + 'px';
        }

        // Custom CSS
        if (res.customCssFb !== undefined) tempCustomCss.fb = res.customCssFb;
        if (res.customCssYt !== undefined) tempCustomCss.yt = res.customCssYt;
        if (res.customCssTt !== undefined) tempCustomCss.tt = res.customCssTt;
        if (res.customCssRd !== undefined) tempCustomCss.rd = res.customCssRd;
        if (res.customCssIg !== undefined) tempCustomCss.ig = res.customCssIg;
        if (res.customCssTw !== undefined) tempCustomCss.tw = res.customCssTw;
        if (res.customCssGh !== undefined) tempCustomCss.gh = res.customCssGh;

        // Set default loaded text inside custom css editor
        const selectedSite = siteSelect.value;
        cssInput.value = tempCustomCss[selectedSite];
    });

    // Language Change Listener
    langSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        chrome.storage.local.set({ lang: selectedLang });
        applyLanguage(selectedLang);
    });

    // Real-time slide listeners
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

    // Toggles click listeners
    toggleFb.addEventListener('change', (e) => { chrome.storage.local.set({ fbEnabled: e.target.checked }); });
    toggleYt.addEventListener('change', (e) => { chrome.storage.local.set({ ytEnabled: e.target.checked }); });
    toggleTt.addEventListener('change', (e) => { chrome.storage.local.set({ ttEnabled: e.target.checked }); });
    toggleRd.addEventListener('change', (e) => { chrome.storage.local.set({ rdEnabled: e.target.checked }); });
    toggleIg.addEventListener('change', (e) => { chrome.storage.local.set({ igEnabled: e.target.checked }); });
    toggleTw.addEventListener('change', (e) => { chrome.storage.local.set({ twEnabled: e.target.checked }); });
    toggleGh.addEventListener('change', (e) => { chrome.storage.local.set({ ghEnabled: e.target.checked }); });

    // Editor site switcher: cache unsaved text, load target site's custom CSS
    siteSelect.addEventListener('change', (e) => {
        const currentSite = e.target.value;
        cssInput.value = tempCustomCss[currentSite];
    });

    // Save Custom CSS button click action
    saveBtn.addEventListener('click', () => {
        const targetSite = siteSelect.value;
        const enteredCss = cssInput.value;

        // Cache the newly entered CSS
        tempCustomCss[targetSite] = enteredCss;

        // Persist to actual storage
        if (targetSite === 'fb') chrome.storage.local.set({ customCssFb: enteredCss });
        else if (targetSite === 'yt') chrome.storage.local.set({ customCssYt: enteredCss });
        else if (targetSite === 'tt') chrome.storage.local.set({ customCssTt: enteredCss });
        else if (targetSite === 'rd') chrome.storage.local.set({ customCssRd: enteredCss });
        else if (targetSite === 'ig') chrome.storage.local.set({ customCssIg: enteredCss });
        else if (targetSite === 'tw') chrome.storage.local.set({ customCssTw: enteredCss });
        else if (targetSite === 'gh') chrome.storage.local.set({ customCssGh: enteredCss });

        // Satisfying micro-feedback animation
        const dict = TRANSLATIONS[activeLang];
        saveBtn.textContent = dict.btnSaveCssSuccess;
        saveBtn.style.backgroundColor = '#2e7d32'; // Successful green tint
        saveBtn.style.boxShadow = '0 3px 8px rgba(46, 125, 50, 0.3)';

        setTimeout(() => {
            saveBtn.textContent = dict.btnSaveCss;
            saveBtn.style.backgroundColor = ''; // Reset CSS styles
            saveBtn.style.boxShadow = '';
        }, 1200);
    });
});
