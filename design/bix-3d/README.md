# Bix 3D scene

Three.js scene that renders Bix bursting out of a `feetbitstores` post card.
Outputs live in `public/brand/mascot/bix-3d-feed.jpg` (1080×1350) and
`public/brand/mascot/bix-3d-story.jpg` (1080×1920).

Re-render (needs Node and Playwright with Chromium):

```bash
cd design/bix-3d
npm init -y && npm install three@0.169.0 playwright
node shoot.js bix3d-feed.png 1080 1350
node shoot.js bix3d-story.png 1080 1920
```

`shoot.js` serves this folder on a local port, loads `scene.html`, waits for
the frame and screenshots it. Edit the pose, colours or card text in
`scene.html` (handle, Follow button and icons are drawn on canvas textures).
