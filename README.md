# sonder — music for the in-between

A clean, responsive music discovery/player UI built with plain HTML, CSS and JavaScript. No build step, framework, database, or paid hosting required.

## Publish free with GitHub Pages

1. Sign in at [GitHub](https://github.com/) (create a free account if needed).
2. Click **New repository**. Name it `sonder-music` and set it to **Public**.
3. Create the repository.
4. Click **Add file → Upload files**.
5. Upload `index.html`, `style.css`, `script.js`, and this `README.md` from this folder. Keep all three website files in the repository root (not inside another folder).
6. Click **Commit changes**.
7. Open **Settings → Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select branch **main** and folder **/(root)**, then click **Save**.
10. Wait a minute or two. GitHub will show your public website address in the Pages section. It will look like `https://YOUR-USERNAME.github.io/sonder-music/`.

## Add your own music

Open `script.js` and edit the `tracks` array. Each track has `title`, `artist`, `mood`, `time`, `symbol`, `colors`, and `url`. Replace each `url` with a direct audio URL that you own or are licensed to stream (for example, an MP3 hosted by you or a royalty-free music provider that permits embedding). The included SoundHelix URLs are demo/sample tracks and are not a full commercial catalogue.

## Notes

- This is a static front-end website. GitHub Pages hosts the files; it does not provide a music catalogue, user accounts, uploads, or a streaming backend.
- Search, mood filtering, play/pause, next/previous, shuffle, repeat, seek, volume, and liked-track UI are included.
- Playlist creation is a local UI demo and does not persist after refreshing the page.
