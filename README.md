# MOSTEC GAMES website

A responsive static website and lightweight catalogue workflow built with plain HTML, CSS and JavaScript. No package installation, build step, database or server-side framework is required.

## Website files
- `index.html` — public studio website and game catalogue
- `styles.css` — responsive design
- `app.js` — catalogue rendering, search, filters and mobile navigation
- `games.js` — the game catalogue data (edit this to update games)
- `catalogue-manager.html` — local browser tool to add/remove entries and export a replacement `games.js`
- `assets/covers/` — optional game cover art
- `downloads/` — reserved for small downloadable builds if your host supports them

## Preview
For the most reliable preview, upload the folder to a static host or run a simple local web server. Opening `index.html` directly may work in most browsers, but some browser security settings can affect local assets. Google Fonts are optional; fallback fonts are included.

## Add a game
1. Open `catalogue-manager.html` in your browser.
2. Enter the title, genre, status, platform, version, size, description and optional cover URL.
3. For an **Available** game, provide a working HTTPS download URL. The manager will not let you mark it available without one.
4. Click **Export Updated games.js**.
5. Replace the existing `games.js` in the website folder with the downloaded file.
6. Upload the updated website folder to your hosting provider.

The catalogue manager is a local file generator only. It does not log into your hosting provider, upload builds, or publish changes automatically. It is not a secure admin dashboard and must not be treated as one.

## Uploading game builds
- Build and test the game for the platform you advertise.
- Use a trusted hosting provider for the game file. Large builds are usually better stored separately from the website (for example, a file host/CDN or release hosting service).
- Copy the public HTTPS download URL into the game's `downloadUrl` field using the catalogue manager.
- Add accurate platform, version, size, release date and system requirements.
- Test the download link on another device/browser before announcing the release.
- Keep old versions and backups somewhere safe. Never publish private source code, passwords, signing keys or personal information.

## Game catalogue fields
Each entry in `games.js` supports: `id`, `title`, `genre`, `status` (`upcoming` or `available`), `platform`, `version`, `size`, `description`, `cover`, `downloadUrl`, `releaseDate`, `requirements`, and `notes`.

The website only displays a working download button when a game is marked `available` and has a valid HTTP(S) download URL. The three starter projects remain clearly marked as upcoming concepts.

## Hosting
This is a static site and can be hosted on GitHub Pages, Cloudflare Pages or another static host. No backend is included. A real password-protected online admin panel, user accounts, analytics, payments or automatic upload pipeline would require a separate backend/service and secure configuration.

## Contact details
- Instagram: https://www.instagram.com/mostecgames/
- Email: venturesmostec@gmail.com


## BANO 3D online beta
- Play route: `games/bano/index.html`
- The game uses PeerJS public cloud signalling and WebRTC data connections for peer-to-peer play. It does not require a custom MOSTEC server for this beta.
- Both players need internet access and a modern browser with WebGL/WebRTC. Some networks or NAT/firewall settings may block peer connections.
- The host creates a five-digit private room code; the second player joins with that code. Host is Player One; joiner is Player Two.
- This is a beta implementation. Test on two separate devices and networks before advertising it as a stable public multiplayer release.
- Upload the entire `mostec-games` folder to the existing static website host, preserving the `games/bano/` directory. Do not upload hosting passwords or account credentials into the site files.


## BANO 3D v0.8 mobile + chat beta
- BANO is designed to fit modern mobile and desktop browser screens. Touch input uses pointer events; test on real Android/iOS devices before public launch.
- The lobby asks for a nickname and rule acceptance before a player can create/join a room or start local play.
- In-room chat uses the existing PeerJS/WebRTC connection and includes a mute toggle plus basic blocking of phone-number-like strings, email addresses and links. This is not full moderation or a secure chat service.
- Do not invite children to share personal details. Before public launch, add robust moderation/reporting, rate limits, room expiry and a privacy review.
- Use HTTPS hosting. The game still loads Three.js and PeerJS from external CDNs and requires internet access.
