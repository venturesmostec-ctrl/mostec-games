BANO 3D — MOSTEC GAMES — MOBILE + CHAT BETA 0.8

FEATURES
- Responsive browser layout for desktop and mobile screens.
- Touch/pointer aiming: drag a marble backwards and release.
- Player username required before entering; nickname guidance shown.
- Rules displayed and must be accepted before play.
- Create/join private room with five-digit room code using PeerJS/WebRTC.
- In-match text chat over the same peer connection.
- Mute chat control. Basic client-side blocking of phone-number-like strings, email addresses and URLs.
- Two marbles per player; first to pocket both wins.

TESTING / DEPLOYMENT
- Serve over HTTPS (e.g. Cloudflare Pages) for normal public deployment.
- Three.js and PeerJS load from public CDNs; internet is required.
- Multiplayer depends on PeerJS public signalling and WebRTC/NAT conditions; not guaranteed on every network.
- This is a beta, not a moderated public chat service. Chat is not stored by this page, but peer-to-peer traffic may traverse third-party signalling/relay infrastructure. Do not share personal information.
- Test with two devices (one phone and one PC) on separate connections before public release.
- For production, add a managed backend, abuse reporting/moderation, rate limits, room expiry, server-authoritative game state and privacy review.

CONTROLS
Touch or mouse: select your marble, drag backwards to aim, release to flick.

Created by MOSTEC GAMES.
