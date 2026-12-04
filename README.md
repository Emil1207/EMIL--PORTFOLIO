# EMIL RICHARD — Portfolio

A static, multi-page portfolio for **Emil Richard**. It uses only HTML, CSS, and JavaScript, so it can be edited in any code editor and deployed to Vercel without installing anything.

## Pages

- `index.html` — Home
- `projects.html` — Projects overview
- `projects/maison-noir.html` — MAISON NOIR case study
- `projects/aurelia-estates.html` — Aurelia Estates case study
- `projects/atelier-vela.html` — Atelier Vela case study
- `about.html`, `services.html`, `contact.html`
- `404.html` — custom not-found page

## Run it on your computer

The simplest option is to open `index.html` in a browser. For the most reliable preview, open this folder in VS Code and use the **Live Server** extension.

## Deploy to Vercel

1. Create a new GitHub repository and upload this entire folder.
2. In [Vercel](https://vercel.com/new), choose **Add New → Project**.
3. Import the repository.
4. Keep the framework preset as **Other**. No build command or output directory is needed.
5. Click **Deploy**.

Vercel will serve `index.html` automatically and use `404.html` for missing pages.

## Important: add the two live demo links

The MAISON NOIR case study includes the confirmed live link:

`https://maison-noirs.vercel.app`

The Aurelia Estates and Atelier Vela live URLs were not available when this portfolio was created. They are intentionally shown as **“Live demo URL needed”** rather than guessed.

When you have them, open these files and replace the disabled live-demo button with a normal link like the MAISON NOIR one:

- `projects/aurelia-estates.html`
- `projects/atelier-vela.html`

## Easy edits

- Main colors and global styling: `styles.css` (the variables at the top are the safest place to start).
- Menu and page copy: edit the relevant `.html` file.
- Email address: search for `emilrichard252@gmail.com`.
- GitHub profile: search for `Emil1207-gt`.
- Contact form: it deliberately opens the visitor’s email app with a prepared message. It does **not** store or send data from the website. To receive form submissions directly later, connect a real form service or backend.

## Content note

MAISON NOIR, Aurelia Estates, and Atelier Vela are self-initiated portfolio demos. Their brands, content, products, listings, and interactions are fictional or presentation-only.
