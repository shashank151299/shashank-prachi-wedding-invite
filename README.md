# Shashank Prachi Wedding Invite

Create a single-file interactive wedding invitation website (HTML artifact) made for mobile phones. Use the wedding details from the images i have attached.

PHOTOS:
use general wedding animated images of bride and groom.

MUSIC:
Use soft indian music in the background, related to wedding.

DESIGN & FLOW (in this order):
1. Opening: a 3D emerald lacquer box with a carved ivory jaali lid and a gold Ganesh ji emblem, on a white-marble background with blurred jasmine and roses in front and behind (parallax). Show a small loader (a gold star pattern drawing itself) until all images, fonts and music are loaded, then show "Tap the box to open". On tap: the jaali lid lifts open in 3D and light pours through its pattern, the camera zooms into the first page, jasmine and rose petals fall, music fades in.

2. First page (exactly one phone screen high, centred, never cut): a gold Ganesh ji medallion inside an eight-point star, "Together with their families", groom's name typed letter by letter with a soft blur-in, "Son of …", "&", bride's name typed, "Daughter of …", the invite line, then an animated scroll-down arrow.

3. Save the Date, pull to reveal: a gold rod with a rolled ivory scroll and a hanging emerald tassel, with an animated finger showing how to pull it. Dragging or tapping the tassel unrolls the scroll to reveal the date with Ganesh ji, jasmine corners and a gold arabesque border, then a petal and gold-dust burst. Below it: a one-line live countdown (days · hrs · min · sec) and an "Add to calendar" button.

4. Wedding Festivities: a swipeable 3D card carousel of arch-topped marble cards with emerald edges (big centre card, neighbours blurred, loops, one card per swipe). Each card: a blurred illustrated scene for that function in Mughal garden style (marigolds for Haldi, mehendi hands, dancers for Sangeet, mandap and fire for Pheras), a small animated icon, day, time, place, and a dress-code row with a colour swatch.

5. Our Story: a swipeable 3D photo carousel of photos inside gold Mughal arches, with captions and dots.

6. Grand Reception: a deep emerald card with gold text, sparkles and white roses blooming in two corners.

7. Location: an illustrated map card in arabesque line art, with the route tracing itself to a lantern-shaped pin; tapping it opens my Google Maps link. Buttons: "Get directions" and "Copy address".

8. Closing: Ganesh ji, "We can't wait to celebrate with you", family names, lanterns glowing softly.

STYLE

White marble and ivory with emerald (#0b5d4b), antique gold (#b8892f) and dusty rose (#d8a7a0). Cormorant Garamond for names and headings, Lato for small text (easy to read). One continuous page with no hard section lines. Jasmine sprays and white roses fixed at the screen corners and edges that bloom, sway and move with scroll (parallax). Hanging brass lanterns at the top that swing on scroll. Text appears with a soft blur-in.

PERFORMANCE

Must run smoothly on Android and iPhone, even with battery saver on. Render flowers and clip-art to images once, preload everything behind the loader, animate only transform and opacity, pause off-screen animations, never animate blur on large areas, and keep animations on even if the phone reports reduced motion..

and also generate mp4 file of this animation separately.

*NOTE: any question please ask beafore hand all togather.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://shashank-prachi-wedding-invite.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/79475cea-483a-440d-88eb-3d91a816b3e2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
