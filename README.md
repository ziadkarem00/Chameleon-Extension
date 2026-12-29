<div align="center">

  <img src="icons/icon128.png" alt="Chameleon DOM Logo" width="110" height="110" />

  <h1>🦎 Chameleon DOM</h1>
  <p><strong>Realistic Top-Down Procedural IK Geckos with Live Webpage Color Camouflage &amp; DOM Ledge Climbing</strong></p>

  <p>
    <a href="#-quick-download--installation-1-minute"><img src="https://img.shields.io/badge/Download-Latest_Release_(v1.0)-2ee07a?style=for-the-badge&logo=googlechrome&logoColor=0b1116" alt="Download Latest Release" /></a>
    <img src="https://img.shields.io/badge/Manifest-V3-3b82f6?style=for-the-badge&logo=chromewebstore&logoColor=white" alt="Manifest V3" />
    <img src="https://img.shields.io/badge/Engine-2--Bone_Analytical_IK-f59e0b?style=for-the-badge" alt="2-Bone Analytical IK" />
    <img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge" alt="MIT License" />
  </p>

  <br />

  <img src="screenshots/hero-banner.png" alt="Chameleon DOM Hero Banner" width="100%" />

</div>

<br />

## ✨ Overview

**Chameleon DOM** is a lightweight, high-craft **Manifest V3 Chrome Extension** that brings active webpages to life with realistic, bird's-eye-view geckos. Powered by a custom **4-legged 2-bone analytical Inverse Kinematics (IK) solver**, an **18-segment articulated spine**, and **real-time CSS surface color sampling**, each gecko crawls across your screen, climbs over DOM cards and images, and blends seamlessly into light themes, dark mode, and colored banners—**using a pointer-transparent canvas designed to preserve normal clicks, scrolling and selection**.

---

## 📥 Quick Download &amp; Installation (1 Minute)

Want to try **Chameleon DOM** right now? No build tools or `npm install` required—load it directly into **Chrome**, **Brave**, **Edge**, or **Opera**:

<div align="center">
  <a href="../../releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_Download_Chameleon_DOM_v1.0.0_(.ZIP)-Click_Here-2ee07a?style=for-the-badge" alt="Download Chameleon DOM ZIP" />
  </a>
</div>

1. **Download the Extension:**
   - Click the [**Releases**](../../releases) tab on this GitHub page and download **`chameleon-dom-v1.0.0.zip`** from the existing v1.0 release (or click **`Code` → `Download ZIP`** to use the tracked source files; no build required).
2. **Extract the Folder:**
   - Unzip the downloaded archive on your computer so you have the folder containing `manifest.json`.
3. **Open Browser Extensions:**
   - In Chrome, navigate to `chrome://extensions` (or `brave://extensions` in Brave / `edge://extensions` in Edge).
4. **Enable Developer Mode:**
   - Flip the **Developer mode** toggle switch in the **top-right corner** to **ON**.
5. **Load Unpacked:**
   - Click the **Load unpacked** button in the top-left corner and select the extracted **`chameleon-dom`** folder.
6. **Enjoy!**
   - Open an ordinary webpage that permits content scripts and watch your geckos crawl, climb DOM ledges, and camouflage in real time. Pin the **Chameleon DOM** icon in your toolbar to customize skins, count, speed, and cursor reactions anytime.

---

## 📸 Screenshots &amp; Visual Tour

### 1. Real-Time Webpage Color Camouflage &amp; DOM Ledge Climbing
Using `document.elementsFromPoint(x, y)` (while ignoring its own isolated Shadow DOM overlay), **Chameleon DOM** continuously samples the computed CSS `backgroundColor` directly beneath each gecko's torso and smoothly interpolates (`lerp`) its primary skin tone, vertebral stripe, and dorsal spots to blend into dark code blocks, crisp white articles, or vibrant banners.

<div align="center">
  <img src="screenshots/live-camouflage.png" alt="Live Webpage Color Camouflage and DOM Ledge Climbing" width="100%" />
</div>

### 2. Four Distinct Reptilian Skin &amp; Camouflage Modes
Switch effortlessly between dynamic page-blending camouflage and three iconic biological species palettes:

<div align="center">
  <img src="screenshots/skin-modes.png" alt="4 Gecko Skin and Camouflage Modes" width="100%" />
</div>

<table>
  <thead>
    <tr>
      <th align="left">Skin Mode</th>
      <th align="left">Visual Palette &amp; Dorsal Pattern</th>
      <th align="left">Behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Auto-Camouflage (Live Page Blend)</strong></td>
      <td>Dynamic RGB surface matching with luminance-adaptive dorsal spots &amp; banded tail</td>
      <td>Continuously shifts skin hue and contrast as the gecko crosses light, dark, or colored DOM containers</td>
    </tr>
    <tr>
      <td><strong>Emerald Day Gecko</strong></td>
      <td>Vibrant tropical leaf-green (<code>#2ecc40</code>) with crimson-orange dorsal flecks (<code>#ff4e2a</code>)</td>
      <td>High-saturation Madagascar day gecko coloration with lime lamellar toe pads</td>
    </tr>
    <tr>
      <td><strong>Leopard Gecko</strong></td>
      <td>Warm golden-ochre skin (<code>#f2b749</code>) with dark espresso spots (<code>#2b1d14</code>)</td>
      <td>High-contrast desert macular spotting and cream-banded whip tail</td>
    </tr>
    <tr>
      <td><strong>Tokay Blue-Orange</strong></td>
      <td>Slate powder-blue skin (<code>#5d8aa8</code>) covered in bright vermilion-orange polka dots (<code>#ff5a26</code>)</td>
      <td>Bold nocturnal Southeast Asian Tokay pattern with pale cyan vertebral highlights</td>
    </tr>
  </tbody>
</table>

### 3. Sleek Dark-Glass Popup UI &amp; Real-Time Controls
Every setting is persisted in `chrome.storage.local` and synced instantaneously to all open tabs via `chrome.storage.onChanged`:

<div align="center">
  <img src="screenshots/popup-settings.png" alt="Chameleon DOM Dark-Glass Popup UI" width="100%" />
</div>

---

## 🧬 Biomechanics &amp; Engineering Highlights

- **Strict Bird's-Eye Dorsal Rendering:** Sculpted rounded-triangular head, nostrils, supraorbital eye ridges, glossy dark eyes with cursor-tracking specular highlights, and dynamic contact drop shadows (`rgba(0, 0, 0, 0.22)`).
- **True 2-Bone Analytical Inverse Kinematics (4 Legs):**
  - Exact Law-of-Cosines 2-bone IK solver (`shoulder/hip → elbow/knee → foot`) in a natural sprawling reptilian posture (front elbows angled outward-backward, rear knees angled outward-forward).
  - **Diagonal Trotting Gait:** Front-Left + Back-Right step in unison while Front-Right + Back-Left remain planted on the page. Stepping feet follow a smooth parabolic lift arc that increases limb drop-shadow offset and blur while airborne.
  - **5 Splayed Gecko Toe Pads:** Each foot renders 5 distinct phalange stalks tipped with rounded teardrop lamellar pads that fan out when planted.
- **18-Segment Articulated Kinematic Spine:**
  - Smooth quadratic Bezier body contour from snout tip (`segment 0`) through neck, ribcage, and pelvis down to a whip-thin tail tip (`segment 17`).
  - Coupled lateral S-wave spine undulation, shoulder/hip girdle sway, gentle ribcage breathing expansion (`segments 5–7`), and quick `160ms` forked pink tongue flicks when pausing.
- **Throttled DOM Ledge &amp; Perch Scanner:**
  - Scans visible `img, button, article, [role="button"], h1, h2` elements every `~1.5s` (and debounced on scroll/resize) with throttling to limit scanning cost; frame rate depends on the page, hardware and gecko count.
  - Geckos climb onto element borders (increasing body elevation shadow) or pause on top of images to bask.
- **3 Cursor Awareness Modes:**
  - **Curious:** Pauses, tilts its head toward your resting cursor, tracks its eyes, and crawls closer to inspect and flick its tongue.
  - **Shy:** Scurries rapidly away (`2.25x` speed) with accelerated IK stride cycles when the cursor approaches.
  - **Ignore:** Explores the webpage and DOM ledges independently.
- **Zero Page Interference:**
  - Mounted inside an isolated **Shadow DOM** host (`#chameleon-dom-shadow-host`) with `position: fixed`, `pointer-events: none`, and `z-index: 2147483647`. Shadow DOM isolates most page styles from the canvas, and `requestAnimationFrame` automatically pauses when the tab is hidden (`document.hidden`).

---

## 📁 Repository Structure

```text
chameleon-dom/
├── manifest.json              # Chrome Extension Manifest V3 configuration
├── content.js                 # 2-Bone IK solver, 18-segment spine, live camouflage & DOM scanner
├── popup.html                 # 300px dark-glass extension popup markup
├── popup.css                  # Glassmorphic styling, custom sliders & segmented controls
├── popup.js                   # Live chrome.storage.local persistence & per-domain pause logic
├── icons/
│   ├── icon16.png             # 16x16 toolbar & favicon icon
│   ├── icon48.png             # 48x48 extension management icon
│   └── icon128.png            # 128x128 Chrome Web Store & brand icon
├── screenshots/
│   ├── hero-banner.png        # Repository hero banner
│   ├── live-camouflage.png    # Live webpage color camouflage & DOM ledge demo
│   ├── skin-modes.png         # 4 skin & camouflage modes comparison
│   └── popup-settings.png     # Dark-glass popup UI & controls overview
└── LICENSE                    # MIT License
```

---

The v1.0 release ZIP contains all manifest-referenced scripts, icons and popup, and its JavaScript matches the tracked source.

## Permissions, performance and development

- `storage` saves options in browser-local storage. `activeTab` identifies the current hostname when the popup opens. The content script matches `<all_urls>` so the overlay can work across ordinary websites.
- The engine samples computed CSS colors and element bounds locally; it does not capture page screenshots or send webpage text to a model. No external analytics calls were found in the inspected scripts.
- Browser-internal pages and restricted websites do not support normal extension content scripts. CSS color sampling is not pixel-level image or gradient matching. Complex pages, low-powered devices and higher gecko counts may reduce frame rate.
- Development: load the tracked root folder, open a test webpage with light and dark sections, change the gecko setting and per-domain pause in the popup, and confirm page clicks still work. After code changes, reload the extension and refresh the test page. `node --check content.js` and `node --check popup.js` provide syntax checks.

## 📄 License

Released under the [MIT License](LICENSE). Existing contributor attribution is preserved.
