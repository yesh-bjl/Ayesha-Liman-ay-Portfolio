# Ayesha Liman-ay — Portfolio

A static website: plain HTML, CSS and JavaScript. There's no build step, so you upload it as it is.

## Structure
```
index.html            Cover + contents + contact
about.html            About page
work/*.html           One page per project (10)
assets/css/style.css  All styling
assets/js/main.js     Carousels + video autoplay
assets/fonts/         Fonts (self-hosted)
assets/media/<project>/  Images (.webp) and videos (.mp4)
```

## Editing text
Each project page is in `work/`. Open it and edit the text under **Overview** and **Thought process**, plus the Client / Year / Role / Tools list on the right. It's all plain text between HTML tags.

## Deploy on Render (via GitHub)
1. Create a new GitHub repository and upload everything in this folder. Keep the folder structure, and put `index.html` at the top level of the repo.
2. In Render, choose **New → Static Site** and connect the repository.
3. Settings:
   - **Build Command:** leave empty
   - **Publish Directory:** `.`
4. Click Deploy. To connect your domain, go to **Settings → Custom Domains** and follow Render's DNS instructions.

GitHub's web uploader accepts up to 100 files per drag-and-drop. If yours complains, upload the `assets/media` folders a few at a time, or use GitHub Desktop.
