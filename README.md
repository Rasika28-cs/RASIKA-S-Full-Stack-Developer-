# 🚀 Alex Morgan — Developer Portfolio

A clean, modern, fully responsive portfolio website built with **pure HTML, CSS & JavaScript** — zero frameworks, zero backend, 100% GitHub Pages ready.

---

## 📁 Project Structure

```
portfolio/
├── index.html      ← Main page (all sections)
├── style.css       ← All styles + dark/light themes + animations
├── script.js       ← Interactivity, typewriter, scroll reveal, etc.
└── README.md       ← You're reading this
```

---

## ✨ Features

- **Dark / Light theme toggle** (preference saved in localStorage)
- **Typing animation** cycling through dev titles
- **Scroll-reveal animations** using IntersectionObserver
- **Animated skill bars** that fill on scroll
- **Skill category filter** (Frontend / Backend / Tools)
- **Project cards with 3D tilt** effect on hover
- **Sticky navbar** with active section highlighting
- **Mobile-responsive** hamburger menu
- **Custom cursor** with ring follow effect (desktop)
- **Contact form** with validation + simulated submit
- **Back-to-top button**

---

## 🌐 How to Deploy on GitHub Pages (Free Hosting)

### Step 1 — Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in (or sign up — it's free).
2. Click the **"+"** button in the top-right → **"New repository"**.
3. Name it exactly: `your-username.github.io`
   - Replace `your-username` with your actual GitHub username.
   - Example: if your username is `alexmorgan`, name it `alexmorgan.github.io`
4. Set it to **Public**.
5. Click **"Create repository"**.

---

### Step 2 — Upload Your Portfolio Files

**Option A — Using the GitHub Web Interface (No command line needed):**

1. Open your new repository on GitHub.
2. Click **"uploading an existing file"** or drag and drop.
3. Upload these files:
   - `index.html`
   - `style.css`
   - `script.js`
4. Scroll down, add a commit message like `"Initial portfolio upload"`.
5. Click **"Commit changes"**.

**Option B — Using Git (Command Line):**

```bash
# 1. Clone your new empty repo
git clone https://github.com/your-username/your-username.github.io

# 2. Copy portfolio files into the folder
cp index.html style.css script.js your-username.github.io/

# 3. Navigate into the folder
cd your-username.github.io

# 4. Commit and push
git add .
git commit -m "Initial portfolio upload"
git push origin main
```

---

### Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub.
2. Click **"Settings"** (top tab).
3. Scroll down to the **"Pages"** section in the left sidebar.
4. Under **"Source"**, select **"Deploy from a branch"**.
5. Choose branch: **`main`** (or `master`) → folder: **`/ (root)`**.
6. Click **"Save"**.

---

### Step 4 — Get Your Free Link! 🎉

After 1–3 minutes, your portfolio will be live at:

```
https://your-username.github.io
```

GitHub will show you the URL in the Pages settings once it's deployed.

> **Tip:** Any time you push new changes to the `main` branch, GitHub Pages automatically re-deploys within ~1 minute.

---

## ✏️ Customization Checklist

Open `index.html` and find/replace:

| Placeholder | Replace With |
|---|---|
| `Alex Morgan` | Your full name |
| `alex@devportfolio.io` | Your email |
| `San Francisco, CA` | Your location |
| `github.com/alexmorgan` | Your GitHub profile URL |
| `linkedin.com/in/alexmorgan` | Your LinkedIn URL |
| Project titles & descriptions | Your real projects |
| Work & education entries | Your real experience |

Open `style.css` to change:

| Variable | Default | What it controls |
|---|---|---|
| `--accent` | `#00d4aa` (teal) | Primary accent color |
| `--accent-2` | `#f5a623` (amber) | Secondary accent |
| `--font-display` | Syne | Display headings |

---

## 📄 License

MIT — use it freely, customize it, make it yours!
