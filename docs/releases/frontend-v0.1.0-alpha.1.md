# Odyssey v0.1.0-alpha.1

The first alpha of the Odyssey website. The core experience is in place and live, but several sections are still to be built. Expect missing pages and rough edges.

**Live site:** `https://odyssey.batchelornz.com`
**Requires:** Odyssey API `v0.1.0-beta.1`

## Highlights

### A new look
A visual theme inspired by the Time-Life *Voyage Through the Universe* books:
- Slate cloth backgrounds with a scatter of stars
- Embossed series lines and widely spaced metallic foil titles in gold, teal and copper
- Space imagery presented as inset plates with an angled shadow
- Self-hosted Geist Mono Nerd Font, including space icons
- A new gold "ØDYSSEY" wordmark and matching "Ø" tab icon

### Pages
- **Home:** a book-cover style introduction, a Carl Sagan quote and a welcome section
- **About:** mission and history cards, and a grid linking to every section of the site
- **Constellations and Galaxies:** each laid out like a volume, with a cover, an introduction and a searchable, sortable catalogue of entry cards
- **Constellation and galaxy detail pages:** each record's attributes, image and raw API response. Super admins can edit attributes, link a galaxy to its constellation and upload an image.
- **Login and logout**

### Navigation
- A slimmer nav bar that turns translucent on scroll
- A dropdown menu showing the signed-in user, with login and logout

### Reliability
- API requests retry while the backend wakes from sleep, instead of reporting the server as offline
- Failed API calls are logged to Cloudflare Workers Observability
- Clearer "starting up" and "not found" messages

### Accessibility
- Animations respect the "reduce motion" setting
- Layouts adapt to phone widths without horizontal scrolling

### Deployment
- Runs as a Cloudflare Worker on `odyssey.batchelornz.com`, deployed automatically from `main`

## Known issues
- **Sections not built yet:** Planets, Satellites, Comets, Asteroids, Meteorites and Meteor Showers have empty pages.
- **"The Interstellar"** in the menu links to a page that doesn't exist yet.
- **Star detail pages are broken.** The page refers to galaxy data, and its save action updates galaxies instead of stars.
- **Registration isn't wired up.** The Register button on the login page submits the login form.
- **Footer:** "Terms" and "Privacy" are not yet pages.
- **About page typos:** "publically", "fufil" and "child-hood".
- **Uploaded images may disappear** when the backend restarts (see the API release notes).
- **No automated frontend tests yet.**

## Road to beta
Beta (`v0.1.0-beta.1`) will follow once:
1. All six remaining sections are built
2. Star detail pages are fixed
3. "The Interstellar" is built or removed from the menu
4. Registration works, or the button is removed
5. Terms and Privacy pages exist
6. Basic frontend tests are in place
