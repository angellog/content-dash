# Bix 3D

Three.js scenes for the Bix mascot.

| Scene | Output |
|---|---|
| `bix.html` | Bix standing and waving: `public/brand/mascot/bix-3d.jpg` (1080×1350, cream) and `bix-3d-transparent.png` (cutout) |
| `post-card.html` | Parked idea: Bix bursting out of a `feetbitstores` post card. Not published. |

Re-render (needs Node and Playwright with Chromium):

```bash
cd design/bix-3d
npm init -y && npm install three@0.169.0 playwright
SCENE=bix.html node shoot.js bix-3d.png 1080 1350
SCENE=bix.html Q='&bg=none' node shoot.js bix-3d-transparent.png 1080 1350
```

`shoot.js` serves this folder on a local port, loads the scene, waits for the
frame and screenshots it. `Q='&bg=none'` renders a transparent background.
