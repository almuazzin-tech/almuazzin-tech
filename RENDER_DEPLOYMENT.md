# Deploy Almuazzin Tech to Render Static Sites

This folder is a plain static website. No Python, Flask, Node.js, npm, database, or build command is required.

## Render configuration

1. Push the repository to GitHub.
2. In Render, select **New → Static Site**.
3. Connect the GitHub repository and select the deployment branch (usually `main`).
4. Set **Root Directory** to `frontend-static` if this folder is inside a larger repository.
5. Leave **Build Command** empty.
6. Set **Publish Directory** to `.`.
7. Create the Static Site.
8. Keep automatic deploys enabled so pushes to the connected branch publish updates.

Do not create a Web Service. The service type must be **Static Site**.

## Routing

The `_redirects` file rewrites page paths to `index.html` so the existing client-side router can handle `/services`, `/projects`, `/founder`, and other routes. Render Static Sites support redirect/rewrite rules in this file.

## Custom domain and SEO

After deployment, replace `YOUR-RENDER-SITE.onrender.com` in `robots.txt` and `sitemap.xml` with the actual Render hostname or your custom domain. Also set `websiteUrl` in `js/site-config.js`.

## Updating the website

Edit files locally, test, commit, and push to the connected GitHub branch. Render automatically deploys the update.
