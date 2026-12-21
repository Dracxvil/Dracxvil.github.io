# Dracxvil Portfolio Website

A custom, responsive, lightweight personal portfolio and creative hub for **Gopal Krishna (Dracxvil)** — Aspiring Game Developer & Technical Game Designer.

Built with **pure HTML5, CSS3, Vanilla JavaScript, and editable JSON data**.  
No frameworks (no React, Vue, or Angular), no build process, and no node_modules required. Designed for effortless deployment to **GitHub Pages** and simple maintenance via any text editor.

---

## 📁 Repository Structure

```text
portfolio/
├── index.html                 # Main professional portfolio (Hero, Projects, Skills, About, Contact)
├── personal.html              # Dedicated personal space & creator hub (Twitch, Devlogs, Scrapbook)
├── 404.html                   # Custom error page
├── projects/
│   ├── typefighteronstream.html    # Detailed case study: TypeFighterOnStream
│   ├── slimepossession.html        # Detailed case study: SlimePossession
│   └── afterimage-protocol.html    # Detailed case study: Afterimage Protocol
├── assets/
│   ├── css/
│   │   └── style.css          # Design system, dreamy palette, responsive layouts & typography
│   ├── js/
│   │   ├── main.js            # Global config (email, socials), mobile navigation, project loader
│   │   └── personal.js        # Personal scrapbook renderer
│   ├── images/                # Local screenshots and illustrations
│   └── documents/
│       └── resume.pdf         # Your downloadable/viewable résumé PDF
├── data/
│   ├── projects.json          # Project data (titles, descriptions, tech tags, links)
│   └── personal-content.json  # Creative scrapbook entries (streams, devlogs, art notes)
├── CONTENT_AUDIT.md           # Full audit comparing this site with your original Framer portfolio
├── CONTENT_TODO.md            # Actionable checklist of missing links, assets, and details
├── README.md                  # Complete maintenance and editing manual (this document)
└── DEPLOYMENT.md              # Step-by-step GitHub Pages & static hosting guide
```

---

## 🛠️ How to Maintain and Edit Your Website

You can edit every aspect of the site with any simple text editor (such as VS Code, Sublime Text, or Notepad) and push changes directly to GitHub.

### 1. How to Update Your Contact Email
Your contact email is defined in **one central place** so you never have to search and replace it across multiple files:
1. Open `assets/js/main.js`.
2. Locate `const SITE_CONFIG`:
   ```javascript
   const SITE_CONFIG = {
     name: "Gopal Krishna",
     handle: "Dracxvil",
     role: "Game Developer & Technical Game Designer",
     email: "gkgopalkrishna5@gmail.com", // <-- Update this address
     ...
   };
   ```
3. Save the file. All email buttons and labels across the site will automatically update.
*(Note: As a fallback for users browsing with JavaScript disabled, the static links in `index.html` also use this address).*

---

### 2. How to Update Social Links (GitHub, LinkedIn, Twitch, Instagram)
1. Open `assets/js/main.js`.
2. Update the `socials` object:
   ```javascript
   socials: {
     github: "https://github.com/Dracxvil",
     linkedin: "https://www.linkedin.com/in/gkgopalkrishna5",
     itch: "https://dracxvil.itch.io/",
     twitch: "https://twitch.tv/dracxvil",
     instagram: "https://instagram.com/dracxvil", // Replace or leave as needed
     youtube: ""                                  // Add your channel URL if desired
   }
   ```
3. If you want to update the direct links inside `index.html` or `personal.html`, look for `<ul class="social-links-bar">` and modify the `href` values.

---

### 3. How to Replace Your Résumé PDF
1. Export your résumé from your document editor as a PDF named **`resume.pdf`**.
2. Place it into the `assets/documents/` folder, replacing the placeholder file:
   ```text
   assets/documents/resume.pdf
   ```
3. That's it! All "View Résumé" buttons open this PDF in a new browser tab without forcing an unwanted file download.

---

### 4. How to Edit the Homepage Introduction & About Me Section
- **Hero Headline & Lead:**
  Open `index.html`, find `<section class="hero-section">`, and edit:
  - `<h1 class="hero-title">` for the main headline.
  - `<p class="hero-lead">` and `<p class="hero-bio">` for your introductory statement.
- **Professional About Me:**
  Open `index.html`, find `<section id="about">`, and update the paragraphs inside `<div class="about-body">`.
  Keep this section professional, emphasizing your Computer Science background, gameplay mechanics philosophy, and career goals.

---

### 5. How to Add a New Project
You can add a new project to your homepage grid in two simple steps:

#### Step A: Add Project Data in `data/projects.json`
Open `data/projects.json` and add a new entry to the array:
```json
{
  "id": "my-new-game",
  "title": "My New Game",
  "subtitle": "Short Hook or Genre Tag",
  "category": "Gameplay Prototype",
  "status": "In Development",
  "summary": "A concise 2-sentence summary of the core mechanic and design hypothesis.",
  "role": "Gameplay Programmer",
  "engine": "Unity",
  "language": "C#",
  "tech": ["Unity", "C#", "Custom Shader", "State Machine"],
  "detailUrl": "projects/my-new-game.html",
  "playUrl": "https://dracxvil.itch.io/my-new-game",
  "repoUrl": "https://github.com/Dracxvil/my-new-game"
}
```

#### Step B: Create the Detail Page
Duplicate one of the existing project templates (such as `projects/slimepossession.html`), rename it to `projects/my-new-game.html`, and edit the headings and text sections to describe your architecture and design reasoning.

---

### 6. How to Add Entries to the Personal Scrapbook (`personal.html`)
The personal page combines live streams, devlogs, art snippets, and creative notes.
1. Open `data/personal-content.json`.
2. Add a new object to the list:
   ```json
   {
     "id": "entry-05",
     "title": "Prototyping a Procedural Hazard System",
     "category": "Devlog Note",
     "date": "2026-11",
     "badge": "Devlog Note",
     "summary": "Tested a new tile-based room placement algorithm live on stream. Chat suggested making room decay timed, which completely shifted the tension.",
     "links": [
       { "label": "Watch Stream VOD", "url": "https://twitch.tv/dracxvil" }
     ],
     "tags": ["Streaming", "ProceduralGen", "Twitch"]
   }
   ```
3. Save the file. When someone visits `personal.html`, your new entry will automatically appear at the top or in the grid.

---

### 7. How to Add Screenshots and Images
1. Save your screenshot or illustration into `assets/images/projects/` (or `assets/images/personal/`).  
   *(Tip: WebP or compressed PNG/JPEG formats keep loading times fast).*
2. In your HTML or project page, embed the image with descriptive alt text:
   ```html
   <img src="../assets/images/projects/my-game-screenshot.webp" alt="Demonstration of the possession state machine transitioning between hosts" width="800" height="450">
   ```
3. If an image is purely decorative, use empty alt text: `alt=""`.

---

## 💻 How to Test the Website Locally

You can preview the website on your computer before uploading changes to GitHub.

### Method 1: Using Python (Recommended & Built-in)
Open a terminal (PowerShell or Command Prompt), navigate to your `portfolio/` folder, and run:
```bash
python -m http.server 8000
```
Then open your browser to:
```text
http://localhost:8000/
```
*(Press `Ctrl + C` in the terminal to stop the server).*

### Method 2: VS Code Live Server
If you use Visual Studio Code:
1. Install the "Live Server" extension (by Ritwick Dey).
2. Right-click `index.html` in the explorer and select **"Open with Live Server"**.

### Method 3: Direct File Opening
You can double-click `index.html` to open it directly in Chrome, Firefox, Edge, or Safari.  
The website includes pre-rendered HTML fallbacks, so every project card and link will display cleanly even without running a local web server!

---

## 🎨 Visual Identity & Styling Notes
- **Typography:**
  - Headings: `Fraunces` (warm, whimsical fantasy-editorial serif with optical sizing).
  - Body & UI: `Plus Jakarta Sans` (clean, highly readable modern sans-serif).
  - Handwritten Accents: `Caveat` (warm, personal cursive touches on the Personal scrapbook page).
  - Monospace & Coordinates: `JetBrains Mono` (precise telemetry and system labels).
- **Colors:** Defined as CSS variables in `assets/css/style.css`.
  - Muted Lavender: `--lavender-300: #b9a9d1`
  - Dusty Rose: `--rose-300: #d8a4b8`
  - Blue-Gray: `--bluegray-300: #7e94b5`
  - Twilight Base: `--bg-base: #0e101a`
  - Surfaces: `--bg-surface: #191c2e`, elevated: `#21253c`
- **Abstract Project Banners:** Pure vector SVG & CSS conceptual banners reflecting each project's actual mechanics (Stream Terminal for TypeFighter, Transmuting Core for SlimePossession, and Chronometer Timelines for Afterimage Protocol).
- **Accessibility:**
  - Entire project cards are accessible interactive targets with visible focus rings.
  - Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`).
  - High-contrast text exceeding WCAG AAA/AA requirements.
  - Automatic reduced-motion support for users who have motion sensitivity turned on in their operating system.
