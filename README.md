# Rohhan Wilbur Callejo — Portfolio

A responsive personal portfolio for an IT student and aspiring developer. It is built with HTML, CSS, and JavaScript so it is easy to run and maintain.

## Edit before publishing

1. Replace `YOUR-USERNAME` in `index.html`, `robots.txt`, and `sitemap.xml` with the final public URL.
2. Replace `assets/profile-placeholder.svg` with a real, optimized personal photo using the same filename, or update the `src` and alt text in `index.html`.
3. Add real project names, descriptions, technologies, repository URLs, and live demo URLs.
4. Replace the education placeholders with accurate school and program information.
5. Replace `your.email@example.com` and add real GitHub and LinkedIn URLs.
6. Configure a real form service such as Formspree if email submission is required.

## Run locally

No installation is required.

### VS Code

1. Open the `rohhan-portfolio` folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Test the site at the address shown by VS Code, usually `http://127.0.0.1:5500`.

## Deploy to GitHub Pages

1. Create a GitHub account and sign in.
2. Create a new public repository. A repository named `rohhan-portfolio` works well.
3. In a terminal inside the project folder, run:

```bash
git init
git add .
git commit -m "Create personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rohhan-portfolio.git
git push -u origin main
```

4. Open the repository on GitHub.
5. Select **Settings**, then **Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select `main` and `/ (root)`, then save.
8. Wait one or two minutes and refresh. GitHub Pages will show the public URL.

The URL will normally be:

```text
https://YOUR-USERNAME.github.io/rohhan-portfolio/
```

## Google Search Console

1. Open Google Search Console and sign in with a Google account.
2. Add the public website URL as a **URL-prefix** property.
3. Choose an available verification method, such as the HTML file or DNS method.
4. Complete verification.
5. Submit `https://YOUR-USERNAME.github.io/rohhan-portfolio/sitemap.xml` under **Sitemaps**.
6. Use **URL Inspection** to request indexing for the homepage.

Publishing a public URL does not guarantee immediate search visibility. Google must discover, crawl, and index the page. This can take time and is affected by content quality and technical setup.

## Educational tour showcase

The Cebu Educational Tour portfolio is displayed in the Projects and Tour sections. The PDF is stored in `assets/` and is available through both view and download buttons.

The preview images were created from the PDF pages. Replace them if you update the PDF.

## Contact form

The form currently validates input in the browser but does not send email. This is intentional. A real submission service must be configured before the form can receive messages. Never place private email passwords or server secrets in website JavaScript.
