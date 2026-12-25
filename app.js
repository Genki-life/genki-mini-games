// 工位续命游乐场 · Genki 像素办公室 (Retro Pixel Art Edition)
(() => {
  const $ = (id) => document.getElementById(id);
  const PA = window.PixelArt;
  const PAL = PA.PAL;

  // ----- Data & Config -----
  const BOSS_MASKS = [
    { id: "cake", emoji: "🤡", label: "画饼总监" },
    { id: "client", emoji: "🤑", label: "已读不回甲方" },
    { id: "ddl", emoji: "💀", label: "周五17:59" },
    { id: "pm", emoji: "🦜", label: "对齐颗粒度" },
  ];

  const OPPONENTS = [
    { name: "画饼总监·Kevin", tag: "在线发消息", emoji: "🤡" },
    { name: "甲方阿强", tag: "再改最后一版", emoji: "🤑" },
    { name: "周五17:59", tag: "简单开个会", emoji: "💀" },
    { name: "工位对门·阿珍", tag: "咖啡续命中", emoji: "😵‍💫" },
    { name: "PPT战神·Leo", tag: "抓手赋能闭环", emoji: "🦜" },
  ];

  const BLAME_WORDS = [
    "在吗？",
    "再改一版",
    "对齐颗粒度",
    "下班前发我",
    "加个小需求",
    "顺手帮个忙",
    "这个很急",
    "周五聊聊",
    "发散一下",
    "再优化点",
  ];

  const CALM_QUOTES = [
    "“年轻人不要太计较工资，要看成长空间。”",
    "“我们不讲加班，讲的是自驱力和主人翁意识。”",
    "“周末方便的时候顺手看一眼，不急哈。”",
    "“这个版本感觉不对，还是用第一版再微调吧。”",
    "“预算没有，但我们可以给你一个展示的机会。”",
    "“我不管过程，明天上午 9 点前我要看到闭环。”",
  ];

  const GAMES = {
    punch: {
      id: "punch",
      title: "暴揍老板 PK",
      workerTitle: "带薪出拳大师",
      duration: 35,
      keyHint: "挥动双手出拳，或按 A / D",
      oppMeterLabel: "对手血量",
      playerMeterLabel: "连击气势",
      reveal: {
        title: "你刚才其实完成了一组「无接触轻空击」",
        desc: "左右交替出拳带动了肩袖、上背与胸椎转动，促进上半身血液循环，比刷短视频提神多了。",
        category: "第 5 类 · 提神与情绪宣泄",
      },
      genkiMoves: [
        { pose: "stretch", name: "坐姿胸背打开", tip: "双手放脑后或椅背，呼气轻轻打开胸口，感受肩前放松。", sec: 30 },
        { pose: "idle", name: "慢速耸肩卸力", tip: "吸气时双肩轻提向耳朵，呼气一口气彻底沉下来，重复 5 次。", sec: 30 },
        { pose: "deflect", name: "坐姿左右轻转", tip: "一手扶椅子扶手，另一手轻搭膝盖，吐气轻柔转向上身后方。", sec: 30 },
      ],
    },
    blame: {
      id: "blame",
      title: "甩锅大作战",
      workerTitle: "甩锅守门员",
      duration: 35,
      keyHint: "偏头 / 挥手顶锅，或按 ← ↑ →",
      oppMeterLabel: "对手接锅压力",
      playerMeterLabel: "甩锅手感",
      reveal: {
        title: "你刚才其实完成了「颈侧松解 + 胸椎左右转动」",
        desc: "左右闪躲和顶飞飞锅的动作，顺手帮你松开了盯屏幕盯到僵硬的斜方肌和上背。",
        category: "第 2 类 · 拉伸与松解",
      },
      genkiMoves: [
        { pose: "calm", name: "颈侧轻柔倾斜", tip: "右耳轻轻靠近右肩，左肩往下沉，不强拉，呼吸 3 次后换边。", sec: 30 },
        { pose: "deflect", name: "双腕画圈放松", tip: "握空拳或张开五指，手腕慢慢顺时针、逆时针各转 8 圈。", sec: 30 },
        { pose: "calm", name: "眼眶远眺松弛", tip: "视线离开屏幕看远处 5 秒，再闭眼轻按眉骨与太阳穴。", sec: 30 },
      ],
    },
    stretch: {
      id: "stretch",
      title: "偷摸伸懒腰",
      workerTitle: "潜伏伸展特工",
      duration: 35,
      keyHint: "绿灯举手 / 按住空格；红灯立刻定格！",
      oppMeterLabel: "老板怀疑值",
      playerMeterLabel: "摸鱼爽度条",
      reveal: {
        title: "你刚才其实完成了「坐姿胸背开合 + 斜方肌松解」",
        desc: "绿灯举高伸懒腰、红灯沉肩定格的节奏，正好帮久坐发紧的肩背做了一次间歇性激活。",
        category: "第 6 类 · 日常微动与趣玩",
      },
      genkiMoves: [
        { pose: "stretch", name: "双手托天轻伸", tip: "坐姿十指交扣慢慢向上推，下巴微收，保持自然呼吸。", sec: 30 },
        { pose: "cheer", name: "坐姿肩胛后收", tip: "手肘微屈贴近身体，轻轻把两侧肩胛骨往脊柱方向靠拢。", sec: 30 },
        { pose: "idle", name: "椅子轻猫牛式", tip: "双手扶膝盖，吸气微挺胸抬头，呼气轻轻含胸低头。", sec: 30 },
      ],
    },
    calm: {
      id: "calm",
      title: "对线降压",
      workerTitle: "职场稳心禅师",
      duration: 36,
      keyHint: "保持头部稳定放松；呼气时可按住空格",
      oppMeterLabel: "对手破防度",
      playerMeterLabel: "我的冷静值",
      reveal: {
        title: "你刚才其实完成了「盒式呼吸 + 面部下颌放松」",
        desc: "在离谱语录轰炸下保持慢吸慢呼和表情松弛，正好把紧绷的交感神经拉回了稳态。",
        category: "第 1 类 · 呼吸与静心",
      },
      genkiMoves: [
        { pose: "calm", name: "4-2-4 慢呼吸", tip: "鼻子轻吸 4 秒，停留 2 秒，嘴唇微张慢慢呼出 4 秒。", sec: 30 },
        { pose: "calm", name: "下颌与眉头松解", tip: "舌尖轻抵上颚，上下牙微微分开，让紧咬的腮帮子彻底松掉。", sec: 30 },
        { pose: "idle", name: "闭眼身体扫描", tip: "从头顶到双肩再到双手，跟着呼气默念“先放下”。", sec: 30 },
      ],
    },
  };

  // ----- State -----
  const state = {
    view: "viewLobby",
    gameId: null,
    opponent: OPPONENTS[0],
    customFaceUrl: null,
    customFaceImg: null,
    selectedMask: BOSS_MASKS[0],
    bossHead: {
      x: 320,
      y: 185,
      size: 148,
      hitTimer: 0,
      hitDir: 1,
      dizzyTimer: 0,
      punchAnimLeft: 0,
      punchAnimRight: 0,
    },
    running: false,
    timeLeft: 35,
    elapsed: 0,
    score: 0,
    combo: 0,
    lastHitTime: 0,
    hits: 0,
    deflects: 0,
    misses: 0,
    stretchSeconds: 0,
    caughtCount: 0,
    calmStreak: 0,
    oppHp: 100,
    oppRage: 0,
    playerMeter: 0,
    spaceHeld: false,
    particles: [],
    floatingTexts: [],
    zoneGlow: { left: 0, right: 0, top: 0 },
    cooldowns: { left: 0, right: 0, blame: 0, taunt: 0, spawn: 0, caught: 0, calmTick: 0 },
    pots: [],
    light: "green",
    lightTimer: 0,
    bossPatrolX: 320,
    bossPatrolDir: 1,
    breathPhase: "in",
    breathClock: 0,
    quoteIdx: 0,
    quoteTimer: 0,
    genkiStep: 0,
    genkiSecLeft: 30,
    genkiPaused: false,
    genkiTimerId: null,
    genkiAnimId: null,
    celebrateAnimId: null,
    rafId: null,
    lastFrameTs: 0,
    matchTimerId: null,
    shareText: "",
  };

  const camera = new window.CameraMotionEngine($("webcamVideo"), $("motionCanvas"));
  const stageCanvas = $("stageCanvas");
  const ctx = stageCanvas.getContext("2d");

  // Low-res offscreen pixel canvas helper for crisp pixel-art arenas
  const PX_W = 320;
  const PX_H = 240;

  // ----- Transition & Views -----
  function wipeTo(fn) {
    const wipe = $("pixelWipe");
    wipe.classList.add("active");
    setTimeout(() => {
      fn();
      setTimeout(() => wipe.classList.remove("active"), 140);
    }, 220);
  }

  function showView(viewId) {
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    $(viewId).classList.add("active");
    state.view = viewId;

    if (viewId === "viewLobby") {
      window.OfficeLobby.start();
    } else {
      window.OfficeLobby.stop();
    }
    if (viewId !== "viewResult") {
      cancelAnimationFrame(state.celebrateAnimId);
    }
    if (viewId !== "viewGenki") {
      cancelAnimationFrame(state.genkiAnimId);
    }
  }

  function showToast(msg, ms = 2400) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => t.classList.add("hidden"), ms);
  }

  function updateCameraBadge() {
    const dot = $("cameraDot");
    const txt = $("cameraStatusText");
    if (camera.active) {
      dot.className = "cam-dot on";
      txt.textContent = "摄像头已开";
    } else if (camera.error) {
      dot.className = "cam-dot err";
      txt.textContent = "重试摄像头";
    } else {
      dot.className = "cam-dot";
      txt.textContent = "开启摄像头";
    }
  }

  function addFeed(msg) {
    const feed = $("liveFeed");
    const div = document.createElement("div");
    div.className = "feed-item";
    div.textContent = msg;
    feed.prepend(div);
    while (feed.children.length > 3) feed.lastChild.remove();
  }

  function setBanner(text, tone = "") {
    const b = $("stageBanner");
    b.textContent = text;
    b.className = "stage-banner" + (tone ? " " + tone : "");
  }

  function spawnFloat(text, x, y, color = PAL.sun, size = 24) {
    state.floatingTexts.push({ text, x, y, vy: -1.5, life: 1.0, color, size });
  }

  function spawnSparks(x, y, color = PAL.sun, count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.2 + Math.random() * 5.2;
      state.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        s: Math.random() > 0.5 ? 6 : 8, // chunky square pixel particles
        color,
        life: 1.0,
      });
    }
  }

  function shakeOpponent() {
    const wrap = $("oppFaceWrap");
    const flash = $("oppHitFlash");
    wrap.classList.remove("shake");
    void wrap.offsetWidth;
    wrap.classList.add("shake");
    flash.classList.remove("hidden");
    setTimeout(() => flash.classList.add("hidden"), 130);
  }

  function renderOpponentFace() {
    const emojiEl = $("oppFaceEmoji");
    const imgEl = $("oppFaceImg");
    if (state.gameId === "punch" && state.customFaceUrl) {
      imgEl.src = state.customFaceUrl;
      imgEl.classList.remove("hidden");
      emojiEl.classList.add("hidden");
    } else {
      imgEl.classList.add("hidden");
      emojiEl.classList.remove("hidden");
      emojiEl.textContent = state.gameId === "punch" ? state.selectedMask.emoji : state.opponent.emoji;
    }
    $("oppName").textContent = state.gameId === "punch"
      ? (state.customFaceUrl ? "戴自定义老板脸的对手" : `${state.opponent.name} · 戴面具`)
      : state.opponent.name;
  }

  // ----- Helper: Draw retro CRT monitor PiP showing clean user webcam -----
  function drawPixelWebcamPiP(x, y, pw, ph, m, label = "我（体感）") {
    ctx.save();
    // Outer chunky wooden/dark frame
    PA.box(ctx, x - 4, y - 4, pw + 8, ph + 8, PAL.creamDark, PAL.ink);
    ctx.beginPath();
    ctx.rect(x, y, pw, ph);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    if (camera.active && camera.video.readyState >= 2) {
      ctx.save();
      ctx.translate(x + pw, y);
      ctx.scale(-1, 1);
      ctx.drawImage(camera.video, 0, 0, pw, ph);
      ctx.restore();
    } else {
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(x, y, pw, ph);
      ctx.fillStyle = PAL.cream;
      ctx.font = "700 12px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("键鼠体验模式", x + pw / 2, y + ph / 2 + 4);
    }
    // Live L/R motion bars inside PiP for punch/blame
    if (state.gameId === "punch" || state.gameId === "blame") {
      ctx.fillStyle = `rgba(239,113,94,${Math.min(0.6, m.left * 0.6)})`;
      ctx.fillRect(x, y, pw * 0.28, ph);
      ctx.fillStyle = `rgba(255,212,90,${Math.min(0.6, m.right * 0.6)})`;
      ctx.fillRect(x + pw * 0.72, y, pw * 0.28, ph);
    }
    ctx.restore();

    // Inner pixel border
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, pw, ph);

    // Label tag
    PA.box(ctx, x + 6, y + 6, 68, 18, PAL.ink, PAL.ink);
    ctx.fillStyle = PAL.sun;
    ctx.font = "800 10px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, x + 40, y + 18);
    ctx.restore();
  }

  // ----- Matchmaking -----
  function openMatchmaking(gameId) {
    window.sfx.unlock();
    state.gameId = gameId;
    const cfg = GAMES[gameId];
    wipeTo(() => {
      showView("viewMatch");
      $("matchSpinner").className = "px-spinner";
      $("matchSpinner").textContent = "";
      $("matchTitle").textContent = `正在匹配「${cfg.title}」对手…`;
      $("matchSub").textContent = "寻找同样不想干活的打工人";
      $("matchOppAvatar").textContent = "?";
      $("matchOppName").textContent = "匹配中…";
      $("matchOppTag").textContent = "";
      $("maskPicker").classList.add("hidden");
      $("cameraGate").classList.add("hidden");

      clearTimeout(state.matchTimerId);
      const chosen = OPPONENTS[Math.floor(Math.random() * OPPONENTS.length)];
      state.opponent = chosen;

      let ticks = 0;
      const shuffle = setInterval(() => {
        const r = OPPONENTS[ticks % OPPONENTS.length];
        $("matchOppAvatar").textContent = r.emoji;
        $("matchOppName").textContent = r.name;
        ticks++;
      }, 105);

      state.matchTimerId = setTimeout(() => {
        clearInterval(shuffle);
        $("matchSpinner").className = "px-spinner done";
        $("matchSpinner").textContent = "✓";
        $("matchTitle").textContent = "匹配成功！准备开整";
        $("matchSub").textContent = "已模拟打工人对手，随时开局";
        $("matchOppAvatar").textContent = chosen.emoji;
        $("matchOppName").textContent = chosen.name;
        $("matchOppTag").textContent = chosen.tag;

        if (gameId === "punch") {
          renderMaskOptions();
          $("maskPicker").classList.remove("hidden");
        }
        $("cameraGate").classList.remove("hidden");
        $("gateHint").textContent = camera.active
          ? "摄像头已就绪！点击直接开玩"
          : "建议开启摄像头体验体感操作（画面仅本地处理）";
        $("btnEnableAndStart").textContent = camera.active ? "直接开始体感对局 →" : "开启摄像头开玩";
      }, 780);
    });
  }

  function renderMaskOptions() {
    const box = $("maskOptions");
    box.innerHTML = "";
    BOSS_MASKS.forEach((m) => {
      const btn = document.createElement("button");
      btn.className = "mask-chip" + (!state.customFaceUrl && state.selectedMask.id === m.id ? " selected" : "");
      btn.textContent = `${m.emoji} ${m.label}`;
      btn.onclick = () => {
        state.customFaceUrl = null;
        state.customFaceImg = null;
        state.selectedMask = m;
        $("matchOppAvatar").textContent = m.emoji;
        $("matchOppName").textContent = m.label;
        renderMaskOptions();
      };
      box.appendChild(btn);
    });
  }

  // ----- Start / Stop Game -----
  async function startGame(useCamera) {
    window.sfx.unlock();
    if (useCamera && !camera.active) {
      $("btnEnableAndStart").textContent = "请求摄像头权限中…";
      const ok = await camera.start();
      updateCameraBadge();
      if (!ok) {
        showToast(camera.error || "未能开启摄像头，已切换键鼠模式", 3200);
      }
    }

    const cfg = GAMES[state.gameId];
    state.running = true;
    state.timeLeft = cfg.duration;
    state.elapsed = 0;
    state.score = 0;
    state.combo = 0;
    state.lastHitTime = 0;
    state.hits = 0;
    state.deflects = 0;
    state.misses = 0;
    state.stretchSeconds = 0;
    state.caughtCount = 0;
    state.calmStreak = 0;
    state.oppHp = 100;
    state.oppRage = 0;
    state.playerMeter = 0;
    state.particles = [];
    state.floatingTexts = [];
    state.pots = [];
    state.zoneGlow = { left: 0, right: 0, top: 0 };
    state.cooldowns = { left: 0, right: 0, blame: 0, taunt: 0, spawn: 0.6, caught: 0, calmTick: 0 };
    state.light = "green";
    state.lightTimer = 3.2;
    state.bossPatrolX = 480;
    state.bossPatrolDir = -1;
    state.breathPhase = "in";
    state.breathClock = 0;
    state.quoteIdx = 0;
    state.quoteTimer = 5.5;

    $("arenaShell").setAttribute("data-theme", cfg.id);
    $("hudGameTitle").textContent = cfg.title;
    $("hudTimer").textContent = cfg.duration;
    $("hudScore").textContent = "0";
    $("oppMeterLabel").textContent = cfg.oppMeterLabel;
    $("playerMeterLabel").textContent = cfg.playerMeterLabel;
    $("keyHint").textContent = cfg.keyHint;
    $("modePill").textContent = camera.active ? "摄像头体感中" : "键鼠模式";
    $("liveFeed").innerHTML = "";
    renderOpponentFace();
    buildTouchControls(cfg.id);

    if (cfg.id === "punch") {
      setBanner("对着对面戴老板面具的对手狂出拳！", "amber");
      $("oppBubble").textContent = "“我就站这儿，看你能坚持几秒！”";
    } else if (cfg.id === "blame") {
      setBanner("锅飞来了！偏头或挥手顶回去", "amber");
      $("oppBubble").textContent = "“这个需求很简单，明天给我？”";
    } else if (cfg.id === "stretch") {
      setBanner("绿灯：趁老板背身快举手伸懒腰！", "green");
      $("oppBubble").textContent = "（老板正背过身泡咖啡…）";
      window.sfx.greenLight();
    } else if (cfg.id === "calm") {
      setBanner("慢吸气 4 秒… 稳住别破防", "green");
      $("oppBubble").textContent = CALM_QUOTES[0];
    }

    showView("viewArena");
    state.lastFrameTs = performance.now();
    cancelAnimationFrame(state.rafId);
    state.rafId = requestAnimationFrame(loop);
  }

  function buildTouchControls(gameId) {
    const box = $("touchControls");
    box.innerHTML = "";
    if (gameId === "punch") {
      box.innerHTML = `
        <button class="touch-btn" id="tcLeft">左直拳 (A)</button>
        <button class="touch-btn" id="tcRight">右摆拳 (D)</button>`;
      $("tcLeft").onclick = () => triggerPunch("left");
      $("tcRight").onclick = () => triggerPunch("right");
    } else if (gameId === "blame") {
      box.innerHTML = `
        <button class="touch-btn" id="tcBLeft">← 顶左边</button>
        <button class="touch-btn" id="tcBRight">顶右边 →</button>
        <button class="touch-btn span-2" id="tcBTop">↑ 顶头顶</button>`;
      $("tcBLeft").onclick = () => triggerBlameSwing("left");
      $("tcBRight").onclick = () => triggerBlameSwing("right");
      $("tcBTop").onclick = () => triggerBlameSwing("top");
    } else if (gameId === "stretch") {
      box.innerHTML = `<button class="touch-btn span-2" id="tcHold">按住偷伸懒腰（松开定格）</button>`;
      const b = $("tcHold");
      b.onpointerdown = (e) => { e.preventDefault(); state.spaceHeld = true; };
      b.onpointerup = () => { state.spaceHeld = false; };
      b.onpointerleave = () => { state.spaceHeld = false; };
    } else if (gameId === "calm") {
      box.innerHTML = `<button class="touch-btn span-2" id="tcCalm">按住跟随呼吸稳心态</button>`;
      const b = $("tcCalm");
      b.onpointerdown = (e) => { e.preventDefault(); state.spaceHeld = true; };
      b.onpointerup = () => { state.spaceHeld = false; };
      b.onpointerleave = () => { state.spaceHeld = false; };
    }
  }

  function stopGame(toLobby = false) {
    state.running = false;
    cancelAnimationFrame(state.rafId);
    if (toLobby) wipeTo(() => showView("viewLobby"));
  }

  // ----- Game Actions -----
  function triggerPunch(side) {
    if (!state.running || state.gameId !== "punch") return;
    const now = performance.now();
    if (now - state.lastHitTime < 1400) state.combo++;
    else state.combo = 1;
    state.lastHitTime = now;
    state.hits++;

    const dmg = 10 + Math.min(18, state.combo * 2);
    state.score += dmg;
    state.oppHp = Math.max(0, state.oppHp - 3.5);
    state.bossHead.hitTimer = 0.28;
    state.bossHead.hitDir = side === "left" ? 1 : -1;
    if (side === "left") state.bossHead.punchAnimLeft = 0.22;
    else state.bossHead.punchAnimRight = 0.22;

    if (state.oppHp <= 0) {
      state.oppHp = 100;
      state.bossHead.dizzyTimer = 2.0;
      spawnFloat("K.O.! +50", 320, 140, PAL.sun, 34);
      addFeed("把老板打晕一次！奖励 +50");
      state.score += 50;
      window.sfx.combo();
    } else if (state.combo >= 3 && state.combo % 3 === 0) {
      window.sfx.combo();
    } else {
      window.sfx.punch();
    }

    const hitX = state.bossHead.x + (side === "left" ? -42 : 42);
    const hitY = state.bossHead.y + (Math.random() * 28 - 14);
    state.zoneGlow[side] = 1.0;
    spawnSparks(hitX, hitY, side === "left" ? PAL.coral : PAL.sun, 12);
    spawnFloat(state.combo >= 3 ? `COMBO x${state.combo}` : `+${dmg}`, hitX, hitY - 12, PAL.cream, state.combo >= 3 ? 28 : 22);
    shakeOpponent();
    $("hudScore").textContent = Math.round(state.score);
    addFeed(`${side === "left" ? "左直拳" : "右摆拳"}命中 +${dmg}`);

    if (state.cooldowns.taunt <= 0) {
      const lines = ["哎哟喂！轻点！", "扣你绩效啊！", "这拳带风啊…", "别打脸，下午要开会！", "明天别迟到！"];
      $("oppBubble").textContent = `“${lines[Math.floor(Math.random() * lines.length)]}”`;
      state.cooldowns.taunt = 2.6;
    }
  }

  function triggerBlameSwing(zone) {
    if (!state.running || state.gameId !== "blame") return;
    state.zoneGlow[zone] = 1.0;
    let deflected = false;
    for (let i = state.pots.length - 1; i >= 0; i--) {
      const p = state.pots[i];
      if (!p.hit && (p.zone === zone || (Math.abs(p.x - 320) < 160 && zone === "top"))) {
        p.hit = true;
        p.vx = p.zone === "left" ? -11 : p.zone === "right" ? 11 : (Math.random() > 0.5 ? 8 : -8);
        p.vy = -8;
        state.deflects++;
        state.score += 25;
        state.oppHp = Math.max(0, state.oppHp - 6);
        spawnSparks(p.x, p.y, PAL.plantLight, 10);
        spawnFloat("弹飞 +25", p.x, p.y - 22, PAL.sun, 24);
        addFeed(`顶飞「${p.label}」+25`);
        shakeOpponent();
        window.sfx.deflect();
        deflected = true;
        break;
      }
    }
    if (!deflected) window.sfx.punch();
    $("hudScore").textContent = Math.round(state.score);
  }

  // ----- Main Loop -----
  function loop(ts) {
    if (!state.running) return;
    const dt = Math.min(0.05, (ts - state.lastFrameTs) / 1000);
    state.lastFrameTs = ts;
    state.elapsed += dt;
    state.timeLeft = Math.max(0, GAMES[state.gameId].duration - state.elapsed);

    $("hudTimer").textContent = Math.ceil(state.timeLeft);
    for (const k of Object.keys(state.cooldowns)) {
      state.cooldowns[k] = Math.max(0, state.cooldowns[k] - dt);
    }
    state.zoneGlow.left = Math.max(0, state.zoneGlow.left - dt * 3.2);
    state.zoneGlow.right = Math.max(0, state.zoneGlow.right - dt * 3.2);
    state.zoneGlow.top = Math.max(0, state.zoneGlow.top - dt * 3.2);

    const m = camera.sample();
    ctx.imageSmoothingEnabled = false;

    if (state.gameId === "punch") updatePunch(dt, m, stageCanvas.width, stageCanvas.height);
    else if (state.gameId === "blame") updateBlame(dt, m, stageCanvas.width, stageCanvas.height);
    else if (state.gameId === "stretch") updateStretch(dt, m, stageCanvas.width, stageCanvas.height);
    else if (state.gameId === "calm") updateCalm(dt, m, stageCanvas.width, stageCanvas.height);

    drawFX(dt);

    if (state.timeLeft <= 0) {
      finishGame();
      return;
    }
    state.rafId = requestAnimationFrame(loop);
  }

  // ===== GAME 1: 暴揍老板 PK (Office Boxing Ring, First-Person) =====
  function updatePunch(dt, m, w, h) {
    if (camera.active) {
      if (m.left > 0.28 && state.cooldowns.left <= 0) {
        triggerPunch("left");
        state.cooldowns.left = 0.34;
      }
      if (m.right > 0.28 && state.cooldowns.right <= 0) {
        triggerPunch("right");
        state.cooldowns.right = 0.34;
      }
    }

    const bh = state.bossHead;
    bh.hitTimer = Math.max(0, bh.hitTimer - dt);
    bh.dizzyTimer = Math.max(0, bh.dizzyTimer - dt);
    bh.punchAnimLeft = Math.max(0, bh.punchAnimLeft - dt);
    bh.punchAnimRight = Math.max(0, bh.punchAnimRight - dt);
    bh.x = w / 2;
    bh.y = 192;

    // Cozy office boxing ring backdrop
    PA.rect(ctx, 0, 0, w, 178, PAL.wall);
    // Sunny windows behind the ring
    [40, 250, 460].forEach((wx) => {
      PA.box(ctx, wx, 24, 130, 112, PAL.sky, PAL.woodDark);
      PA.rect(ctx, wx + 4, 28, 122, 30, PAL.skyLight);
      const cx = wx + ((state.elapsed * 16 + wx) % 100);
      PA.rect(ctx, cx, 42, 34, 10, PAL.cream);
      PA.rect(ctx, wx + 64, 28, 4, 104, PAL.wood);
    });
    // Floorboards
    PA.rect(ctx, 0, 178, w, h - 178, PAL.floorA);
    for (let y = 178; y < h; y += 26) {
      PA.rect(ctx, 0, y, w, 2, PAL.floorLine);
    }
    // Red ring mat
    PA.box(ctx, 48, 280, w - 96, 170, "#E7A396", PAL.ink);
    PA.rect(ctx, 64, 294, w - 128, 142, "#EEB5AA");

    // Ring posts & chunky pixel ropes
    PA.box(ctx, 36, 152, 20, 210, PAL.woodDark, PAL.ink);
    PA.box(ctx, w - 56, 152, 20, 210, PAL.woodDark, PAL.ink);
    [192, 232, 272].forEach((ry, idx) => {
      PA.rect(ctx, 56, ry, w - 112, 8, PAL.ink);
      PA.rect(ctx, 56, ry + 2, w - 112, 4, idx === 1 ? PAL.cream : PAL.coral);
    });

    // Potted pixel plants on corners
    PA.drawPlant(ctx, 28, 355, Math.floor(state.elapsed * 3), 0);
    PA.drawPlant(ctx, w - 28, 355, Math.floor(state.elapsed * 3) + 1, 1);

    // Opponent wearing boss mask
    const hitNorm = bh.hitTimer / 0.28;
    const swayX = Math.sin(state.elapsed * 2.0) * 16;
    const bobY = Math.sin(state.elapsed * 3.8) * 5;
    const shakeX = hitNorm > 0 ? Math.sin(hitNorm * Math.PI * 5) * 28 * bh.hitDir : 0;
    const shakeY = hitNorm > 0 ? -Math.sin(hitNorm * Math.PI) * 14 : 0;
    const angle = hitNorm > 0
      ? Math.sin(hitNorm * Math.PI * 3) * 0.28 * bh.hitDir
      : bh.dizzyTimer > 0 ? Math.sin(state.elapsed * 12) * 0.12 : 0;
    const ox = bh.x + swayX + shakeX;
    const oy = bh.y + bobY + shakeY;
    const r = bh.size / 2;

    // Screen shake on big impact
    ctx.save();
    if (hitNorm > 0.4) {
      ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8);
    }

    // Suit torso
    ctx.save();
    ctx.translate(ox, oy + r + 10);
    ctx.rotate(angle * 0.35);
    PA.box(ctx, -112, 0, 224, 168, PAL.suit, PAL.ink);
    PA.rect(ctx, -34, 4, 68, 72, PAL.shirtWhite);
    PA.rect(ctx, -10, 6, 20, 88, PAL.coral);
    PA.box(ctx, 42, 42, 56, 24, PAL.sun, PAL.ink);
    ctx.fillStyle = PAL.ink;
    ctx.font = "900 11px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("戴面具对手", 70, 58);
    ctx.restore();

    // Boss Mask Head
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);
    // Elastic strap
    PA.rect(ctx, -r - 12, -4, (r + 12) * 2, 10, PAL.ink);
    PA.rect(ctx, -r - 10, -2, (r + 10) * 2, 6, PAL.cream);

    // Mask frame (chunky pixel circle/square badge)
    ctx.beginPath();
    ctx.roundRect(-r, -r, r * 2, r * 2, 24);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    if (state.customFaceImg && state.customFaceImg.complete) {
      const img = state.customFaceImg;
      const ratio = Math.max((r * 2) / img.naturalWidth, (r * 2) / img.naturalHeight);
      const dw = img.naturalWidth * ratio;
      const dh = img.naturalHeight * ratio;
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
    } else {
      ctx.fillStyle = PAL.cream;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.font = `${Math.round(bh.size * 0.68)}px -apple-system, Apple Color Emoji, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(state.selectedMask.emoji, 0, 8);
    }
    if (hitNorm > 0) {
      ctx.fillStyle = `rgba(239, 113, 94, ${hitNorm * 0.55})`;
      ctx.fillRect(-r, -r, r * 2, r * 2);
    }
    ctx.restore();

    ctx.lineWidth = 6;
    ctx.strokeStyle = PAL.ink;
    ctx.beginPath();
    ctx.roundRect(-r, -r, r * 2, r * 2, 24);
    ctx.stroke();

    // Label banner above head
    const tag = state.customFaceUrl ? `${state.opponent.name}（老板照片）` : `戴「${state.selectedMask.label}」面具`;
    ctx.font = "900 12px -apple-system, PingFang SC, sans-serif";
    const tw = Math.max(120, ctx.measureText(tag).width + 20);
    PA.box(ctx, -tw / 2, -r - 32, tw, 24, PAL.sun, PAL.ink);
    ctx.fillStyle = PAL.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tag, 0, -r - 20);

    // Dizzy pixel stars on K.O.
    if (bh.dizzyTimer > 0) {
      const a = state.elapsed * 7;
      for (let i = 0; i < 3; i++) {
        const sx = Math.cos(a + i * 2.1) * (r + 16);
        const sy = -r * 0.6 + Math.sin(a + i * 2.1) * 10;
        PA.box(ctx, sx - 6, sy - 6, 12, 12, PAL.sun, PAL.ink);
      }
    }
    ctx.restore();

    // First-person chunky pixel red boxing gloves swooping from bottom corners
    const drawPixelGlove = (side, anim) => {
      const p = anim / 0.22;
      const baseX = side === "left" ? 190 : w - 190;
      const baseY = h - 48;
      const targetX = ox + (side === "left" ? -38 : 38);
      const targetY = oy + 8;
      const ease = p > 0 ? Math.sin(p * Math.PI) : 0;
      const gx = baseX + (targetX - baseX) * ease;
      const gy = baseY + (targetY - baseY) * ease + Math.sin(state.elapsed * 5 + (side === "left" ? 0 : 1.5)) * 6 * (1 - ease);
      const gs = 1 + ease * 0.35;

      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(side === "left" ? gs : -gs, gs);
      // Cuff
      PA.box(ctx, -26, 20, 52, 24, PAL.cream, PAL.ink);
      PA.rect(ctx, -18, 26, 36, 8, PAL.creamDark);
      // Main red glove body
      PA.box(ctx, -34, -30, 68, 54, PAL.coral, PAL.ink);
      PA.rect(ctx, -26, -22, 24, 14, PAL.coralLight);
      PA.rect(ctx, 10, -22, 18, 38, PAL.coralDark);
      // Thumb
      PA.box(ctx, 24, -4, 20, 26, PAL.coral, PAL.ink);
      ctx.restore();
    };
    drawPixelGlove("left", bh.punchAnimLeft);
    drawPixelGlove("right", bh.punchAnimRight);
    ctx.restore();

    // Unmasked user webcam inside retro CRT frame
    drawPixelWebcamPiP(18, h - 126, 144, 106, m, "我（体感）");

    $("oppMeterFill").style.width = `${state.oppHp}%`;
    $("oppMeterVal").textContent = `${Math.round(state.oppHp)}%`;
    $("playerMeterFill").style.width = `${Math.min(100, state.combo * 12)}%`;
    $("playerMeterVal").textContent = `x${state.combo}`;
  }

  // ===== GAME 2: 甩锅大作战 (Chaotic Pixel Office) =====
  function updateBlame(dt, m, w, h) {
    // Warm chaotic pixel office background
    PA.rect(ctx, 0, 0, w, 170, "#F9E7BE");
    PA.rect(ctx, 0, 170, w, h - 170, PAL.floorA);
    for (let y = 170; y < h; y += 28) PA.rect(ctx, 0, y, w, 2, PAL.floorLine);
    // Giant paper stacks decorating left & right
    PA.drawPaperStack(ctx, 26, 340, 14);
    PA.drawPaperStack(ctx, w - 76, 330, 12);
    // Centered desk + pixel worker avatar deflecting
    PA.drawDesk(ctx, 210, 290, 220, 74);
    const workerPose = (state.zoneGlow.left > 0.1 || state.zoneGlow.right > 0.1 || state.zoneGlow.top > 0.1) ? "deflect" : "idle";
    PA.drawWorker(ctx, w / 2, 315, {
      shirt: PAL.sun,
      shirtLight: PAL.sunLight,
      hair: PAL.hairBrown,
      pose: workerPose,
      frame: Math.floor(state.elapsed * 8),
      facing: state.zoneGlow.left > state.zoneGlow.right ? -1 : 1,
      scale: 2.3,
      sweat: true,
    });

    // Spawn flying pots
    if (state.cooldowns.spawn <= 0) {
      const zones = ["left", "right", "top"];
      const zone = zones[Math.floor(Math.random() * zones.length)];
      const label = BLAME_WORDS[Math.floor(Math.random() * BLAME_WORDS.length)];
      const startX = zone === "left" ? 60 : zone === "right" ? w - 60 : w / 2;
      const startY = zone === "top" ? -24 : 70 + Math.random() * 140;
      const targetX = zone === "left" ? 165 : zone === "right" ? w - 165 : w / 2;
      const targetY = zone === "top" ? 130 : 225;
      state.pots.push({
        zone, label, x: startX, y: startY,
        vx: (targetX - startX) * 0.45,
        vy: (targetY - startY) * 0.45 + (zone === "top" ? 95 : 22),
        life: 3.8, hit: false,
      });
      state.cooldowns.spawn = Math.max(0.95, 1.85 - state.elapsed * 0.025);
    }

    // Webcam deflect triggers
    if (camera.active && state.cooldowns.blame <= 0) {
      if (m.left > 0.28 || (m.centroidX < -0.35 && m.overall > 0.16)) {
        triggerBlameSwing("left");
        state.cooldowns.blame = 0.28;
      } else if (m.right > 0.28 || (m.centroidX > 0.35 && m.overall > 0.16)) {
        triggerBlameSwing("right");
        state.cooldowns.blame = 0.28;
      } else if (m.top > 0.26) {
        triggerBlameSwing("top");
        state.cooldowns.blame = 0.28;
      }
    }

    // Subtle zone target boxes
    ctx.save();
    ctx.strokeStyle = PAL.woodDark;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.strokeRect(24, 96, 150, 220);
    ctx.strokeRect(w - 174, 96, 150, 220);
    ctx.strokeRect(210, 24, 220, 106);
    ctx.restore();

    // Update & render flying pixel pots / work bubbles
    for (let i = state.pots.length - 1; i >= 0; i--) {
      const p = state.pots[i];
      p.x += p.vx * dt * 60 * 0.022;
      p.y += p.vy * dt * 60 * 0.022;
      if (p.hit) {
        p.x += p.vx * 1.4;
        p.y += p.vy * 1.4;
      }
      p.life -= dt;

      // Draw pixel frying pan + speech label
      PA.drawFryingPan(ctx, p.x - 56, p.y, p.hit ? state.elapsed * 18 : state.elapsed * 4);
      PA.box(ctx, p.x - 42, p.y - 20, 108, 40, p.hit ? PAL.plantLight : PAL.coral, PAL.ink);
      ctx.fillStyle = p.hit ? PAL.ink : PAL.cream;
      ctx.font = "900 14px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.label, p.x + 12, p.y + 5);

      if (p.life <= 0 || p.y > h + 40 || p.x < -120 || p.x > w + 120) {
        if (!p.hit) {
          state.misses++;
          addFeed(`被「${p.label}」砸中了…`);
          window.sfx.hit();
        }
        state.pots.splice(i, 1);
      }
    }

    drawPixelWebcamPiP(18, h - 126, 144, 106, m, "我（挥手）");

    $("oppMeterFill").style.width = `${Math.min(100, state.deflects * 7)}%`;
    $("oppMeterVal").textContent = `${state.deflects} 锅`;
    $("playerMeterFill").style.width = `${Math.min(100, (state.deflects / Math.max(1, state.deflects + state.misses)) * 100)}%`;
    $("playerMeterVal").textContent = `${state.deflects}飞/${state.misses}砸`;
  }

  // ===== GAME 3: 红灯绿灯：偷摸伸懒腰 (Side-View Sunny Office) =====
  function updateStretch(dt, m, w, h) {
    state.lightTimer -= dt;
    if (state.lightTimer <= 0) {
      if (state.light === "green") {
        state.light = "warn";
        state.lightTimer = 0.9;
        setBanner("黄灯：老板好像要回头了！快收手…", "amber");
        $("oppBubble").textContent = "（椅子嘎吱响了一声…）";
      } else if (state.light === "warn") {
        state.light = "red";
        state.lightTimer = 2.0 + Math.random() * 1.4;
        setBanner("红灯！定格假装认真看文档！", "red");
        $("oppBubble").textContent = "“盯着你：进度怎么样了？”";
        window.sfx.redLight();
      } else {
        state.light = "green";
        state.lightTimer = 3.0 + Math.random() * 1.8;
        setBanner("绿灯！趁老板背身快举手伸懒腰！", "green");
        $("oppBubble").textContent = "（老板背过身泡咖啡…）";
        window.sfx.greenLight();
      }
    }

    const isGreen = state.light === "green";
    const isRed = state.light === "red";
    const activeStretch = camera.active ? m.top > 0.2 : state.spaceHeld;
    const movingOnRed = camera.active ? m.overall > 0.24 : state.spaceHeld;

    // Side-view office lighting changes with traffic light!
    PA.rect(ctx, 0, 0, w, 240, isRed ? "#D8C6C8" : isGreen ? "#F9F0D7" : "#F5E4BA");
    // Big window
    PA.box(ctx, 64, 34, 240, 146, isRed ? "#7FA4BA" : PAL.sky, PAL.woodDark);
    PA.rect(ctx, 68, 38, 232, 34, isRed ? "#9DC0D4" : PAL.skyLight);
    PA.rect(ctx, 180, 38, 6, 138, PAL.wood);
    PA.rect(ctx, 0, 240, w, h - 240, isRed ? "#BFAEA2" : PAL.floorA);

    // Big pixel traffic light mounted on the wall
    PA.box(ctx, 336, 44, 48, 118, PAL.ink, PAL.ink);
    PA.box(ctx, 346, 56, 28, 28, isRed ? PAL.coral : "#593838", PAL.ink);
    PA.box(ctx, 346, 90, 28, 28, state.light === "warn" ? PAL.sun : "#594D2D", PAL.ink);
    PA.box(ctx, 346, 124, 28, 28, isGreen ? PAL.plantLight : "#384E36", PAL.ink);

    // Employee desk on left
    PA.drawDesk(ctx, 78, 294, 178, 72);
    PA.drawMonitor(ctx, 108, 240, 62, 46, Math.floor(state.elapsed * 3), PAL.plantLight);
    PA.drawCoffeeMug(ctx, 198, 276, state.elapsed);
    PA.drawWorker(ctx, 168, 326, {
      shirt: PAL.plant,
      shirtLight: PAL.plantLight,
      hair: PAL.hairDark,
      pose: activeStretch ? "stretch" : "type",
      frame: Math.floor(state.elapsed * 8),
      facing: 1,
      scale: 2.3,
    });
    if (isGreen && activeStretch) {
      // Happy yellow sparkles above stretching hands
      PA.rect(ctx, 136, 212 - (Math.floor(state.elapsed * 8) % 2) * 6, 8, 8, PAL.sun);
      PA.rect(ctx, 196, 216 + (Math.floor(state.elapsed * 8) % 2) * 6, 8, 8, PAL.sunLight);
    }

    // Patrolling Boss NPC on right
    if (isGreen) {
      state.bossPatrolX += state.bossPatrolDir * dt * 55;
      if (state.bossPatrolX < 410) state.bossPatrolDir = 1;
      if (state.bossPatrolX > 560) state.bossPatrolDir = -1;
    }
    PA.drawBoss(ctx, state.bossPatrolX, 378, {
      facing: isRed ? -1 : state.bossPatrolDir,
      frame: isGreen ? Math.floor(state.elapsed * 6) : 0,
      scale: 2.5,
      alert: isRed,
    });

    if (isGreen && activeStretch) {
      state.stretchSeconds += dt;
      state.score += dt * 36;
      state.playerMeter = Math.min(100, state.playerMeter + dt * 45);
      $("hudScore").textContent = Math.round(state.score);
      if (Math.random() < 0.22) spawnSparks(168, 215, PAL.sun, 2);
    } else if (isRed && movingOnRed && state.cooldowns.caught <= 0) {
      state.caughtCount++;
      state.score = Math.max(0, state.score - 25);
      state.oppRage = Math.min(100, state.oppRage + 32);
      state.cooldowns.caught = 1.0;
      $("hudScore").textContent = Math.round(state.score);
      spawnFloat("抓包! -25", 180, 175, PAL.coral, 34);
      addFeed("红灯没定格，被老板盯上了！");
      shakeOpponent();
      window.sfx.caught();
    } else {
      state.playerMeter = Math.max(0, state.playerMeter - dt * 20);
    }

    drawPixelWebcamPiP(w - 162, 18, 144, 106, m, "我（举手）");

    $("oppMeterFill").style.width = `${state.oppRage}%`;
    $("oppMeterVal").textContent = `${Math.round(state.oppRage)}%`;
    $("playerMeterFill").style.width = `${Math.round(state.playerMeter)}%`;
    $("playerMeterVal").textContent = `${state.stretchSeconds.toFixed(1)}s`;
  }

  // ===== GAME 4: 对线降压 (Cozy Lavender Desk & Pixel Breath Ring) =====
  function updateCalm(dt, m, w, h) {
    state.quoteTimer -= dt;
    if (state.quoteTimer <= 0) {
      state.quoteIdx = (state.quoteIdx + 1) % CALM_QUOTES.length;
      $("oppBubble").textContent = CALM_QUOTES[state.quoteIdx];
      state.quoteTimer = 6.0;
      shakeOpponent();
    }

    state.breathClock += dt;
    const cycle = state.breathClock % 10;
    let ringRadius = 64;
    let phaseLabel = "慢吸气";
    let phaseColor = PAL.plant;
    if (cycle < 4) {
      state.breathPhase = "in";
      ringRadius = 56 + (cycle / 4) * 58;
      phaseLabel = `吸气 ${Math.ceil(4 - cycle)}`;
    } else if (cycle < 6) {
      state.breathPhase = "hold";
      ringRadius = 114;
      phaseLabel = `停顿 ${Math.ceil(6 - cycle)}`;
      phaseColor = PAL.sun;
    } else {
      state.breathPhase = "out";
      ringRadius = 114 - ((cycle - 6) / 4) * 58;
      phaseLabel = `呼气 ${Math.ceil(10 - cycle)}`;
      phaseColor = PAL.purple;
    }

    const isCalm = camera.active ? m.center < 0.2 : (state.spaceHeld || state.breathPhase !== "out");
    if (isCalm) {
      state.calmStreak += dt;
      state.score += dt * 16;
      state.playerMeter = Math.min(100, state.playerMeter + dt * 22);
      state.oppRage = Math.min(100, state.oppRage + dt * 6);
      if (state.cooldowns.calmTick <= 0) {
        window.sfx.calmTick();
        state.cooldowns.calmTick = 2.0;
      }
    } else {
      state.playerMeter = Math.max(0, state.playerMeter - dt * 32);
    }
    $("hudScore").textContent = Math.round(state.score);
    setBanner(isCalm ? `稳住心态！${phaseLabel}` : "检测到烦躁晃动！深呼气放松下颌", isCalm ? "green" : "red");

    // Cozy late-afternoon pixel room
    PA.rect(ctx, 0, 0, w, 240, "#EDE8F8");
    PA.box(ctx, 44, 38, 190, 128, "#C7BCEB", PAL.woodDark);
    PA.rect(ctx, 48, 42, 182, 42, "#E4DDF7");
    PA.rect(ctx, 0, 240, w, h - 240, PAL.floorA);
    PA.drawPlant(ctx, 560, 260, Math.floor(state.elapsed * 2), 0);

    // Desk, blinking message monitor & steaming coffee
    PA.drawDesk(ctx, 180, 310, 280, 80);
    PA.drawMonitor(ctx, 210, 250, 74, 52, Math.floor(state.elapsed * 5), PAL.coralLight);
    PA.drawCoffeeMug(ctx, 398, 288, state.elapsed * 1.4);

    // Worker sprite reacting to calmness
    PA.drawWorker(ctx, 326, 336, {
      shirt: PAL.purple,
      shirtLight: PAL.purpleLight,
      hair: PAL.hairBrown,
      pose: isCalm ? "calm" : "idle",
      frame: Math.floor(state.elapsed * 4),
      facing: -1,
      scale: 2.2,
      blink: isCalm,
      sweat: !isCalm,
      glasses: true,
    });

    // Stepped concentric pixel breathing ring in upper-center
    ctx.save();
    ctx.translate(w / 2, 152);
    const steps = 16;
    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.arc(0, 0, ringRadius + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = phaseColor;
    ctx.beginPath();
    ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PAL.cream;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(30, ringRadius - 14), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PAL.ink;
    ctx.font = "900 22px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(phaseLabel, 0, 2);
    // Corner pixel ticks
    for (let i = 0; i < steps; i++) {
      if (i % 4 !== 0) continue;
      const ang = (i / steps) * Math.PI * 2;
      PA.rect(ctx, Math.cos(ang) * (ringRadius + 10) - 3, Math.sin(ang) * (ringRadius + 10) - 3, 6, 6, PAL.cream);
    }
    ctx.restore();

    drawPixelWebcamPiP(18, h - 126, 144, 106, m, "我（稳态）");

    $("oppMeterFill").style.width = `${Math.round(state.oppRage)}%`;
    $("oppMeterVal").textContent = `${Math.round(state.oppRage)}%`;
    $("playerMeterFill").style.width = `${Math.round(state.playerMeter)}%`;
    $("playerMeterVal").textContent = `${state.calmStreak.toFixed(1)}s`;
  }

  function drawFX(dt) {
    // Chunky square pixel sparks
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= dt * 2.2;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      PA.box(ctx, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s, p.color, PAL.ink);
    }

    // Crisp pixel floating score numbers
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y += ft.vy;
      ft.life -= dt * 1.15;
      if (ft.life <= 0) {
        state.floatingTexts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = ft.life;
      ctx.font = `900 ${ft.size}px "Silkscreen", -apple-system, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = PAL.ink;
      ctx.fillText(ft.text, ft.x + 3, ft.y + 3);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  // ----- Result Slip & Celebration Animation -----
  function startCelebrateAnim() {
    const c = $("resultCelebrateCanvas");
    const cx = c.getContext("2d");
    const start = performance.now();
    const tick = (ts) => {
      if (state.view !== "viewResult") return;
      const t = (ts - start) / 1000;
      const f = Math.floor(t * 6);
      cx.imageSmoothingEnabled = false;
      cx.clearRect(0, 0, c.width, c.height);
      // Confetti pixels
      for (let i = 0; i < 6; i++) {
        const px = 8 + ((i * 7 + f * 3) % 34);
        const py = 4 + ((i * 9 + f * 4) % 24);
        cx.fillStyle = [PAL.coral, PAL.sun, PAL.plant, PAL.purple][i % 4];
        cx.fillRect(px, py, 2, 2);
      }
      PA.drawWorker(cx, 24, 42, {
        shirt: state.gameId === "punch" ? PAL.coral : state.gameId === "blame" ? PAL.sun : state.gameId === "stretch" ? PAL.plant : PAL.purple,
        shirtLight: PAL.cream,
        pose: "cheer",
        frame: f,
        blush: true,
        scale: 1,
      });
      state.celebrateAnimId = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(state.celebrateAnimId);
    state.celebrateAnimId = requestAnimationFrame(tick);
  }

  function finishGame() {
    state.running = false;
    cancelAnimationFrame(state.rafId);
    window.sfx.win();

    const cfg = GAMES[state.gameId];
    const pct = Math.min(99, Math.max(12, Math.round(45 + state.score / 12)));
    let headline = "";
    let emojiRow = "";
    let stats = [];

    if (cfg.id === "punch") {
      headline = `你刚暴揍了老板 ${state.hits} 拳！`;
      emojiRow = "🥊" + "💥".repeat(Math.min(5, Math.max(1, Math.floor(state.hits / 6)))) + "🔥";
      stats = [`出拳 ${state.hits} 次`, `活动 35s`];
      state.shareText = `我刚在「工位续命游乐场」暴揍老板 ${state.hits} 拳 ${emojiRow}，击败 ${pct}% 的带薪摸鱼党，顺手松开了斜方肌。`;
    } else if (cfg.id === "blame") {
      headline = `你成功顶飞了 ${state.deflects} 口锅！`;
      emojiRow = "🍳" + "🛡️".repeat(Math.min(5, Math.max(1, Math.floor(state.deflects / 2)))) + "✨";
      stats = [`甩飞 ${state.deflects} 锅`, `失误 ${state.misses} 次`];
      state.shareText = `我刚在「甩锅大作战」顶飞了 ${state.deflects} 口锅 ${emojiRow}，击败 ${pct}% 的打工人！`;
    } else if (cfg.id === "stretch") {
      headline = `你偷摸伸了 ${state.stretchSeconds.toFixed(1)} 秒懒腰！`;
      emojiRow = "🟢🙆".repeat(Math.min(3, Math.max(1, Math.floor(state.stretchSeconds / 3)))) + (state.caughtCount ? "🚨" : "😎");
      stats = [`偷伸 ${state.stretchSeconds.toFixed(1)}s`, `被抓 ${state.caughtCount} 次`];
      state.shareText = `我在老板眼皮底下偷伸了 ${state.stretchSeconds.toFixed(1)} 秒懒腰 ${emojiRow}，击败 ${pct}% 的打工人！`;
    } else {
      headline = `扛住了 ${state.quoteIdx + 1} 轮画饼没破防！`;
      emojiRow = "🌬️😌🧘✨";
      stats = [`冷静 ${state.calmStreak.toFixed(1)}s`, `对抗 ${state.quoteIdx + 1} 轮`];
      state.shareText = `我刚在「对线降压」硬扛了 ${state.quoteIdx + 1} 轮画饼没破防 ${emojiRow}，击败 ${pct}% 的打工人！`;
    }

    $("resultBadge").textContent = `CLEAR · ${cfg.title}`;
    $("resultTitleBadge").textContent = cfg.workerTitle;
    $("resultScoreBig").textContent = Math.round(state.score);
    $("resultHeadline").textContent = headline;
    $("resultSub").textContent = `击败了今日 ${pct}% 的带薪摸鱼党`;
    $("shareEmojiRow").textContent = emojiRow;
    $("twistTitle").textContent = cfg.reveal.title;
    $("twistDesc").textContent = cfg.reveal.desc;
    $("twistStats").innerHTML = [cfg.reveal.category, ...stats]
      .map((s) => `<span class="twist-chip">${s}</span>`)
      .join("");

    showView("viewResult");
    PA.hydrateIcons($("viewResult"));
    startCelebrateAnim();
  }

  // ----- Genki 90s Cooldown Player -----
  function startGenkiSpriteAnim() {
    const c = $("genkiSpriteCanvas");
    const cx = c.getContext("2d");
    const tick = (ts) => {
      if (state.view !== "viewGenki") return;
      const moves = GAMES[state.gameId || "punch"].genkiMoves;
      const mv = moves[state.genkiStep];
      const f = Math.floor(ts / 350);
      cx.imageSmoothingEnabled = false;
      cx.clearRect(0, 0, c.width, c.height);
      PA.drawDesk(cx, 12, 34, 40, 12);
      PA.drawWorker(cx, 32, 44, {
        shirt: PAL.plant,
        shirtLight: PAL.plantLight,
        pose: mv.pose || "stretch",
        frame: f,
        scale: 1,
        blush: true,
        blink: mv.pose === "calm",
      });
      state.genkiAnimId = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(state.genkiAnimId);
    state.genkiAnimId = requestAnimationFrame(tick);
  }

  function openGenkiCooldown() {
    state.genkiStep = 0;
    state.genkiPaused = false;
    loadGenkiStep(0);
    showView("viewGenki");
    startGenkiSpriteAnim();
    clearInterval(state.genkiTimerId);
    state.genkiTimerId = setInterval(tickGenki, 1000);
  }

  function loadGenkiStep(idx) {
    const moves = GAMES[state.gameId || "punch"].genkiMoves;
    state.genkiStep = Math.max(0, Math.min(moves.length - 1, idx));
    const mv = moves[state.genkiStep];
    state.genkiSecLeft = mv.sec;
    $("genkiMoveName").textContent = mv.name;
    $("genkiMoveTip").textContent = mv.tip;
    $("btnGenkiToggle").textContent = state.genkiPaused ? "继续" : "暂停";
    renderGenkiTimer();
    $("genkiStepDots").innerHTML = moves
      .map((_, i) => `<div class="genki-step-pill ${i < state.genkiStep ? "done" : i === state.genkiStep ? "active" : ""}"></div>`)
      .join("");
  }

  function renderGenkiTimer() {
    const s = Math.max(0, state.genkiSecLeft);
    $("genkiTimer").textContent = `00:${String(s).padStart(2, "0")}`;
    const total = GAMES[state.gameId || "punch"].genkiMoves[state.genkiStep].sec;
    $("genkiBarFill").style.width = `${((total - s) / total) * 100}%`;
  }

  function tickGenki() {
    if (state.view !== "viewGenki" || state.genkiPaused) return;
    state.genkiSecLeft--;
    if (state.genkiSecLeft <= 0) {
      const moves = GAMES[state.gameId || "punch"].genkiMoves;
      if (state.genkiStep + 1 < moves.length) {
        window.sfx.greenLight();
        loadGenkiStep(state.genkiStep + 1);
      } else {
        clearInterval(state.genkiTimerId);
        window.sfx.win();
        $("genkiMoveName").textContent = "90 秒工位重启完成！";
        $("genkiMoveTip").textContent = "肩背是不是轻快了一点？这就是 Genki 想陪你每天做的最小单位轻活动。";
        $("genkiTimer").textContent = "DONE";
        $("genkiBarFill").style.width = "100%";
      }
    } else {
      renderGenkiTimer();
    }
  }

  // ----- Wire Lobby Zones (Hover + Mobile Tap Preview) -----
  document.querySelectorAll(".zone-anchor").forEach((anchor) => {
    const id = anchor.dataset.game;
    anchor.addEventListener("mouseenter", () => window.OfficeLobby.setHovered(id));
    anchor.addEventListener("mouseleave", () => window.OfficeLobby.setHovered(null));
    anchor.addEventListener("focusin", () => window.OfficeLobby.setHovered(id));
    anchor.addEventListener("focusout", () => window.OfficeLobby.setHovered(null));

    const plaque = anchor.querySelector(".zone-plaque");
    plaque.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasOpen = anchor.classList.contains("open");
      document.querySelectorAll(".zone-anchor").forEach((z) => z.classList.remove("open"));
      if (!wasOpen) {
        anchor.classList.add("open");
        window.OfficeLobby.setHovered(id);
      } else {
        openMatchmaking(id);
      }
    });
  });

  document.querySelectorAll("[data-start-game]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".zone-anchor").forEach((z) => z.classList.remove("open"));
      openMatchmaking(btn.dataset.startGame);
    });
  });

  document.addEventListener("click", () => {
    if (state.view === "viewLobby") {
      document.querySelectorAll(".zone-anchor").forEach((z) => z.classList.remove("open"));
      window.OfficeLobby.setHovered(null);
    }
  });

  // ----- Common Controls -----
  $("btnHome").onclick = () => {
    stopGame(false);
    clearInterval(state.genkiTimerId);
    clearTimeout(state.matchTimerId);
    wipeTo(() => showView("viewLobby"));
  };
  $("btnCancelMatch").onclick = () => {
    clearTimeout(state.matchTimerId);
    wipeTo(() => showView("viewLobby"));
  };
  $("btnExitArena").onclick = () => stopGame(true);
  $("btnEnableAndStart").onclick = () => startGame(true);
  $("btnFallbackStart").onclick = () => startGame(false);
  $("btnPlayAgain").onclick = () => openMatchmaking(state.gameId);
  $("btnBackToLobby").onclick = () => wipeTo(() => showView("viewLobby"));
  $("btnOpenGenki").onclick = openGenkiCooldown;
  $("btnCloseGenki").onclick = () => {
    clearInterval(state.genkiTimerId);
    wipeTo(() => showView("viewLobby"));
  };
  $("btnGenkiPrev").onclick = () => loadGenkiStep(state.genkiStep - 1);
  $("btnGenkiNext").onclick = () => loadGenkiStep(state.genkiStep + 1);
  $("btnGenkiToggle").onclick = () => {
    state.genkiPaused = !state.genkiPaused;
    $("btnGenkiToggle").textContent = state.genkiPaused ? "继续" : "暂停";
  };

  $("btnCameraStatus").onclick = async () => {
    window.sfx.unlock();
    if (camera.active) {
      camera.stop();
      showToast("已关闭摄像头");
    } else {
      const ok = await camera.start();
      showToast(ok ? "摄像头已开启（仅本地计算）" : camera.error || "开启失败", 3000);
    }
    updateCameraBadge();
  };

  $("btnMute").onclick = () => {
    const muted = window.sfx.toggleMute();
    $("muteIcon").setAttribute("data-pixel-icon", muted ? "mute" : "sound");
    PA.hydrateIcons($("btnMute"));
  };

  $("sensitivitySlider").oninput = (e) => camera.setSensitivity(e.target.value);

  $("customFaceInput").onchange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.customFaceUrl = reader.result;
      const img = new Image();
      img.src = reader.result;
      state.customFaceImg = img;
      $("matchOppAvatar").innerHTML = `<img src="${reader.result}" style="width:42px;height:42px;border:2px solid #382d32;object-fit:cover;" />`;
      $("matchOppName").textContent = "自定义老板（本地）";
      showToast("头像已仅在本地加载，开局会戴在对面玩家脸上！");
      renderMaskOptions();
    };
    reader.readAsDataURL(file);
  };

  $("btnCopyShare").onclick = async () => {
    try {
      await navigator.clipboard.writeText(state.shareText);
      showToast("战绩串已复制！去群里挑衅同事吧");
    } catch {
      showToast(state.shareText, 3500);
    }
  };

  // Keyboard controls
  window.addEventListener("keydown", (e) => {
    if (!state.running) return;
    if (e.code === "KeyA" && state.gameId === "punch") triggerPunch("left");
    if (e.code === "KeyD" && state.gameId === "punch") triggerPunch("right");
    if (e.code === "ArrowLeft" && state.gameId === "blame") triggerBlameSwing("left");
    if (e.code === "ArrowRight" && state.gameId === "blame") triggerBlameSwing("right");
    if (e.code === "ArrowUp" && state.gameId === "blame") triggerBlameSwing("top");
    if (e.code === "Space") {
      e.preventDefault();
      state.spaceHeld = true;
    }
  });
  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") state.spaceHeld = false;
  });

  // Boot!
  PA.hydrateIcons();
  updateCameraBadge();
  window.OfficeLobby.init($("officeCanvas"));
  window.OfficeLobby.start();
})();
