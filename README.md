# 🌸 Pinkie - Cute Kawaii Pink Theme Customizer 🌸

![Pinkie Extension Banner](cover.png)

> **A gorgeous, ultra-premium, and smart web style customizer extension designed to make your web look peak kawaii! (´｡• ᵕ •｡`) ♡** Tailor your daily web platforms with beautiful pink pastel layouts, live custom sliders, and a full custom CSS editor.

---

## 🌟 What is "Pinkie"?
**Pinkie** is more than just a color; it's a sweet promise of ultimate cuteness! 
* **Pink**: The soft, dreamy, and aesthetic pastel pink wash.
* **-ie (이)**: Inspired by the adorable Korean end-suffix used to express absolute cuteness (*aegyo*) and warmth.
* **Pinkie (🤙)**: Like a cute pinky promise, guaranteeing your web experience stays sweet, clean, and beautifully personalized.

It replaces the heavy grey, blue, and standard dark themes of your favorite websites (Facebook, YouTube, TikTok, Reddit, Instagram, Twitter/X, and GitHub) with highly aesthetic, glassmorphic pink pastel themes. It allows you to toggle custom stylesheets, control visual elements on the fly with hardware-accelerated sliders, and write your own custom CSS targeting specific domains, similar to the functionality of the "Stylus" extension.

---

## ✨ Features Highlight

| Section | Core Capabilities |
| :--- | :--- |
| **🌸 Facebook Preset** | Injects a beautiful soft pink wash background, overlays soft-pink highlights, curves cards (`16px`), and automatically hides sponsored ads. |
| **📺 YouTube Preset** | Converts the progress scrubber bar and active controls into a sweet cherry-blossom pink gradient, curves video thumbnails (`12px`), and recolors backgrounds. |
| **🎨 Pink Accent Hue** | A real-time hue color slider (`0° - 360°`) to shift your pink theme from warm rose gold to soft baby pink or vibrant neon magenta! |
| **🌀 Corner Rounding** | A dynamic slider to adjust border-radius (`0px - 24px`) across all styled cards, panels, and players. |
| **📝 Custom CSS Editor** | An advanced Stylus-mode workspace where you can input custom styling rules to target specific pages with real-time injection. |
| **⚡ Zero FOUC Injection** | Styles are injected instantly at `document_start` to eliminate any flash-of-unstyled-content, keeping your load flow buttery smooth! |

---

## 📦 How to Install (Unpacked Developer Mode)

Since this extension is optimized for your custom Obsidian environment and personal usage, you can load it directly into Google Chrome/Microsoft Edge in just a few seconds:

1. **Open Google Chrome** and navigate to `chrome://extensions/`.
2. **Enable Developer mode** by toggling the switch in the top-right corner.
3. Click the **Load unpacked** button in the top-left corner.
4. Select the folder containing this extension's files (where `manifest.json` is located).
5. *Boom!* (｡♥‿♥｡) The gorgeous cherry-pink canvas icon `🎨` will appear in your extension toolbar. Open Facebook or YouTube to see the instant pink layout magic!

---

## ⌨️ Custom CSS Snippet Examples (Stylus Mode)

Inside the **Custom CSS** tab, you can target Facebook or YouTube and add your own quick styling tweaks:

### Facebook Example:
```css
/* Change main text size to feel more readable */
span, div {
  font-size: 13px !important;
}
```

### YouTube Example:
```css
/* Custom background tint */
ytd-app {
  background-color: #fff0f5 !important;
}
```

---

## 🛠️ Technology Stack

- **Core**: Vanilla Modern JavaScript (ES6+), HTML5, and GDI+ GDI .NET for rescaled vector graphics.
- **Styling**: Vanilla CSS3 Custom Variables (CSS Custom Properties).
- **Storage**: `chrome.storage.local` API for instant state syncing and messaging.
- **Publisher**: **JustDuyen**
- **Tagline**: *"For all the cute girls who aren't super tech-savvy and the sweetest, gentlest boys out there~ (´｡• ᵕ •｡`) ♡"*

---

Happy browsing in pink! 🌸✨

---

## 🏷️ GitHub Topics & SEO Tags

If you're publishing this repository, use these tags to make it easy for others to discover your cute extension:

### GitHub Repository Topics (Copy-paste):
`chrome-extension` • `custom-css` • `pink-theme` • `kawaii-theme` • `pastel-aesthetic` • `stylus-alternative` • `facebook-theme` • `youtube-theme` • `github-pink-theme` • `cute-extension` • `aesthetic-css`

### Search Engine Optimization (SEO) Keywords:
- **Primary Keywords**: Cute Chrome Extension, Kawaii Pink Theme, Pastel Web Customizer, Aesthetic CSS Editor.
- **Secondary Keywords**: Stylus alternative pink, custom Facebook theme pink, custom YouTube theme pink, pastel pink code editor.
