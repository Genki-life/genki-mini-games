// Full-screen interactive 2.5D Pixel Office Lobby (480x270 native pixel resolution)
window.OfficeLobby = (() => {
  const {
    PAL,
    rect,
    box,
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
  } = window.PixelArt;

  const W = 480;
  const H = 270;

  // Interactive zone definitions (in 480x270 native coords)
  const ZONES = [
    { id: "punch", x: 18, y: 128, w: 158, h: 124, accent: PAL.coral },
    { id: "blame", x: 146, y: 80, w: 112, h: 86, accent: PAL.sun },
    { id: "stretch", x: 266, y: 80, w: 122, h: 86, accent: PAL.plant },
    { id: "calm", x: 304, y: 128, w: 158, h: 124, accent: PAL.purple },
  ];

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let running = false;
  let hoveredId = null;
  let startTime = 0;
  let lastFrame = 0;

  // Respect prefers-reduced-motion
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init(canvasEl) {
    canvas = canvasEl;
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    startTime = performance.now();
  }

  function setHovered(id) {
    hoveredId = id;
  }

  function start() {
    if (running || !canvas) return;
    running = true;
    lastFrame = performance.now();
    loop(lastFrame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  function loop(ts) {
    if (!running) return;
    const t = reduceMotion ? 0 : (ts - startTime) / 1000;
    render(t);
    rafId = requestAnimationFrame(loop);
  }

  function render(t) {
    const f4 = Math.floor(t * 4);   // 4 FPS gentle idle
    const f6 = Math.floor(t * 6);   // 6 FPS pixel animation
    const f8 = Math.floor(t * 8);   // 8 FPS lively action

    ctx.imageSmoothingEnabled = false;

    // 1. Sky & City Window Panorama (back wall y: 0..76)
    rect(ctx, 0, 0, W, 94, PAL.wall);
    rect(ctx, 0, 88, W, 6, PAL.wallShade);
    rect(ctx, 0, 92, W, 2, PAL.woodDark); // baseboard

    // Large panoramic office windows
    const winPanels = [
      { x: 26, w: 126 },
      { x: 176, w: 128 },
      { x: 328, w: 126 },
    ];
    winPanels.forEach((wp) => {
      // Frame
      box(ctx, wp.x - 3, 10, wp.w + 6, 62, PAL.wood);
      rect(ctx, wp.x, 13, wp.w, 56, PAL.sky);
      rect(ctx, wp.x, 13, wp.w, 16, PAL.skyLight);

      // Slow drifting pixel clouds
      ctx.save();
      ctx.beginPath();
      ctx.rect(wp.x, 13, wp.w, 56);
      ctx.clip();

      const cloudX1 = wp.x + ((t * 5 + wp.x) % (wp.w + 48)) - 28;
      const cloudX2 = wp.x + ((t * 3.2 + wp.x * 2) % (wp.w + 60)) - 34;
      rect(ctx, cloudX1, 20, 22, 6, PAL.cream);
      rect(ctx, cloudX1 + 4, 17, 12, 4, "#FFFFFF");
      rect(ctx, cloudX2, 32, 18, 5, PAL.cream);
      rect(ctx, cloudX2 + 3, 29, 10, 4, "#FFFFFF");

      // Distant city skyline silhouettes
      const buildings = [
        [0, 38, 18, 32, "#79B5D6"],
        [16, 44, 14, 26, "#6EA6C8"],
        [28, 30, 22, 40, "#75B1D1"],
        [52, 42, 16, 28, "#639CC0"],
        [66, 35, 24, 35, "#74AED0"],
        [92, 46, 18, 24, "#67A0C2"],
        [108, 33, 20, 37, "#79B5D6"],
      ];
      buildings.forEach(([bx, by, bw, bh, bc]) => {
        rect(ctx, wp.x + bx, by, bw, bh, bc);
        // Tiny warm sunlit windows
        for (let wy = by + 4; wy < 64; wy += 6) {
          for (let wx = bx + 3; wx < bx + bw - 3; wx += 5) {
            if ((wx + wy) % 3 !== 0) {
              rect(ctx, wp.x + wx, wy, 2, 2, "rgba(255,243,214,0.65)");
            }
          }
        }
      });
      ctx.restore();

      // Mullion divider
      rect(ctx, wp.x + wp.w / 2 - 1, 13, 2, 56, PAL.wood);
      rect(ctx, wp.x, 42, wp.w, 2, PAL.wood);
      // Window sill
      box(ctx, wp.x - 5, 70, wp.w + 10, 5, PAL.woodLight);
      rect(ctx, wp.x - 5, 74, wp.w + 10, 2, PAL.woodDark);
    });

    // Wall Clock (between window 1 & 2)
    box(ctx, 157, 18, 15, 15, PAL.wood);
    rect(ctx, 159, 20, 11, 11, PAL.cream);
    rect(ctx, 164, 22, 1, 4, PAL.ink);
    const secHand = Math.floor(t) % 4;
    rect(ctx, 164 + (secHand === 1 ? 2 : secHand === 3 ? -2 : 0), 25 + (secHand === 2 ? 2 : secHand === 0 ? -1 : 0), 2, 1, PAL.coral);

    // Calendar with red deadline (between window 2 & 3)
    box(ctx, 307, 18, 17, 19, PAL.cream);
    rect(ctx, 308, 19, 15, 4, PAL.coral);
    rect(ctx, 310, 26, 2, 2, PAL.gray);
    rect(ctx, 314, 26, 2, 2, PAL.gray);
    rect(ctx, 318, 26, 2, 2, PAL.coral); // DDL!
    rect(ctx, 310, 30, 2, 2, PAL.gray);
    rect(ctx, 314, 30, 2, 2, PAL.gray);

    // Funny mini posters on side walls
    box(ctx, 5, 18, 16, 22, PAL.cream);
    rect(ctx, 7, 20, 12, 5, PAL.sun);
    rect(ctx, 8, 28, 10, 2, PAL.ink);
    rect(ctx, 8, 32, 7, 2, PAL.coral);

    box(ctx, 459, 18, 16, 22, PAL.cream);
    rect(ctx, 461, 20, 12, 5, PAL.plant);
    rect(ctx, 462, 28, 10, 2, PAL.ink);
    rect(ctx, 462, 32, 8, 2, PAL.purpleDark);

    // 2. Wooden Floorboards (y: 94..270)
    rect(ctx, 0, 94, W, H - 94, PAL.floorA);
    for (let fy = 94; fy < H; fy += 14) {
      if (((fy - 94) / 14) % 2 === 1) {
        rect(ctx, 0, fy, W, 14, PAL.floorB);
      }
      rect(ctx, 0, fy, W, 1, PAL.floorLine);
      const offset = (((fy - 94) / 14) % 2) * 28;
      for (let fx = offset; fx < W; fx += 56) {
        rect(ctx, fx, fy, 1, 14, PAL.floorLine);
      }
    }

    // 3. Soft diagonal warm sunbeams from windows
    ctx.save();
    ctx.fillStyle = "rgba(255, 226, 130, 0.14)";
    winPanels.forEach((wp) => {
      ctx.beginPath();
      ctx.moveTo(wp.x, 75);
      ctx.lineTo(wp.x + wp.w, 75);
      ctx.lineTo(wp.x + wp.w + 40, H);
      ctx.lineTo(wp.x + 12, H);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    // Decorative back-wall props
    drawWaterCooler(ctx, 16, 110, f4);
    drawPlant(ctx, 462, 112, f4, 0);
    drawPlant(ctx, 240, 104, f4 + 1, 1);

    // Zone rugs (ground layer)
    const drawRug = (x, y, w, h, color, border, active) => {
      box(ctx, x, y, w, h, active ? color : color, active ? PAL.cream : border);
      rect(ctx, x + 2, y + 2, w - 4, h - 4, color);
      if (active) {
        ctx.fillStyle = "rgba(255, 243, 214, 0.28)";
        ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      }
    };

    // Rugs for the 4 zones
    drawRug(22, 174, 144, 72, "#E8A295", PAL.coralDark, hoveredId === "punch");
    drawRug(146, 112, 102, 54, "#F0D999", PAL.sunDark, hoveredId === "blame");
    drawRug(270, 112, 114, 54, "#B8D6AA", PAL.plantDark, hoveredId === "stretch");
    drawRug(312, 174, 146, 72, "#CEC4EB", PAL.purpleDark, hoveredId === "calm");

    // ===== ZONE 2 (Left-Back): 甩锅大作战 =====
    {
      const active = hoveredId === "blame";
      drawDesk(ctx, 164, 124, 62, 22);
      drawPaperStack(ctx, 152, 134, 6);
      drawPaperStack(ctx, 214, 122, 5);
      drawMonitor(ctx, 180, 108, 22, 15, f4, PAL.sunLight);
      // Worker deflecting / typing
      drawWorker(ctx, 196, 158, {
        shirt: PAL.sun,
        shirtLight: PAL.sunLight,
        hair: PAL.hairBrown,
        pose: active ? "deflect" : (f4 % 6 === 0 ? "deflect" : "type"),
        frame: active ? f8 : f4,
        facing: 1,
        sweat: true,
      });
      // Spinning frying pan floating slightly
      const panY = 104 + Math.sin(t * 3.5) * (active ? 6 : 3);
      drawFryingPan(ctx, 228, panY, t * (active ? 5.5 : 2.2));
      // Popping chat bubble
      const bOff = (Math.floor(t * 2) % 2) * 2;
      box(ctx, 158, 96 - bOff, 22, 11, PAL.cream);
      rect(ctx, 161, 100 - bOff, 14, 2, PAL.coral);
      rect(ctx, 161, 103 - bOff, 9, 1, PAL.inkSoft);
    }

    // ===== ZONE 3 (Right-Back): 偷摸伸懒腰 =====
    {
      const active = hoveredId === "stretch";
      drawDesk(ctx, 290, 124, 64, 22);
      drawMonitor(ctx, 304, 108, 22, 15, f4 + 1, PAL.plantLight);
      drawCoffeeMug(ctx, 336, 118, t);
      const isStretching = active || (f4 % 8 < 4);
      drawWorker(ctx, 326, 158, {
        shirt: PAL.plant,
        shirtLight: PAL.plantLight,
        hair: PAL.hairDark,
        pose: isStretching ? "stretch" : "type",
        frame: active ? f8 : f4,
        facing: -1,
      });
      if (isStretching) {
        // Tiny yellow pixel sparkles above hands
        const sp = f6 % 2;
        rect(ctx, 314, 114 - sp * 2, 2, 2, PAL.sun);
        rect(ctx, 338, 115 + sp * 2, 2, 2, PAL.sunLight);
      }
      // Small traffic light indicator on desk edge
      box(ctx, 360, 108, 8, 18, PAL.ink);
      rect(ctx, 362, 111, 4, 4, isStretching ? PAL.grayDark : PAL.coral);
      rect(ctx, 362, 119, 4, 4, isStretching ? PAL.plantLight : PAL.grayDark);
    }

    // ===== Midground Patrolling Boss NPC =====
    const bossCycle = (t * 24) % 360;
    let bossX = 240;
    let bossFacing = 1;
    let bossAlert = false;
    if (bossCycle < 140) {
      bossX = 170 + bossCycle;
      bossFacing = 1;
    } else if (bossCycle < 180) {
      bossX = 310;
      bossFacing = 1;
      bossAlert = true;
    } else if (bossCycle < 320) {
      bossX = 310 - (bossCycle - 180);
      bossFacing = -1;
    } else {
      bossX = 170;
      bossFacing = -1;
      bossAlert = true;
    }
    drawBoss(ctx, bossX, 178, {
      facing: bossFacing,
      frame: Math.floor(t * 6),
      alert: bossAlert,
      clipboard: true,
    });

    // ===== ZONE 1 (Left-Front): 暴揍老板 PK =====
    {
      const active = hoveredId === "punch";
      // Mini boxing ring ropes
      rect(ctx, 26, 176, 4, 62, PAL.woodDark);
      rect(ctx, 158, 176, 4, 62, PAL.woodDark);
      rect(ctx, 28, 188, 132, 2, PAL.coral);
      rect(ctx, 28, 200, 132, 2, PAL.cream);
      rect(ctx, 28, 212, 132, 2, PAL.coral);

      // Hanging boss-shaped punching bag
      const bagSway = Math.sin(t * (active ? 8 : 2.6)) * (active ? 0.16 : 0.05);
      drawPunchingBag(ctx, 114, 132, bagSway, active && f8 % 3 === 0);

      // Ready worker throwing shadow punches
      drawWorker(ctx, 72, 224, {
        shirt: PAL.coral,
        shirtLight: PAL.coralLight,
        hair: PAL.hairDark,
        pose: "punch",
        frame: active ? f8 : f4,
        facing: 1,
        scale: 1.15,
      });

      // Tiny hit stars when hovered
      if (active && f8 % 2 === 0) {
        rect(ctx, 126, 158, 3, 3, PAL.sun);
        rect(ctx, 100, 166, 3, 3, PAL.cream);
      }

      drawPlant(ctx, 18, 248, f4, 0);
    }

    // ===== ZONE 4 (Right-Front): 对线降压 =====
    {
      const active = hoveredId === "calm";
      drawDesk(ctx, 344, 188, 86, 26);
      drawMonitor(ctx, 358, 168, 28, 20, f6, PAL.purpleLight);
      drawCoffeeMug(ctx, 404, 182, t * 1.3);
      drawPaperStack(ctx, 416, 188, 3);

      // Calm breathing ring behind worker
      const pulse = 18 + Math.sin(t * 2.2) * 5;
      ctx.save();
      ctx.strokeStyle = active ? "rgba(116,100,171,0.75)" : "rgba(165,149,217,0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(386, 206, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Blinking calm worker
      drawWorker(ctx, 386, 228, {
        shirt: PAL.purple,
        shirtLight: PAL.purpleLight,
        hair: PAL.hairBrown,
        pose: "calm",
        frame: f4,
        facing: -1,
        scale: 1.15,
        blink: active || (f4 % 6 === 0),
        glasses: true,
      });

      // Floating urgent message pings from monitor
      const pingY = 154 - ((t * 14) % 14);
      box(ctx, 346, pingY, 18, 9, PAL.coral);
      rect(ctx, 349, pingY + 3, 12, 2, PAL.cream);

      drawPlant(ctx, 456, 248, f4 + 1, 1);
    }

    // Subtle soft warm vignette around edges
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);
  }

  return { init, start, stop, setHovered, ZONES };
})();
