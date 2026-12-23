# Venkata Guru Sai – Portfolio Website

A fast, static portfolio website. No build tools, no frameworks, no installs.

## Folder structure

```
portfolio/
├── index.html        Page content (all your text lives here)
├── css/style.css     All styling, colors and layout
├── js/main.js        Animations and interactions
├── images/photo.jpg  Your photo
└── README.md         This file
```

`index-standalone.html` (next to this folder in the zip) is the same site in a single
file with the CSS, JavaScript and photo built in. Use it if you want just one file.

## Run it on your computer

1. Unzip the download.
2. Open the `portfolio` folder and double-click `index.html`.
   It opens in Chrome, Edge or Firefox.

Stay online the first time so the page can load its Google Fonts.

## Edit it

- **Text, projects, certifications, contact details:** open `index.html` in VS Code
  or Notepad, change the text, save, and refresh the browser.
- **Colors:** open `css/style.css` and edit the values at the top, under `:root`
  (`--amber`, `--coral`, `--mint`, `--bg`).
- **Photo:** replace `images/photo.jpg` with another image, keeping the same file name.
  A portrait with your face in the upper half works best (4:5 ratio looks ideal).
- **Roles that type out in the hero:** edit the `roles` list in `js/main.js`.
- **Add a GitHub link:** in the Projects section, add a link such as
  `<a class="btn ghost" href="https://github.com/yourname/project">View code</a>`.

## Put it online for free

### Netlify Drop (about 1 minute)
1. Go to https://app.netlify.com/drop
2. Drag the whole `portfolio` folder onto the page.
3. You get a live link immediately.

### GitHub Pages
1. Create a free account at https://github.com and click **New repository**.
2. Name it `yourusername.github.io` and make it Public.
3. Upload everything inside the `portfolio` folder (keep the folders `css`, `js`, `images`).
4. Open **Settings → Pages**, choose the main branch, and save.
5. After a minute your site is live at `https://yourusername.github.io`.

## Notes

- Everything on the page comes from the resume. Update it as you learn and build more.
- Animations switch off automatically for visitors who enabled "reduce motion" on their device.
