# Publishing to GitHub

## 1. Before you push
- [ ] Replace `<your-username>` in README.md.
- [ ] Add real screenshots to `docs/images/` (see its README).
- [ ] Confirm no secrets or recordings are in the folder (`.gitignore` blocks common types).
- [ ] Skim every doc for claims that are not true yet.

## 2. Create and push
```bash
cd focusear
git init
git add .
git commit -m "FocusEar: idea, interactive prototype and documentation"
git branch -M main
# create an empty PUBLIC repo named focusear on github.com first, then:
git remote add origin https://github.com/<your-username>/focusear.git
git push -u origin main
```

## 3. Make it public
GitHub repo > Settings > General > Danger Zone > Change visibility > Public (or create it public from the start).

## 4. Host the prototype (GitHub Pages)
Settings > Pages > Source: Deploy from a branch > Branch `main`, folder `/ (root)` > Save. After a minute the site is at `https://<your-username>.github.io/focusear/`. Camera and microphone work there because it is served over https.

## 5. Verify like a judge
- [ ] Open the repo URL in a private/incognito window while logged out: it loads.
- [ ] Open the Pages URL: the prototype loads; the camera prompt appears only after pressing Start.
- [ ] README renders, links to docs work.

## 6. Paste into the submission form
Use the repo URL (or the Pages URL if the form wants a live link). Do not paste a link you have not verified.
