# Block Party Fund · Field Report Nº 01

This is a single-page editorial case study of the Utopias Block Party Fund, Cohort 1 (Los Angeles, Oct–Nov 2026), written with the hosts.

The site is plain HTML, CSS and JavaScript. There is no build step and no framework. To preview it, open `index.html` in a browser, or serve the folder with `python3 -m http.server`.

**Current draft:** 1 · assets `?v=1`

## What's where

| File | What it holds |
|---|---|
| `index.html` | All page content, in order: masthead, hero, by the numbers, chapters 01–06, field notes, specimen plate, get involved, credits, footer. Each section starts with a short comment. |
| `translations.js` | Every interface and editorial string in English and Spanish. Keys match the `data-i18n` attributes in the HTML. |
| `style.css` | All styles, in the same order as the page. Colors and fonts are at the top under `:root`. |
| `main.js` | Language toggle, title word-split, motion switch and reveals, carousel, Instagram click-to-play, photo window, and the draft review notes. |
| `fonts/` | Self-hosted Archivo (variable width), Instrument Serif and IBM Plex Mono. |
| `Images/photos/` | Host photos at 700, 1200 and 2000 px wide. Faces are covered or blurred, and addresses and phone numbers are blacked out, inside the image files themselves. |
| `Images/cutouts/` | Objects cut out of host photos for the "Found at the parties" plate. |
| `Images/objects/` | Party-favor cut-outs and hosting-kit ovals from the original campaign. |
| `Images/campaign/` | The nine launch carousel posts. |
| `Images/drawings/` | Hand-drawn speakers and music clouds. |
| `Block-Party-Fund-one-pager.pdf` | The press one-pager, linked from "Cover". |

## How to change things

- **Text:** edit the English in `index.html` and the same key in `translations.js` (both `en` and `es`). The English lives in the HTML so the page reads fine without JavaScript.
- **A host's field note:** each one is an `<article class="note">` in `index.html`. The host's words go in the `<blockquote>`, the Spanish translation goes in `<div class="translation">`, and the date, format and place go in the `nN.*` keys in `translations.js`. Replace the `[Field note to come…]` placeholder with a `<blockquote lang="en">`.
- **Photos:** export the 700, 1200 and 2000 px versions as progressive JPEG at about quality 80, and add them to `Images/photos/` as `name-700.jpg` and so on. Copy the `<li class="ph">` pattern, which includes the alt text, the caption and a `data-full` link for the photo window. **Before adding any photo, cover prominent faces and any addresses, phone numbers or license plates in the file itself.**
- **Instagram videos:** set the post ID in `data-ig` on each `<li class="vid">`. Nothing loads from Instagram until the visitor presses Play.
- **After any CSS or JS change:** bump `?v=N` on the `style.css`, `translations.js`, `main.js` and `favicon.png` links in `index.html`, and update the draft number above.

## Faces and privacy

- **Prominent faces:** covered with a party-favor "sticker" (a donut, balloon, playing cards, a soccer ball or maracas) and blurred underneath.
- **Small background faces:** blurred.
- **Yajaira's photos:** every face is blurred, at her request.
- **Not used:** close-up selfies (Beatrice, Jonathon, Zac's group selfie and Marina's portrait).
- **Blacked out:** Erin's phone number and location, the addresses on Zac's and Lidia's flyers, Beatrice's location and RSVP code, and Atom's QR code.
- **Kept off the repo:** the original photos. They stay in Drive under Block Party Fund > Cohort 1 Documentation.

## Accessibility notes

- **Structure:** one `h1`, headings in order, landmarks, and a skip link. `lang` is set on the page and on hosts' original-language text.
- **Motion:** turned off automatically when the device asks for reduced motion. The on-site "Reduce motion" switch (in the masthead and footer) is remembered, and it also stops the gentle bobbing of the hero objects.
- **Titles:** they rise word by word. Screen readers hear the whole title once.
- **Photo window:** opens with Enter, steps with ←/→ or a swipe, closes with Escape, and returns focus to the photo you opened.
- **Carousel:** scrolls by touch, trackpad or keyboard (focus the strip, then use the arrow keys), or with the Previous/Next buttons.
- **Tested:** no horizontal overflow at 320–1920 px in both languages, and no console errors.

## Draft 1 notes

- **Hosts' words:** kept exactly as written. Flagged typos: "Utopia World", "Comida y convivió", "…facilitation are other activities…", "Id", "ppl".
- **Placeholders:** six field notes (Beatrice, Zac, Atom, Marina, Pedro, Jonathon); neighborhoods for Yajaira, Lidia, Erin and Zac; dates for Marina, Pedro and Jonathon; total attendance; and the 2027 goal in chapter 06.
- **Spanish:** translated by Claude and needs a translator's review. Gender-inclusive wording is used where it reads naturally.

## Before launch

- Remove the "Draft 1 · Review notes" pill and dialog (marked in `index.html`, `style.css` and `main.js`).
- Remove the `.placeholder` and `.confirm` marks once the content is final.
- Set the real Instagram and newsletter links (marked `data-todo` in the footer).
- Add an Open Graph image (1200×630) and the live URL.
- Get a translator's review of the Spanish.
- Run an axe or Lighthouse pass and check all links.
