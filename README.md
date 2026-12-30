# Personal Brand Website

A responsive ten-page personal website built with HTML, CSS, and JavaScript.

## Pages

- Home
- About
- Skills
- Projects
- Education
- Experience
- Services
- Blog
- Contact
- FAQ

## Project Structure

```text
personal-brand-website/
├── index.html
├── pages/
│   ├── about.html
│   ├── skills.html
│   ├── projects.html
│   ├── education.html
│   ├── experience.html
│   ├── services.html
│   ├── blog.html
│   ├── contact.html
│   ├── faq.html
│   ├── privacePolicy.html
│   └── terms_of_service.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpeg
    ├── projects/
    └── other-images/
```

## Run the Website Locally

### Option 1: Use Python

1. Open a terminal in the project folder.
2. Run:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

### Option 2: Use VS Code

1. Install the Live Server extension.
2. Open `index.html`.
3. Choose **Open with Live Server**.

## Before Publishing

- Replace placeholder email, GitHub, and LinkedIn links.
- Replace sample education and experience details with verified information.
- Add real project screenshots to `images/projects/`.
- Add real project repository links.
- Compress any added images before publishing.
- Connect the contact form to a secure form service or server before collecting live messages.

## Upload to GitHub

If Git is installed, open a terminal in the project folder and run:

```bash
git init
git add .
git commit -m "Create personal brand website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your repository address.

## Host Online

Recommended beginner options:

- GitHub Pages
- Netlify
- Vercel

For GitHub Pages:

1. Push the project to GitHub.
2. Open the repository **Settings**.
3. Open **Pages**.
4. Select the `main` branch and `/ (root)` folder.
5. Save and wait for GitHub to publish the site.

Always use HTTPS when the website is hosted.