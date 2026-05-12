# Portfolio Website — Sudhanshu Kumar

A modern, responsive portfolio website built with vanilla HTML, CSS, and JavaScript. Showcases expertise in AI engineering, agent architecture, speech engineering, and automation.

## ✨ Features

- **Responsive Design** — Works seamlessly across desktop, tablet, and mobile
- **Dark Theme** — Clean, modern aesthetic with purple accent colors
- **Typing Effect** — Animated role rotation in the hero section
- **Scroll Animations** — Fade-in reveals and active nav tracking on scroll
- **Animated Stats** — Counter animation for years of experience, projects, clients
- **Skill Bars** — Animated progress bars for each technology/domain
- **Project Showcase** — Hover overlays with live demo and source code links
- **Contact Form** — Client-side validation with simulated submission
- **Mobile Navigation** — Hamburger menu for small screens

## 🚀 Tech Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Structure & semantics |
| CSS3 | Styling, animations, responsive layout |
| JavaScript | Interactivity & DOM manipulation |
| Font Awesome | Icons |
| Google Fonts (Inter) | Typography |
| Unsplash | Placeholder images |

## 📂 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styles & responsive breakpoints
├── script.js           # JavaScript interactivity
└── README.md           # Project documentation
```

## 🛠️ Sections

1. **Hero** — Profile image, name, role typing effect, social links, CTA buttons
2. **About** — Bio, experience highlights, animated stats, CV download
3. **Skills** — 8 skill cards with animated progress bars (AI Agents, Speech Engineering, ML, Automation, Python, Cloud, Data Engineering, NLP/LLMs)
4. **Projects** — 3 featured project cards with hover overlays and tech tags
5. **Contact** — Contact info, social links, form with validation
6. **Footer** — Copyright and legal links

## 📱 Responsive Breakpoints

| Breakpoint | Target Devices |
|-----------|---------------|
| ≤ 992px | Small desktop / tablet landscape |
| ≤ 768px | Tablet portrait / large phones |
| ≤ 480px | Small phones |

## 🔧 Customization

1. **Personal Info** — Update name, bio, stats in `index.html`
2. **Projects** — Replace project cards, images, tags, and links in `index.html`
3. **Skills** — Edit skill cards and `data-percent` values in `index.html`
4. **Social Links** — Update `href` attributes on social icons
5. **Colors** — Modify CSS variables in `:root` in `styles.css`
6. **Typing Roles** — Edit the `roles` array in `script.js`
7. **Images** — Replace Unsplash URLs with your own images

## ▶️ Getting Started

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git

# Navigate to the project folder
cd portfolio

# Open in browser (Windows)
start index.html

# Open in browser (macOS)
open index.html

# Open in browser (Linux)
xdg-open index.html
```

No build tools or dependencies required — just a browser.

## 📄 License

MIT License — feel free to use this project as a template for your own portfolio.