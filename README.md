# Portfolio

Open index.html locally to preview the portfolio. It uses plain HTML and CSS.

## Add a post

1. Copy an existing article HTML file. You can keep new posts inside blog/, including homelab articles and writeups. Update the title and article content.
2. Add one entry near the top of assets/posts.js. Use the article path relative to the site root, such as blog/my-new-post.html.
3. Set category to 'homelab' for Blog and Homelab, or 'writeups' for Blog and Writeups. Use 'blog' for Blog only. The label is the text readers see above the title.
4. Commit the article, its images, and the updated assets/posts.js. The archives pick up the entry without changes to their HTML.

## Update your profile

- Add badge images to assets/certs/ and duplicate a credential list item inside credential-list in index.html. Use the issuer’s public verification link.
- Replace resume/resume.pdf to update the résumé download on the homepage.

## Publish

1. Create a GitHub repository named YOUR-USERNAME.github.io for a profile site, or use an existing project repository.
2. Commit this folder's contents to the root of the main branch. Include the empty .nojekyll file.
3. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, then select **main** and **/(root)** and save.
4. When the deployment completes, click **Visit site** in Pages settings.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
