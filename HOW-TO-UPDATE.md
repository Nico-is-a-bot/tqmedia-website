# TQ Media website: how to update it

The site is plain HTML, CSS and JavaScript. No build tools needed. Open any file in a text editor (VS Code is good), save, and upload the folder again.

## Add new work
1. Export two copies of each photo from Lightroom:
   - full size, about 2000 px wide, e.g. `takapuna-lounge.jpg`
   - small, about 900 px wide, e.g. `takapuna-lounge-sm.jpg`
2. Put both in `images/work/`.
3. Open `js/work-data.js`, copy one block, paste it at the top of the list and change the details.
   - `type` sets the filter buttons on the Our work page (Interiors, Exteriors, Aerial, Video, Events).
   - `featured: true` also puts it on the home page. The first featured one shows biggest.
4. Videos: upload to YouTube, click Share > Embed, copy the link inside `src="..."` and add a block with `video:` instead of `image:` (there's an example at the top of the file).

## Add your team photos
Save them as `images/team/owen.jpg` and `images/team/nico.jpg` (portrait, about 800 x 1000 px). In `about.html`, find the two `<span aria-hidden="true">OT</span>` / `NQ` lines and replace each with the `<img ...>` line in the comment just before it. Then delete the "Team photos coming soon" line.

## Make the contact form email you directly
Right now the form opens the visitor's email app with the enquiry filled in. To get enquiries straight to your inbox:
1. Sign up free at formspree.io with tqmedia.nz@gmail.com and create a form.
2. Copy the form endpoint (https://formspree.io/f/xxxxxxx).
3. Paste it into `FORM_ENDPOINT = ""` at the top of `js/main.js`.

## Change prices
Prices are in `pricing.html` and the package cards in `index.html`. Search for the old price and replace it in both. Also update the package options in `contact.html`.

## Put it online at tqmedia.co.nz
Easiest free option: Netlify (drag this whole folder onto app.netlify.com/drop), or GitHub Pages. Then point the tqmedia.co.nz domain at it from your domain provider's DNS settings.

## Add a showreel video behind the home page headline
Export a short muted clip (10 to 30 seconds, 1920 wide, under about 15 MB) as an mp4, put it in `images/`, then open `js/work-data.js` and set `window.TQ_HERO_VIDEO = "images/showreel.mp4";`. Leave it as "" to show the photo.
