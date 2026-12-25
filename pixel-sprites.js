// Original Retro Pixel Art Sprite & Icon Engine
// Palette: Cozy Indie Office
// Sky #87C9E8 | Cream #FFF3D6 | Wood #B77B50 | Plant #76AA68
// Ink #382D32 | Sun #FFD45A | Coral #EF715E | Lavender #A595D9

window.PixelArt = (() => {
  const PAL = {
    ink: "#382D32",
    inkSoft: "#594A51",
    sky: "#87C9E8",
    skyLight: "#BFE6F7",
    skyDeep: "#5BA9D6",
    cream: "#FFF3D6",
    creamMid: "#F2DFB6",
    creamDark: "#DCC294",
    wood: "#B77B50",
    woodLight: "#D69F71",
    woodDark: "#8A5634",
    woodDeep: "#633A22",
    floorA: "#E7D6B7",
    floorB: "#DFCAA6",
    floorLine: "#CBB088",
    wall: "#F9EED7",
    wallShade: "#E7D4B3",
    plant: "#76AA68",
    plantLight: "#9CD189",
    plantDark: "#4B7841",
    sun: "#FFD45A",
    sunLight: "#FFF09C",
    sunDark: "#D69B2B",
    coral: "#EF715E",
    coralLight: "#F8A396",
    coralDark: "#BE4939",
    purple: "#A595D9",
    purpleLight: "#CEC4F0",
    purpleDark: "#7464AB",
    teal: "#5BC0B4",
    skin: "#FAD6B8",
    skinShade: "#E4B28E",
    hairDark: "#4A3539",
    hairBrown: "#734B39",
    suit: "#494154",
    suitLight: "#655B72",
    shirtWhite: "#FFF9EE",
    gray: "#8E8791",
    grayLight: "#C2BCC4",
    grayDark: "#5F5862",
    blue: "#6BA8D6",
    blueLight: "#9BCBEE",
  };

  // Helper: integer-snapped filled rect
  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // Helper: crisp outlined pixel box with 1px ink border
  function box(ctx, x, y, w, h, fill, border = PAL.ink) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    rect(ctx, x, y, w, h, border);
    if (w > 2 && h > 2) rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  }

  // Helper: draw 1px pixel art matrix string array with color map
  function drawMatrix(ctx, matrix, palette, ox, oy, scale = 1) {
    ox = Math.round(ox);
    oy = Math.round(oy);
    for (let r = 0; r < matrix.length; r++) {
      const row = matrix[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === "." || ch === " ") continue;
        const col = palette[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(ox + c * scale, oy + r * scale, scale, scale);
      }
    }
  }

  // Helper: generate crisp data-URL icon from a tiny pixel matrix
  const iconCache = {};
  function iconDataUrl(name, scale = 3) {
    const key = `${name}_${scale}`;
    if (iconCache[key]) return iconCache[key];
    const def = ICONS[name];
    if (!def) return "";
    const h = def.m.length;
    const w = def.m[0].length;
    const c = document.createElement("canvas");
    c.width = w * scale;
    c.height = h * scale;
    const cx = c.getContext("2d");
    cx.imageSmoothingEnabled = false;
    drawMatrix(cx, def.m, def.p, 0, 0, scale);
    const url = c.toDataURL("image/png");
    iconCache[key] = url;
    return url;
  }

  // Original 12x12 pixel icons (replaces system emojis in UI)
  const ICONS = {
    glove: {
      p: { k: PAL.ink, r: PAL.coral, l: PAL.coralLight, d: PAL.coralDark, w: PAL.cream },
      m: [
        "..kkkkkk....",
        ".krlrrrrk...",
        "krllrrrrrk..",
        "krrrrrrrrk..",
        "krrrrrrddk..",
        "krrrrddddk..",
        ".krrrddddk..",
        "..kwwwwwk...",
        "..kwdddwk...",
        "..kwwwwwk...",
        "...kkkkk....",
        "............",
      ],
    },
    pan: {
      p: { k: PAL.ink, g: PAL.grayDark, s: PAL.grayLight, m: PAL.gray, e: PAL.sun, w: PAL.shirtWhite },
      m: [
        "............",
        "..kkkkk.....",
        ".ksmmmmk....",
        "ksgwwwmmk...",
        "kmgwewmmk...",
        "kmwwwwmmkkkk",
        ".kmmmmgkgggg",
        "..kkkkk.kkkk",
        "............",
        "............",
        "............",
        "............",
      ],
    },
    stretch: {
      p: { k: PAL.ink, s: PAL.skin, h: PAL.hairDark, g: PAL.plant, l: PAL.plantLight, y: PAL.sun },
      m: [
        ".k.y....y.k.",
        ".ks.kkkk.sk.",
        ".ks.khhk.sk.",
        "..k.kssk.k..",
        "..kggggggk..",
        "...kgllgk...",
        "...kggggk...",
        "...kggggk...",
        "...k.kk.k...",
        "...k.kk.k...",
        "..kk.kk.kk..",
        "............",
      ],
    },
    coffee: {
      p: { k: PAL.ink, w: PAL.cream, c: PAL.wood, d: PAL.woodDark, s: PAL.skyLight },
      m: [
        "...s...s....",
        "....s...s...",
        "..kkkkkkkk..",
        ".kwccccccwk.",
        ".kwddddddwkk",
        ".kwccccccw.k",
        ".kwccccccw.k",
        ".kwddddddwkk",
        "..kwwwwwwk..",
        "...kkkkkk...",
        ".kkkkkkkkkk.",
        "............",
      ],
    },
    camera: {
      p: { k: PAL.ink, b: PAL.suitLight, d: PAL.suit, s: PAL.skyLight, g: PAL.skyDeep, r: PAL.coral },
      m: [
        "............",
        "....kkkk....",
        ".kkkbdddkkk.",
        "kbbbbbbbbbdk",
        "kbbkkkbbbrdk",
        "kbkssskbbbdk",
        "kbksggkbbbdk",
        "kbkssskbbbdk",
        "kbbkkkbbbbdk",
        "kddddddddddk",
        ".kkkkkkkkkk.",
        "............",
      ],
    },
    sound: {
      p: { k: PAL.ink, g: PAL.sun, w: PAL.cream, d: PAL.sunDark },
      m: [
        ".....kk.....",
        "....kgk..k..",
        "..kkggk...k.",
        ".kwwggk.k.k.",
        ".kwgggk..kk.",
        ".kwgggk..kk.",
        ".kwddgk.k.k.",
        ".kwwddk...k.",
        "..kkddk..k..",
        "....kk......",
        "............",
        "............",
      ],
    },
    mute: {
      p: { k: PAL.ink, g: PAL.gray, d: PAL.grayDark, r: PAL.coral },
      m: [
        ".....kk.....",
        "....kgk.....",
        "..kkggk.r.r.",
        ".kggggk..r..",
        ".kggggk.r.r.",
        ".kgddgk..r..",
        ".kgddgk.r.r.",
        "..kkddk.....",
        "....kk......",
        "............",
        "............",
        "............",
      ],
    },
    trophy: {
      p: { k: PAL.ink, y: PAL.sun, l: PAL.sunLight, d: PAL.sunDark, w: PAL.woodDark },
      m: [
        ".kkkkkkkkkk.",
        "kkylyyyyydkk",
        "k.kyyyyyyd.k",
        "k.klyyyyyd.k",
        ".kkkyyyddkk.",
        "...kyyddk...",
        "....kydk....",
        "....kydk...",
        "...kddddk...",
        "..kwwwwwwk..",
        "..kkkkkkkk..",
        "............",
      ],
    },
    medal: {
      p: { k: PAL.ink, r: PAL.coral, b: PAL.sky, y: PAL.sun, l: PAL.sunLight, d: PAL.sunDark },
      m: [
        "..kk....kk..",
        ".krbk..krbk.",
        "..krbkkrbk..",
        "...kkrkkk...",
        "...kyylyk...",
        "..kylyyyyk..",
        "..kyyyydyk..",
        "..kyydddyk..",
        "...kddddk...",
        "....kkkk....",
        "............",
        "............",
      ],
    },
    star: {
      p: { k: PAL.ink, y: PAL.sun, l: PAL.sunLight, d: PAL.sunDark },
      m: [
        ".....kk.....",
        "....kyyk....",
        "....klyk....",
        ".kkklyyykkk.",
        "kylllyyyyyyk",
        ".klyyyyyydk.",
        "..kyyyyydk..",
        "..kyydydyk..",
        ".kyyd..kdyk.",
        ".kkk....kkk.",
        "............",
        "............",
      ],
    },
    clock: {
      p: { k: PAL.ink, w: PAL.cream, b: PAL.wood, r: PAL.coral },
      m: [
        "...kkkkkk...",
        "..kbbbbbbk..",
        ".kbwwwwwwbk.",
        ".kbwwkwwwbk.",
        ".kbwwkwwwbk.",
        ".kbwwkkrrbk.",
        ".kbwwwwwwbk.",
        ".kbwwwwwwbk.",
        "..kbbbbbbk..",
        "...kkkkkk...",
        "............",
        "............",
      ],
    },
    lock: {
      p: { k: PAL.ink, g: PAL.grayLight, y: PAL.sun, d: PAL.sunDark },
      m: [
        "...kkkkkk...",
        "..kgg..ggk..",
        "..kg....gk..",
        "..kg....gk..",
        ".kkkkkkkkkk.",
        ".kyyyyyyyyk.",
        ".kyyykkyyyk.",
        ".kyyykkyyyk.",
        ".kyydddddyk.",
        ".kkkkkkkkkk.",
        "............",
        "............",
      ],
    },
    bolt: {
      p: { k: PAL.ink, y: PAL.sun, l: PAL.sunLight, d: PAL.sunDark },
      m: [
        ".....kkkk...",
        "....kylyk...",
        "...kylyk....",
        "..kyyykkkk..",
        ".klyyyyyydk.",
        "..kkkkkydk..",
        ".....kyyk...",
        "....kyyk....",
        "...kyyk.....",
        "...kkk......",
        "............",
        "............",
      ],
    },
    heart: {
      p: { k: PAL.ink, r: PAL.coral, l: PAL.coralLight, d: PAL.coralDark },
      m: [
        "............",
        ".kkk....kkk.",
        "kllrk..krrrk",
        "klrrrrrrrrrk",
        "krrrrrrrrrdk",
        ".krrrrrrrdk.",
        "..krrrrrdk..",
        "...krrrdk...",
        "....krdk....",
        ".....kk.....",
        "............",
        "............",
      ],
    },
    share: {
      p: { k: PAL.ink, t: PAL.teal, l: PAL.cream },
      m: [
        "........kkk.",
        ".......ktltk",
        "......k.kkk.",
        ".....k......",
        ".kkkk.......",
        "ktltkk......",
        ".kkkk.k.....",
        ".......k.kk.",
        ".......ktltk",
        "........kkk.",
        "............",
        "............",
      ],
    },
  };

  // Helper: Draw a cozy 2.5D pixel worker character
  // pose: 'type' | 'idle' | 'stretch' | 'punch' | 'calm' | 'cheer' | 'deflect'
  function drawWorker(ctx, x, y, opts = {}) {
    const {
      shirt = PAL.teal,
      shirtLight = "#8CE0D6",
      hair = PAL.hairDark,
      pose = "idle",
      frame = 0,
      facing = 1, // 1 right, -1 left
      scale = 1,
      blush = false,
      sweat = false,
      blink = false,
      glasses = false,
    } = opts;

    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(facing * scale, scale);

    const bob = (pose === "idle" || pose === "calm") ? (frame % 2 === 1 ? -1 : 0)
      : pose === "cheer" ? (frame % 2 === 1 ? -3 : 0)
      : pose === "punch" ? (frame % 2 === 1 ? -1 : 0)
      : 0;

    // Ground shadow
    ctx.fillStyle = "rgba(56, 45, 50, 0.24)";
    ctx.fillRect(-7, -1, 14, 3);

    // Legs / feet
    rect(ctx, -5, -6, 4, 5, PAL.ink);
    rect(ctx, 1, -6, 4, 5, PAL.ink);
    rect(ctx, -4, -6, 2, 4, PAL.suit);
    rect(ctx, 2, -6, 2, 4, PAL.suit);

    // Body / shirt
    const by = -15 + bob;
    box(ctx, -6, by, 12, 10, shirt);
    rect(ctx, -4, by + 1, 5, 2, shirtLight);

    // Arms based on pose
    if (pose === "stretch") {
      // Both arms raised high!
      const lift = frame % 2 === 0 ? -1 : -3;
      box(ctx, -8, by - 9 + lift, 3, 10, shirt);
      box(ctx, 5, by - 9 + lift, 3, 10, shirt);
      box(ctx, -8, by - 12 + lift, 3, 3, PAL.skin);
      box(ctx, 5, by - 12 + lift, 3, 3, PAL.skin);
    } else if (pose === "cheer") {
      const lift = frame % 2 === 0 ? -2 : -4;
      box(ctx, -9, by - 8 + lift, 4, 9, shirt);
      box(ctx, 5, by - 8 + lift, 4, 9, shirt);
      box(ctx, -9, by - 11 + lift, 3, 3, PAL.skin);
      box(ctx, 6, by - 11 + lift, 3, 3, PAL.skin);
    } else if (pose === "punch") {
      // One arm forward wearing red boxing glove!
      const ext = frame % 2 === 1 ? 5 : 2;
      box(ctx, -7, by + 1, 3, 6, shirt);
      box(ctx, 4, by + 1, ext + 4, 4, shirt);
      box(ctx, 6 + ext, by - 1, 6, 6, PAL.coral);
      rect(ctx, 8 + ext, by, 3, 2, PAL.coralLight);
    } else if (pose === "deflect") {
      box(ctx, -9, by - 1, 4, 5, shirt);
      box(ctx, 5, by - 3, 4, 6, shirt);
      // Tiny frying pan in right hand
      box(ctx, 8, by - 6, 6, 5, PAL.grayDark);
      rect(ctx, 9, by - 5, 3, 2, PAL.grayLight);
    } else if (pose === "type") {
      const tap = frame % 2;
      box(ctx, -7, by + 2, 3, 5, shirt);
      box(ctx, 4, by + 2 + tap, 4, 4, shirt);
      rect(ctx, 6, by + 5 + tap, 2, 2, PAL.skin);
    } else {
      // Idle / calm
      box(ctx, -8, by + 1, 3, 6, shirt);
      box(ctx, 5, by + 1, 3, 6, shirt);
      rect(ctx, -7, by + 6, 2, 2, PAL.skin);
      rect(ctx, 5, by + 6, 2, 2, PAL.skin);
    }

    // Head
    const hy = by - 11;
    box(ctx, -6, hy, 12, 12, PAL.skin);
    // Hair cap
    box(ctx, -7, hy - 2, 14, 5, hair);
    rect(ctx, -6, hy + 2, 3, 3, hair);
    rect(ctx, 4, hy + 2, 2, 2, hair);
    // Highlight on hair
    rect(ctx, -4, hy - 1, 5, 1, PAL.inkSoft);

    // Eyes
    if (blink || pose === "calm") {
      rect(ctx, -3, hy + 6, 2, 1, PAL.ink);
      rect(ctx, 2, hy + 6, 2, 1, PAL.ink);
    } else if (pose === "cheer" || pose === "stretch") {
      // Happy arc eyes
      rect(ctx, -3, hy + 5, 2, 1, PAL.ink);
      rect(ctx, 2, hy + 5, 2, 1, PAL.ink);
      rect(ctx, -1, hy + 8, 3, 1, PAL.coral);
    } else {
      rect(ctx, -3, hy + 5, 2, 2, PAL.ink);
      rect(ctx, 2, hy + 5, 2, 2, PAL.ink);
    }

    if (glasses) {
      rect(ctx, -4, hy + 4, 4, 4, "rgba(135,201,232,0.4)");
      rect(ctx, 1, hy + 4, 4, 4, "rgba(135,201,232,0.4)");
      rect(ctx, 0, hy + 5, 1, 1, PAL.ink);
    }

    if (blush || pose === "cheer") {
      rect(ctx, -5, hy + 7, 2, 1, PAL.coralLight);
      rect(ctx, 4, hy + 7, 2, 1, PAL.coralLight);
    }

    if (sweat) {
      rect(ctx, 6, hy + 2 + (frame % 2), 2, 3, PAL.sky);
    }

    ctx.restore();
  }

  // Boss NPC (dark suit, red tie, glasses, grumpy brows)
  function drawBoss(ctx, x, y, opts = {}) {
    const {
      facing = 1,
      frame = 0,
      scale = 1,
      alert = false, // '!' bubble
      clipboard = true,
      dizzy = false,
    } = opts;

    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(facing * scale, scale);

    const step = frame % 2 === 1 ? -1 : 0;

    // Ground shadow
    ctx.fillStyle = "rgba(56, 45, 50, 0.28)";
    ctx.fillRect(-8, -1, 16, 3);

    // Legs walk
    rect(ctx, -5, -7 + step, 4, 6, PAL.ink);
    rect(ctx, 1, -7 - step, 4, 6, PAL.ink);
    rect(ctx, -4, -7 + step, 2, 5, PAL.suit);
    rect(ctx, 2, -7 - step, 2, 5, PAL.suit);

    // Suit torso
    const by = -18;
    box(ctx, -7, by, 14, 12, PAL.suit);
    rect(ctx, -3, by + 1, 6, 8, PAL.shirtWhite);
    // Red tie
    rect(ctx, -1, by + 2, 2, 8, PAL.coral);

    // Arms
    box(ctx, -9, by + 1, 3, 7, PAL.suitLight);
    if (clipboard) {
      box(ctx, 6, by + 2, 4, 6, PAL.suitLight);
      box(ctx, 7, by + 1, 6, 7, PAL.wood);
      rect(ctx, 8, by + 2, 4, 5, PAL.cream);
    } else {
      box(ctx, 6, by + 1, 3, 7, PAL.suitLight);
    }

    // Head
    const hy = by - 12;
    box(ctx, -7, hy, 14, 12, PAL.skin);
    // Slicked-back hair
    box(ctx, -7, hy - 2, 14, 4, PAL.grayDark);
    rect(ctx, -5, hy - 1, 10, 1, PAL.gray);
    // Stern glasses + brows
    rect(ctx, -5, hy + 4, 4, 1, PAL.ink);
    rect(ctx, 1, hy + 4, 4, 1, PAL.ink);
    rect(ctx, -4, hy + 5, 3, 3, PAL.ink);
    rect(ctx, 1, hy + 5, 3, 3, PAL.ink);
    rect(ctx, -3, hy + 6, 1, 1, PAL.skyLight);
    rect(ctx, 2, hy + 6, 1, 1, PAL.skyLight);
    // Frown
    rect(ctx, -2, hy + 9, 4, 1, PAL.ink);

    ctx.restore();

    if (alert) {
      // Floating red '!' pixel bubble
      const bx = Math.round(x);
      const by = Math.round(y - 42 * scale);
      box(ctx, bx - 5, by - 9, 10, 12, PAL.coral);
      rect(ctx, bx - 1, by - 7, 2, 5, PAL.cream);
      rect(ctx, bx - 1, by, 2, 2, PAL.cream);
    }
    if (dizzy) {
      const a = Date.now() / 220;
      const sx = Math.round(x + Math.cos(a) * 10 * scale);
      const sy = Math.round(y - 34 * scale + Math.sin(a) * 3 * scale);
      rect(ctx, sx, sy, 3, 3, PAL.sun);
      rect(ctx, sx + 1, sy - 1, 1, 5, PAL.sunLight);
    }
  }

  // Potted pixel plant (sways gently)
  function drawPlant(ctx, x, y, frame = 0, variant = 0) {
    x = Math.round(x); y = Math.round(y);
    const sway = frame % 2 === 1 ? 1 : 0;
    // Shadow
    ctx.fillStyle = "rgba(56,45,50,0.2)";
    ctx.fillRect(x - 6, y - 1, 12, 3);
    // Pot
    box(ctx, x - 5, y - 9, 10, 9, PAL.coral);
    rect(ctx, x - 6, y - 11, 12, 3, PAL.coralLight);
    rect(ctx, x - 6, y - 11, 12, 1, PAL.ink);
    rect(ctx, x - 4, y - 8, 2, 7, PAL.coralLight);
    // Leaves
    if (variant === 0) {
      box(ctx, x - 7 + sway, y - 20, 6, 8, PAL.plant);
      rect(ctx, x - 6 + sway, y - 19, 3, 3, PAL.plantLight);
      box(ctx, x + 1 + sway, y - 23, 6, 10, PAL.plant);
      rect(ctx, x + 2 + sway, y - 22, 3, 4, PAL.plantLight);
      box(ctx, x - 3 + sway, y - 26, 6, 8, PAL.plantDark);
      rect(ctx, x - 2 + sway, y - 25, 3, 3, PAL.plant);
    } else {
      box(ctx, x - 3 + sway, y - 22, 6, 12, PAL.plant);
      rect(ctx, x - 2 + sway, y - 21, 2, 9, PAL.plantLight);
      box(ctx, x - 7 + sway, y - 17, 4, 5, PAL.plantDark);
      box(ctx, x + 3 + sway, y - 19, 4, 5, PAL.plant);
    }
  }

  // Wooden office desk (2.5D top-down bevel)
  function drawDesk(ctx, x, y, w = 54, h = 24) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    // Contact shadow
    ctx.fillStyle = "rgba(56,45,50,0.22)";
    ctx.fillRect(x + 2, y + h, w, 4);
    // Legs / front panel
    box(ctx, x + 2, y + 10, w - 4, h - 10, PAL.woodDark);
    box(ctx, x + 4, y + 12, 12, h - 14, PAL.wood);
    box(ctx, x + w - 16, y + 12, 12, h - 14, PAL.wood);
    rect(ctx, x + 9, y + 16, 3, 1, PAL.sun);
    rect(ctx, x + w - 11, y + 16, 3, 1, PAL.sun);
    // Tabletop
    box(ctx, x, y, w, 12, PAL.wood);
    rect(ctx, x + 1, y + 1, w - 2, 4, PAL.woodLight);
    rect(ctx, x + 1, y + 9, w - 2, 2, PAL.woodDark);
  }

  // Retro CRT / LCD monitor with blinking pixel screen
  function drawMonitor(ctx, x, y, w = 22, h = 16, blink = 0, screenColor = PAL.skyLight) {
    x = Math.round(x); y = Math.round(y);
    // Stand
    rect(ctx, x + w / 2 - 2, y + h, 4, 3, PAL.ink);
    rect(ctx, x + w / 2 - 5, y + h + 2, 10, 2, PAL.ink);
    // Bezel
    box(ctx, x, y, w, h, PAL.creamDark);
    rect(ctx, x + 1, y + 1, w - 2, 2, PAL.cream);
    // Screen
    box(ctx, x + 2, y + 2, w - 4, h - 5, blink % 2 === 0 ? screenColor : PAL.sky);
    // Pixel code lines
    rect(ctx, x + 4, y + 4, Math.max(4, w - 10), 1, PAL.cream);
    rect(ctx, x + 4, y + 6, Math.max(3, w - 12), 1, PAL.cream);
    if (blink % 2 === 0) rect(ctx, x + 4, y + 8, 5, 1, PAL.coral);
    // Power LED
    rect(ctx, x + w - 4, y + h - 2, 2, 1, PAL.plantLight);
  }

  // Steaming coffee mug
  function drawCoffeeMug(ctx, x, y, tick = 0) {
    x = Math.round(x); y = Math.round(y);
    box(ctx, x, y, 6, 6, PAL.cream);
    rect(ctx, x + 1, y + 1, 4, 2, PAL.woodDark);
    rect(ctx, x + 5, y + 2, 2, 2, PAL.ink);
    // Rising steam pixels
    const sy = Math.floor(tick * 2) % 4;
    ctx.fillStyle = "rgba(255,243,214,0.85)";
    ctx.fillRect(x + 1, y - 3 - sy, 1, 2);
    ctx.fillRect(x + 4, y - 5 - ((sy + 2) % 4), 1, 2);
  }

  // Water cooler
  function drawWaterCooler(ctx, x, y, frame = 0) {
    x = Math.round(x); y = Math.round(y);
    ctx.fillStyle = "rgba(56,45,50,0.2)";
    ctx.fillRect(x - 1, y - 1, 14, 3);
    // Body
    box(ctx, x, y - 20, 12, 20, PAL.cream);
    rect(ctx, x + 1, y - 19, 3, 18, "#FFFFFF");
    // Taps
    rect(ctx, x + 3, y - 12, 2, 2, PAL.coral);
    rect(ctx, x + 7, y - 12, 2, 2, PAL.skyDeep);
    // Water jug on top
    box(ctx, x + 2, y - 31, 8, 12, PAL.sky);
    rect(ctx, x + 3, y - 30, 3, 9, PAL.skyLight);
    if (frame % 2 === 0) rect(ctx, x + 5, y - 24, 1, 1, PAL.cream);
  }

  // Hanging Boss-shaped punching bag
  function drawPunchingBag(ctx, x, y, sway = 0, hitFlash = false) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.rotate(sway);
    // Chain from ceiling
    rect(ctx, -1, 0, 2, 12, PAL.grayDark);
    rect(ctx, -2, 11, 4, 2, PAL.gray);
    // Bag body
    box(ctx, -9, 13, 18, 30, hitFlash ? PAL.coralLight : PAL.coral);
    rect(ctx, -7, 15, 5, 26, hitFlash ? PAL.cream : PAL.coralLight);
    rect(ctx, 4, 15, 4, 26, PAL.coralDark);
    // Band around top
    rect(ctx, -9, 16, 18, 3, PAL.sun);
    // Funny taped boss face on the bag
    box(ctx, -6, 21, 12, 11, PAL.cream);
    rect(ctx, -4, 24, 2, 2, PAL.ink);
    rect(ctx, 2, 24, 2, 2, PAL.ink);
    rect(ctx, -3, 28, 6, 1, PAL.ink);
    // Tie drawn on bag
    rect(ctx, -1, 32, 2, 8, PAL.ink);
    ctx.restore();
  }

  // Stack of papers
  function drawPaperStack(ctx, x, y, layers = 4) {
    x = Math.round(x); y = Math.round(y);
    for (let i = 0; i < layers; i++) {
      const off = (i % 2 === 0 ? 0 : 1);
      box(ctx, x + off, y - i * 3, 14, 4, i % 2 === 0 ? PAL.cream : PAL.creamMid);
      rect(ctx, x + off + 2, y - i * 3 + 1, 8, 1, PAL.grayLight);
    }
  }

  // Pixel frying pan (static or spinning)
  function drawFryingPan(ctx, x, y, angle = 0) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.rotate(angle);
    box(ctx, -7, -5, 11, 10, PAL.grayDark);
    rect(ctx, -5, -3, 6, 5, PAL.gray);
    rect(ctx, -4, -2, 3, 2, PAL.grayLight);
    box(ctx, 3, -2, 7, 4, PAL.woodDark);
    ctx.restore();
  }

  // Replace any [data-pixel-icon="name"] element with a crisp pixel <img>
  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-pixel-icon]").forEach((el) => {
      const name = el.getAttribute("data-pixel-icon");
      const size = Number(el.getAttribute("data-icon-size")) || 18;
      const url = iconDataUrl(name, 3);
      if (!url) return;
      el.innerHTML = `<img src="${url}" width="${size}" height="${size}" class="px-icon" alt="" />`;
    });
  }

  return {
    PAL,
    rect,
    box,
    drawMatrix,
    iconDataUrl,
    hydrateIcons,
    drawWorker,
    drawBoss,
    drawPlant,
    drawDesk,
    drawMonitor,
    drawCoffeeMug,
    drawWaterCooler,
    drawPunchingBag,
    drawPaperStack,
    drawFryingPan,
  };
})();
