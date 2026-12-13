# Swetha E — Personal Portfolio

A responsive, accessible personal portfolio built exclusively with **vanilla HTML5, CSS3, and ES6+ JavaScript** — zero frameworks, zero build tools, and zero npm dependencies.

## Features

- **Works immediately via `file://` or HTTP**: Double-click `index.html` to preview locally, or deploy directly as static files.
- **Dark & Light Theme**: Defaults to dark mode (or respects `prefers-color-scheme`), with a header toggle persisted in `localStorage`.
- **Interactive Hero**: Cycling typing role effect, subtle mouse-reactive particle network canvas, and ambient gradient accents.
- **Filterable Skills & Projects**: Domain tabs for Skills (`Programming`, `ML & AI`, `Backend & Databases`, `Frontend`, `Cloud & Systems`, `Tools`), category filters for Projects (`All`, `ML & AI`, `Full-Stack`, `Data Analytics`), 3D card tilt on desktop, and an accessible Project Details modal.
- **Validated Contact Form**: Client-side validation with inline error states, Formspree endpoint integration, and a one-click `mailto:` fallback.
- **Accessibility & Motion**: Semantic landmarks, keyboard navigation, visible focus rings, ARIA labels, and full support for `prefers-reduced-motion`.

## File Structure

```text
Portfolio_SwethaE/
├── index.html                  # Semantic single-page structure & editable placeholders
├── css/
│   └── style.css               # Design tokens, dark/light themes, layout, components, responsive rules
├── js/
│   └── main.js                 # Editable PORTFOLIO_DATA object & modular UI interactions
├── assets/
│   ├── favicon.svg             # "SE" monogram SVG favicon
│   ├── profile-placeholder.svg # Vector profile placeholder (swap with your photo)
│   └── resume.pdf              # Placeholder PDF resume (swap with your formatted resume)
└── README.md                   # Documentation & deployment guide
```

## Running Locally

1. **Direct open**: Double-click `index.html` in your file explorer to open it in any modern browser.
2. **Optional local server**:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## What to Customize

1. **LinkedIn URL**: Search for `data-placeholder-link="linkedin"` in `index.html` (in the Hero and Contact sections) and replace `href="#"` with your LinkedIn profile URL.
2. **Project Links (`GitHub` & `Live Demo`)**: Open `js/main.js`, locate `PORTFOLIO_DATA.projects`, and replace `"#"` in `githubUrl` and `liveUrl` with your actual repository and deployment URLs.
3. **Resume PDF**: Replace `assets/resume.pdf` with your actual formatted PDF resume.
4. **Profile Photo**: Replace `assets/profile-placeholder.svg` with your own photo (e.g., `assets/profile.jpg`) and update the `src` attribute on `.profile-img` in `index.html`.
5. **Achievements & Certifications**: In `index.html`, search for `<!-- EDIT: replace with my real achievement -->` and `<!-- EDIT: replace with my real certification -->` and fill in your real awards, hackathons, and certificates.
6. **Contact Form (Formspree)**: Sign up at [Formspree](https://formspree.io/), create a form, and replace `YOUR_FORMSPREE_ID` in `index.html` (`<form id="contactForm" action="https://formspree.io/f/YOUR_FORMSPREE_ID" ...>`).

## Deploying

### GitHub Pages
1. Push the project folder contents to a GitHub repository (e.g., `swethaeswaran04.github.io` or a project repo).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.

### Netlify
1. Log in to [Netlify](https://www.netlify.com/) and select **Add new site → Deploy manually** (drag and drop the `Portfolio_SwethaE` folder), or connect your GitHub repository with an empty build command and publish directory `.`.
