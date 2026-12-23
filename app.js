// 工位续命游乐场 · Genki Web 前置互动 Demo
(() => {
  const $ = (id) => document.getElementById(id);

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
      duration: 35,
      keyHint: "键盘 A / D 或点击下方按钮出拳",
      oppMeterLabel: "老板血量",
      playerMeterLabel: "连击气势",
      reveal: {
        title: "你刚才其实完成了一组「无接触轻空击」",
        desc: "左右交替出拳会自然带动肩袖、上背与胸椎转动，促进上半身血液循环，比刷短视频提神多了。",
        category: "第 5 类 · 提神与情绪宣泄",
      },
      genkiMoves: [
        { emoji: "🙆", name: "坐姿胸背打开", tip: "双手放脑后或椅背，呼气轻轻打开胸口，感受肩前放松。", sec: 30 },
        { emoji: "🤷", name: "慢速耸肩卸力", tip: "吸气时双肩轻提向耳朵，呼气一口气彻底沉下来，重复 5 次。", sec: 30 },
        { emoji: "🤸", name: "坐姿左右轻转", tip: "一手扶椅子扶手，另一手轻搭膝盖，吐气轻柔转向上身后方。", sec: 30 },
      ],
    },
    blame: {
      id: "blame",
      title: "甩锅大作战",
      duration: 35,
      keyHint: "键盘 ← ↑ → 或偏头 / 挥手顶飞飞锅",
      oppMeterLabel: "对手接锅压力",
      playerMeterLabel: "甩锅手感",
      reveal: {
        title: "你刚才其实完成了「颈侧松解 + 胸椎左右转动」",
        desc: "左右闪躲和顶飞飞锅的动作，顺手帮你松开了盯屏幕盯到僵硬的斜方肌和上背。",
        category: "第 2 类 · 拉伸与松解",
      },
      genkiMoves: [
        { emoji: "😌", name: "颈侧轻柔倾斜", tip: "右耳轻轻靠近右肩，左肩往下沉，不强拉，呼吸 3 次后换边。", sec: 30 },
        { emoji: "🔄", name: "双腕画圈放松", tip: "握空拳或张开五指，手腕慢慢顺时针、逆时针各转 8 圈。", sec: 30 },
        { emoji: "👀", name: "眼眶远眺松弛", tip: "视线离开屏幕看远处 5 秒，再闭眼轻按眉骨与太阳穴。", sec: 30 },
      ],
    },
    stretch: {
      id: "stretch",
      title: "红灯绿灯：偷摸伸懒腰",
      duration: 35,
      keyHint: "绿灯举手晃动 / 按住空格；红灯立刻定格！",
      oppMeterLabel: "老板怀疑值",
      playerMeterLabel: "摸鱼爽度条",
      reveal: {
        title: "你刚才其实完成了「坐姿胸背开合 + 斜方肌松解」",
        desc: "绿灯举高伸懒腰、红灯沉肩定格的节奏，正好帮久坐发紧的肩背做了一次间歇性激活。",
        category: "第 6 类 · 日常微动与趣玩",
      },
      genkiMoves: [
        { emoji: "🙌", name: "双手托天轻伸", tip: "坐姿十指交扣慢慢向上推，下巴微收，保持自然呼吸。", sec: 30 },
        { emoji: "🦋", name: "坐姿肩胛后收", tip: "手肘微屈贴近身体，轻轻把两侧肩胛骨往脊柱方向靠拢。", sec: 30 },
        { emoji: "🪑", name: "椅子轻猫牛式", tip: "双手扶膝盖，吸气微挺胸抬头，呼气轻轻含胸低头。", sec: 30 },
      ],
    },
    calm: {
      id: "calm",
      title: "对线降压：谁先破防谁输",
      duration: 36,
      keyHint: "保持头部稳定放松；呼气时可按住空格加稳",
      oppMeterLabel: "对手破防度",
      playerMeterLabel: "我的冷静值",
      reveal: {
        title: "你刚才其实完成了「盒式呼吸 + 面部下颌放松」",
        desc: "在离谱语录轰炸下保持慢吸慢呼和表情松弛，正好把紧绷的交感神经拉回了稳态。",
        category: "第 1 类 · 呼吸与静心",
      },
      genkiMoves: [
        { emoji: "🌬️", name: "4-2-4 慢呼吸", tip: "鼻子轻吸 4 秒，停留 2 秒，嘴唇微张慢慢呼出 4 秒。", sec: 30 },
        { emoji: "😮‍💨", name: "下颌与眉头松解", tip: "舌尖轻抵上颚，上下牙微微分开，让紧咬的腮帮子彻底松掉。", sec: 30 },
        { emoji: "🧘", name: "闭眼身体扫描", tip: "从头顶到双肩再到双手，跟着呼气默念“先放下”。", sec: 30 },
      ],
    },
  };

  // ----- State -----
  const state = {
    view: "lobby",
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
    cooldowns: { left: 0, right: 0, blame: 0, taunt: 0, spawn: 0, phase: 0, caught: 0, calmTick: 0 },
    // Blame game objects
    pots: [],
    // Stretch game state
    light: "green", // green | warn | red
    lightTimer: 0,
    // Calm game state
    breathPhase: "in", // in | hold | out
    breathClock: 0,
    quoteIdx: 0,
    quoteTimer: 0,
    // Genki cooldown
    genkiStep: 0,
    genkiSecLeft: 30,
    genkiPaused: false,
    genkiTimerId: null,
    // Animation
    rafId: null,
    lastFrameTs: 0,
    // Match timeout
    matchTimerId: null,
    // Latest share text
    shareText: "",
  };

  const camera = new window.CameraMotionEngine($("webcamVideo"), $("motionCanvas"));
  const stageCanvas = $("stageCanvas");
  const ctx = stageCanvas.getContext("2d");

  // ----- Helpers -----
  function showView(viewId) {
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    $(viewId).classList.add("active");
    state.view = viewId;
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
      dot.className = "status-dot on";
      txt.textContent = "摄像头已开启（本地）";
    } else if (camera.error) {
      dot.className = "status-dot err";
      txt.textContent = "未连接摄像头";
    } else {
      dot.className = "status-dot";
      txt.textContent = "未开启摄像头";
    }
  }

  function addFeed(msg) {
    const feed = $("liveFeed");
    const div = document.createElement("div");
    div.className = "feed-item";
    div.textContent = msg;
    feed.prepend(div);
    while (feed.children.length > 4) feed.lastChild.remove();
  }

  function setBanner(text, tone = "") {
    const b = $("stageBanner");
    b.textContent = text;
    b.className = "stage-banner" + (tone ? " " + tone : "");
  }

  function spawnFloat(text, x, y, color = "#fff", size = 24) {
    state.floatingTexts.push({ text, x, y, vy: -1.4, life: 1.0, color, size });
  }

  function spawnSparks(x, y, color = "#ffb84d", count = 12) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 5.5;
      state.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 4,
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
    $("oppName").textContent = state.gameId === "punch" ? (state.customFaceUrl ? "自定义老板" : state.selectedMask.label) : state.opponent.name;
  }

  // ----- Matchmaking -----
  function openMatchmaking(gameId) {
    window.sfx.unlock();
    state.gameId = gameId;
    const cfg = GAMES[gameId];
    showView("viewMatch");

    $("matchSpinner").className = "match-spinner";
    $("matchTitle").textContent = `正在匹配「${cfg.title}」对手…`;
    $("matchSub").textContent = "寻找同样不想上班的打工人";
    $("matchOppAvatar").textContent = "❓";
    $("matchOppName").textContent = "匹配中…";
    $("matchOppTag").textContent = "";
    $("maskPicker").classList.add("hidden");
    $("cameraGate").classList.add("hidden");

    // Pick random opponent
    clearTimeout(state.matchTimerId);
    const chosen = OPPONENTS[Math.floor(Math.random() * OPPONENTS.length)];
    state.opponent = chosen;

    let ticks = 0;
    const shuffle = setInterval(() => {
      const r = OPPONENTS[ticks % OPPONENTS.length];
      $("matchOppAvatar").textContent = r.emoji;
      $("matchOppName").textContent = r.name;
      ticks++;
    }, 110);

    state.matchTimerId = setTimeout(() => {
      clearInterval(shuffle);
      $("matchSpinner").className = "match-spinner done";
      $("matchTitle").textContent = "匹配成功！准备开整";
      $("matchSub").textContent = "已模拟真实打工人对手，随时开局";
      $("matchOppAvatar").textContent = chosen.emoji;
      $("matchOppName").textContent = chosen.name;
      $("matchOppTag").textContent = chosen.tag;

      if (gameId === "punch") {
        renderMaskOptions();
        $("maskPicker").classList.remove("hidden");
      }
      $("cameraGate").classList.remove("hidden");
      $("gateHint").textContent = camera.active
        ? "摄像头已就绪！点击直接进入体感对局"
        : "建议开启摄像头以获得完整体感体验（画面仅本地处理）";
      $("btnEnableAndStart").textContent = camera.active ? "直接开始体感对局 →" : "📷 开启摄像头并开始";
    }, 850);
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
      $("btnEnableAndStart").textContent = "正在请求摄像头权限…";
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
    state.cooldowns = { left: 0, right: 0, blame: 0, taunt: 0, spawn: 0.6, phase: 0, caught: 0, calmTick: 0 };
    state.light = "green";
    state.lightTimer = 3.2;
    state.breathPhase = "in";
    state.breathClock = 0;
    state.quoteIdx = 0;
    state.quoteTimer = 5.5;

    $("hudGameTitle").textContent = cfg.title;
    $("hudTimer").textContent = cfg.duration;
    $("hudScore").textContent = "0";
    $("oppMeterLabel").textContent = cfg.oppMeterLabel;
    $("playerMeterLabel").textContent = cfg.playerMeterLabel;
    $("keyHint").textContent = cfg.keyHint;
    $("modePill").textContent = camera.active ? "📷 摄像头体感识别中" : "⌨ 键鼠体验模式";
    $("liveFeed").innerHTML = "";
    renderOpponentFace();
    buildTouchControls(cfg.id);

    if (cfg.id === "punch") {
      setBanner("对着左右两侧快速出拳！", "amber");
      $("oppBubble").textContent = "“我就站这儿，看你能坚持几秒！”";
    } else if (cfg.id === "blame") {
      setBanner("锅飞来了！偏头或挥手顶回去", "amber");
      $("oppBubble").textContent = "“这个需求很简单，明天给我？”";
    } else if (cfg.id === "stretch") {
      setBanner("🟢 绿灯：快举手伸懒腰！", "green");
      $("oppBubble").textContent = "（老板正低头看手机…）";
      window.sfx.greenLight();
    } else if (cfg.id === "calm") {
      setBanner("吸气 4 秒… 稳住别破防", "green");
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
        <button class="touch-btn" id="tcLeft">👊 左直拳 (A)</button>
        <button class="touch-btn" id="tcRight">🤜 右摆拳 (D)</button>`;
      $("tcLeft").onclick = () => triggerPunch("left");
      $("tcRight").onclick = () => triggerPunch("right");
    } else if (gameId === "blame") {
      box.innerHTML = `
        <button class="touch-btn" id="tcBLeft">⬅️ 顶左边 (←)</button>
        <button class="touch-btn" id="tcBRight">➡️ 顶右边 (→)</button>
        <button class="touch-btn span-2" id="tcBTop">⬆️ 顶头顶 (↑)</button>`;
      $("tcBLeft").onclick = () => triggerBlameSwing("left");
      $("tcBRight").onclick = () => triggerBlameSwing("right");
      $("tcBTop").onclick = () => triggerBlameSwing("top");
    } else if (gameId === "stretch") {
      box.innerHTML = `<button class="touch-btn span-2" id="tcHold">🙆 按住偷摸伸懒腰（松开定格）</button>`;
      const b = $("tcHold");
      const down = (e) => { e.preventDefault(); state.spaceHeld = true; };
      const up = () => { state.spaceHeld = false; };
      b.onpointerdown = down; b.onpointerup = up; b.onpointerleave = up;
    } else if (gameId === "calm") {
      box.innerHTML = `<button class="touch-btn span-2" id="tcCalm">😮‍💨 按住跟随呼吸节奏稳心态</button>`;
      const b = $("tcCalm");
      const down = (e) => { e.preventDefault(); state.spaceHeld = true; };
      const up = () => { state.spaceHeld = false; };
      b.onpointerdown = down; b.onpointerup = up; b.onpointerleave = up;
    }
  }

  function stopGame(toLobby = false) {
    state.running = false;
    cancelAnimationFrame(state.rafId);
    if (toLobby) showView("viewLobby");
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
    // Smack the opponent wearing the boss mask + animate first-person flying fist
    state.bossHead.hitTimer = 0.28;
    state.bossHead.hitDir = side === "left" ? 1 : -1;
    if (side === "left") state.bossHead.punchAnimLeft = 0.22;
    else state.bossHead.punchAnimRight = 0.22;
    if (state.oppHp <= 0) {
      state.oppHp = 100;
      state.bossHead.dizzyTimer = 2.0;
      spawnFloat("K.O.! 满血复活!", 320, 180, "#ffb84d", 34);
      addFeed("🔥 把老板打晕一次，奖励 +50！");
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
    spawnSparks(hitX, hitY, side === "left" ? "#ff6b6b" : "#ffb84d", 14);
    spawnFloat(state.combo >= 3 ? `连击 x${state.combo} +${dmg}` : `暴击 +${dmg}`, hitX, hitY - 12, "#fff", state.combo >= 3 ? 28 : 22);
    shakeOpponent();
    $("hudScore").textContent = Math.round(state.score);
    addFeed(`${side === "left" ? "左直拳" : "右摆拳"}命中！+${dmg}`);

    if (state.cooldowns.taunt <= 0) {
      const lines = ["哎哟喂！轻点轻点！", "扣你绩效啊！", "这拳带风啊…", "别打脸，下午要开会！", "有本事明天别迟到！"];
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
      if (!p.hit && (p.zone === zone || Math.abs(p.x - 320) < 160 && zone === "top")) {
        p.hit = true;
        p.vx = (p.zone === "left" ? -10 : p.zone === "right" ? 10 : (Math.random() > 0.5 ? 8 : -8));
        p.vy = -8;
        state.deflects++;
        state.score += 25;
        state.oppHp = Math.max(0, state.oppHp - 6);
        spawnSparks(p.x, p.y, "#38e2b2", 12);
        spawnFloat("甩飞 +25", p.x, p.y - 20, "#38e2b2", 24);
        addFeed(`成功顶飞「${p.label}」`);
        shakeOpponent();
        window.sfx.deflect();
        deflected = true;
        break;
      }
    }
    if (!deflected) {
      window.sfx.punch();
    }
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
    const w = stageCanvas.width;
    const h = stageCanvas.height;

    // 1. Background: for Punch game use first-person opponent arena + small user PiP
    if (state.gameId !== "punch") {
      camera.drawVideo(ctx, w, h);
    }

    // 2. Game-specific update + overlay
    if (state.gameId === "punch") updatePunch(dt, m, w, h);
    else if (state.gameId === "blame") updateBlame(dt, m, w, h);
    else if (state.gameId === "stretch") updateStretch(dt, m, w, h);
    else if (state.gameId === "calm") updateCalm(dt, m, w, h);

    // 3. Shared FX
    drawFX(dt);

    if (state.timeLeft <= 0) {
      finishGame();
      return;
    }
    state.rafId = requestAnimationFrame(loop);
  }

  function updatePunch(dt, m, w, h) {
    const trigger = 0.28;
    if (camera.active) {
      if (m.left > trigger && state.cooldowns.left <= 0) {
        triggerPunch("left");
        state.cooldowns.left = 0.34;
      }
      if (m.right > trigger && state.cooldowns.right <= 0) {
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
    bh.y = 188;

    // 1. First-person stylized arena backdrop (office-meets-boxing-ring)
    const bgGrad = ctx.createRadialGradient(w / 2, 175, 40, w / 2, 240, 420);
    bgGrad.addColorStop(0, "#2b3248");
    bgGrad.addColorStop(0.55, "#191e2c");
    bgGrad.addColorStop(1, "#0d1018");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Spotlight cone
    ctx.save();
    const spot = ctx.createLinearGradient(w / 2, 0, w / 2, h);
    spot.addColorStop(0, "rgba(255, 184, 77, 0.16)");
    spot.addColorStop(1, "rgba(255, 184, 77, 0)");
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 90, 0);
    ctx.lineTo(w / 2 + 90, 0);
    ctx.lineTo(w / 2 + 250, h);
    ctx.lineTo(w / 2 - 250, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Subtle boxing ropes behind opponent
    ctx.save();
    [195, 250, 305].forEach((ry) => {
      ctx.strokeStyle = ry === 250 ? "rgba(255, 107, 107, 0.25)" : "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, ry);
      ctx.lineTo(w, ry);
      ctx.stroke();
    });
    ctx.restore();

    // 2. Simulated opponent across from you wearing your boss's mask
    const hitNorm = bh.hitTimer / 0.28;
    const idleBobY = Math.sin(state.elapsed * 3.4) * 5;
    const idleSwayX = Math.sin(state.elapsed * 1.9) * 14;
    const shakeX = hitNorm > 0 ? Math.sin(hitNorm * Math.PI * 5) * 26 * bh.hitDir : 0;
    const shakeY = hitNorm > 0 ? -Math.sin(hitNorm * Math.PI) * 14 : 0;
    const angle = hitNorm > 0
      ? Math.sin(hitNorm * Math.PI * 3) * 0.28 * bh.hitDir
      : bh.dizzyTimer > 0
      ? Math.sin(state.elapsed * 12) * 0.12
      : Math.sin(state.elapsed * 1.9) * 0.03;
    const oppCenterX = bh.x + idleSwayX + shakeX;
    const oppCenterY = bh.y + idleBobY + shakeY;
    const r = bh.size / 2;

    // Opponent torso (suit + shirt + tie)
    ctx.save();
    ctx.translate(oppCenterX, oppCenterY + r + 14);
    ctx.rotate(angle * 0.4);
    // Shoulders / jacket
    ctx.fillStyle = "#1f2433";
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-118, 0, 236, 175, [72, 72, 20, 20]);
    ctx.fill();
    ctx.stroke();
    // White shirt V
    ctx.fillStyle = "#e8edf7";
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.lineTo(34, 0);
    ctx.lineTo(0, 74);
    ctx.closePath();
    ctx.fill();
    // Red tie
    ctx.fillStyle = "#ff5c6c";
    ctx.beginPath();
    ctx.moveTo(-10, 4);
    ctx.lineTo(10, 4);
    ctx.lineTo(16, 86);
    ctx.lineTo(0, 108);
    ctx.lineTo(-16, 86);
    ctx.closePath();
    ctx.fill();
    // Name badge on chest
    ctx.fillStyle = "rgba(255,184,77,0.9)";
    ctx.beginPath();
    ctx.roundRect(38, 44, 62, 22, 6);
    ctx.fill();
    ctx.fillStyle = "#151821";
    ctx.font = "800 10px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("对手·戴面具", 69, 55);
    ctx.restore();

    // Opponent's head wearing the boss mask
    ctx.save();
    ctx.translate(oppCenterX, oppCenterY);
    ctx.rotate(angle);
    ctx.scale(hitNorm > 0 ? 1 + hitNorm * 0.14 : 1, hitNorm > 0 ? 1 - hitNorm * 0.06 : 1);

    // Elastic strap hint behind head
    ctx.strokeStyle = "#f4f6fb";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-r - 6, 4);
    ctx.lineTo(r + 6, 4);
    ctx.stroke();

    // Glow halo
    ctx.beginPath();
    ctx.arc(0, 0, r + 8, 0, Math.PI * 2);
    ctx.fillStyle = hitNorm > 0 ? "rgba(255, 71, 87, 0.58)" : "rgba(255, 184, 77, 0.25)";
    ctx.fill();

    // Circular mask face
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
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
      ctx.fillStyle = "#2b3042";
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.font = `${Math.round(bh.size * 0.68)}px -apple-system, Apple Color Emoji, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(state.selectedMask.emoji, 0, 6);
    }
    if (hitNorm > 0) {
      ctx.fillStyle = `rgba(255, 71, 87, ${hitNorm * 0.48})`;
      ctx.fillRect(-r, -r, r * 2, r * 2);
    }
    ctx.restore();

    ctx.lineWidth = 5;
    ctx.strokeStyle = hitNorm > 0 ? "#ff4757" : "#ffb84d";
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    // Mask label pill
    const maskTag = state.customFaceUrl ? `${state.opponent.name}（戴着老板面具）` : `${state.opponent.name} · 戴「${state.selectedMask.label}」面具`;
    ctx.font = "800 12px -apple-system, PingFang SC, sans-serif";
    const tw = Math.max(110, ctx.measureText(maskTag).width + 20);
    ctx.fillStyle = "rgba(15, 17, 23, 0.88)";
    ctx.beginPath();
    ctx.roundRect(-tw / 2, -r - 28, tw, 24, 999);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,184,77,0.7)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(maskTag, 0, -r - 16);

    // Dizzy stars on K.O.
    if (bh.dizzyTimer > 0) {
      ctx.font = "28px -apple-system, Apple Color Emoji, sans-serif";
      const starA = state.elapsed * 6;
      ctx.fillText("💫", Math.cos(starA) * (r + 14), -r * 0.68 + Math.sin(starA) * 8);
      ctx.fillText("⭐", Math.cos(starA + Math.PI) * (r + 14), -r * 0.68 + Math.sin(starA + Math.PI) * 8);
    }
    ctx.restore();

    // 3. First-person punching fists swooping from YOUR side
    const drawFist = (side, anim) => {
      const p = anim / 0.22; // 1 -> 0
      const baseX = side === "left" ? 130 : w - 130;
      const baseY = h - 42;
      const targetX = oppCenterX + (side === "left" ? -38 : 38);
      const targetY = oppCenterY + 6;
      const ease = p > 0 ? Math.sin(p * Math.PI) : 0;
      const fx = baseX + (targetX - baseX) * ease;
      const fy = baseY + (targetY - baseY) * ease + Math.sin(state.elapsed * 5 + (side === "left" ? 0 : 1.5)) * 6 * (1 - ease);
      const fScale = 1 + ease * 0.35;

      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(side === "left" ? fScale : -fScale, fScale);
      ctx.font = "84px -apple-system, Apple Color Emoji, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🥊", 0, 0);
      ctx.restore();
    };
    drawFist("left", bh.punchAnimLeft);
    drawFist("right", bh.punchAnimRight);

    // 4. Small unmasked user webcam PiP in bottom-left corner
    const pipW = 148;
    const pipH = 110;
    const pipX = 16;
    const pipY = h - pipH - 16;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(pipX, pipY, pipW, pipH, 14);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    if (camera.active && camera.video.readyState >= 2) {
      ctx.save();
      ctx.translate(pipX + pipW, pipY);
      ctx.scale(-1, 1);
      ctx.drawImage(camera.video, 0, 0, pipW, pipH);
      ctx.restore();
    } else {
      ctx.fillStyle = "#161b29";
      ctx.fillRect(pipX, pipY, pipW, pipH);
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.font = "600 11px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("键鼠出拳中", pipX + pipW / 2, pipY + pipH / 2 + 4);
    }
    // Live L/R motion bars inside PiP
    ctx.fillStyle = `rgba(255,107,107,${Math.min(0.6, m.left * 0.6)})`;
    ctx.fillRect(pipX, pipY, pipW * 0.3, pipH);
    ctx.fillStyle = `rgba(255,184,77,${Math.min(0.6, m.right * 0.6)})`;
    ctx.fillRect(pipX + pipW * 0.7, pipY, pipW * 0.3, pipH);
    ctx.restore();

    ctx.strokeStyle = "rgba(56,226,178,0.8)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(pipX, pipY, pipW, pipH, 14);
    ctx.stroke();

    ctx.fillStyle = "rgba(15,17,23,0.82)";
    ctx.beginPath();
    ctx.roundRect(pipX + 8, pipY + 8, 52, 18, 999);
    ctx.fill();
    ctx.fillStyle = "#38e2b2";
    ctx.font = "700 10px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("我（体感）", pipX + 34, pipY + 20);
    ctx.restore();

    // HUD meters
    $("oppMeterFill").style.width = `${state.oppHp}%`;
    $("oppMeterVal").textContent = `${Math.round(state.oppHp)}%`;
    const comboPct = Math.min(100, state.combo * 12);
    $("playerMeterFill").style.width = `${comboPct}%`;
    $("playerMeterVal").textContent = `x${state.combo}`;
  }

  function updateBlame(dt, m, w, h) {
    // Spawn flying pots
    if (state.cooldowns.spawn <= 0) {
      const zones = ["left", "right", "top"];
      const zone = zones[Math.floor(Math.random() * zones.length)];
      const label = BLAME_WORDS[Math.floor(Math.random() * BLAME_WORDS.length)];
      const startX = zone === "left" ? 70 : zone === "right" ? w - 70 : w / 2;
      const startY = zone === "top" ? -24 : 80 + Math.random() * 140;
      const targetX = zone === "left" ? 150 : zone === "right" ? w - 150 : w / 2;
      const targetY = zone === "top" ? 120 : 230;
      state.pots.push({
        zone,
        label,
        x: startX,
        y: startY,
        vx: (targetX - startX) * 0.45,
        vy: (targetY - startY) * 0.45 + (zone === "top" ? 95 : 22),
        life: 3.8,
        hit: false,
      });
      state.cooldowns.spawn = Math.max(0.95, 1.85 - state.elapsed * 0.025);
    }

    // Webcam triggers
    if (camera.active && state.cooldowns.blame <= 0) {
      if (m.left > 0.28 || m.centroidX < -0.35 && m.overall > 0.16) {
        triggerBlameSwing("left");
        state.cooldowns.blame = 0.28;
      } else if (m.right > 0.28 || m.centroidX > 0.35 && m.overall > 0.16) {
        triggerBlameSwing("right");
        state.cooldowns.blame = 0.28;
      } else if (m.top > 0.26) {
        triggerBlameSwing("top");
        state.cooldowns.blame = 0.28;
      }
    }

    // Draw zone guides
    ctx.save();
    ctx.strokeStyle = "rgba(255,184,77,0.35)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(26, 90, 140, 260);
    ctx.strokeRect(w - 166, 90, 140, 260);
    ctx.strokeRect(210, 24, 220, 110);
    ctx.restore();

    // Update pots
    for (let i = state.pots.length - 1; i >= 0; i--) {
      const p = state.pots[i];
      p.x += p.vx * dt * 60 * 0.022;
      p.y += p.vy * dt * 60 * 0.022;
      if (p.hit) {
        p.x += p.vx * 1.4;
        p.y += p.vy * 1.4;
      }
      p.life -= dt;

      // Draw bubble
      ctx.save();
      ctx.fillStyle = p.hit ? "rgba(56,226,178,0.88)" : "rgba(255,107,107,0.92)";
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x - 66, p.y - 24, 132, 48, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "800 15px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`🍳 ${p.label}`, p.x, p.y + 6);
      ctx.restore();

      if (p.life <= 0 || p.y > h + 40 || p.x < -120 || p.x > w + 120) {
        if (!p.hit) {
          state.misses++;
          addFeed(`被「${p.label}」砸中了…`);
          window.sfx.hit();
        }
        state.pots.splice(i, 1);
      }
    }

    $("oppMeterFill").style.width = `${Math.min(100, state.deflects * 7)}%`;
    $("oppMeterVal").textContent = `${state.deflects} 锅`;
    $("playerMeterFill").style.width = `${Math.min(100, (state.deflects / Math.max(1, state.deflects + state.misses)) * 100)}%`;
    $("playerMeterVal").textContent = `${state.deflects} 飞 / ${state.misses} 砸`;
  }

  function updateStretch(dt, m, w, h) {
    state.lightTimer -= dt;
    if (state.lightTimer <= 0) {
      if (state.light === "green") {
        state.light = "warn";
        state.lightTimer = 0.9;
        setBanner("🟡 老板好像要回头了！准备定格…", "amber");
        $("oppBubble").textContent = "（椅子嘎吱响了一声…）";
      } else if (state.light === "warn") {
        state.light = "red";
        state.lightTimer = 2.0 + Math.random() * 1.4;
        setBanner("🔴 红灯！定格假装认真看文档！", "red");
        $("oppBubble").textContent = "“盯着你看：进度怎么样了？”";
        window.sfx.redLight();
      } else {
        state.light = "green";
        state.lightTimer = 3.0 + Math.random() * 1.8;
        setBanner("🟢 绿灯！快举手伸懒腰偷分！", "green");
        $("oppBubble").textContent = "（老板背过身泡咖啡去了…）";
        window.sfx.greenLight();
      }
    }

    // Draw top stretch zone
    ctx.save();
    const isGreen = state.light === "green";
    const isRed = state.light === "red";
    ctx.fillStyle = isGreen
      ? "rgba(56,226,178,0.16)"
      : isRed
      ? "rgba(255,71,87,0.18)"
      : "rgba(255,184,77,0.16)";
    ctx.fillRect(0, 0, w, h * 0.36);
    ctx.strokeStyle = isGreen ? "#38e2b2" : isRed ? "#ff4757" : "#ffb84d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.36);
    ctx.lineTo(w, h * 0.36);
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.font = "800 18px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      isGreen ? "举起双手伸懒腰区（挥动得分！）" : isRed ? "立刻静止！别被抓包！" : "快收手装打字！",
      w / 2,
      h * 0.22
    );
    ctx.restore();

    const activeStretch = camera.active ? m.top > 0.2 : state.spaceHeld;
    const movingOnRed = camera.active ? m.overall > 0.24 : state.spaceHeld;

    if (isGreen && activeStretch) {
      state.stretchSeconds += dt;
      state.score += dt * 36;
      state.playerMeter = Math.min(100, state.playerMeter + dt * 45);
      $("hudScore").textContent = Math.round(state.score);
      if (Math.random() < 0.22) spawnSparks(w * (0.2 + Math.random() * 0.6), 70, "#38e2b2", 3);
    } else if (isRed && movingOnRed && state.cooldowns.caught <= 0) {
      state.caughtCount++;
      state.score = Math.max(0, state.score - 25);
      state.oppRage = Math.min(100, state.oppRage + 32);
      state.cooldowns.caught = 1.0;
      $("hudScore").textContent = Math.round(state.score);
      spawnFloat("抓包! -25", w / 2, h * 0.5, "#ff4757", 36);
      addFeed("🚨 红灯没定格，被老板盯上了！");
      shakeOpponent();
      window.sfx.caught();
    } else {
      state.playerMeter = Math.max(0, state.playerMeter - dt * 20);
    }

    $("oppMeterFill").style.width = `${state.oppRage}%`;
    $("oppMeterVal").textContent = `${Math.round(state.oppRage)}%`;
    $("playerMeterFill").style.width = `${Math.round(state.playerMeter)}%`;
    $("playerMeterVal").textContent = `${state.stretchSeconds.toFixed(1)}s`;
  }

  function updateCalm(dt, m, w, h) {
    // Rotate workplace quotes
    state.quoteTimer -= dt;
    if (state.quoteTimer <= 0) {
      state.quoteIdx = (state.quoteIdx + 1) % CALM_QUOTES.length;
      $("oppBubble").textContent = CALM_QUOTES[state.quoteIdx];
      state.quoteTimer = 6.0;
      shakeOpponent();
    }

    // 4-2-4 breath cycle
    state.breathClock += dt;
    const cycle = state.breathClock % 10;
    let ringRadius = 70;
    let phaseLabel = "慢吸气";
    let phaseColor = "#38e2b2";
    if (cycle < 4) {
      state.breathPhase = "in";
      ringRadius = 68 + (cycle / 4) * 58;
      phaseLabel = `吸气 ${Math.ceil(4 - cycle)}`;
    } else if (cycle < 6) {
      state.breathPhase = "hold";
      ringRadius = 126;
      phaseLabel = `停顿 ${Math.ceil(6 - cycle)}`;
      phaseColor = "#ffb84d";
    } else {
      state.breathPhase = "out";
      ringRadius = 126 - ((cycle - 6) / 4) * 58;
      phaseLabel = `呼气 ${Math.ceil(10 - cycle)}`;
      phaseColor = "#9d8cff";
    }

    // Calm check: stay relaxed & steady (or hold space during exhale)
    const isCalm = camera.active ? m.center < 0.2 : state.spaceHeld || state.breathPhase !== "out";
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
    setBanner(isCalm ? `稳住！${phaseLabel}` : "检测到烦躁晃动！深呼气放松下颌", isCalm ? "green" : "red");

    // Draw breathing ring
    ctx.save();
    ctx.translate(w / 2, h / 2 + 12);
    ctx.strokeStyle = phaseColor;
    ctx.lineWidth = 8;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(15, 17, 23, 0.5)";
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(36, ringRadius - 12), 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff";
    ctx.font = "800 22px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(phaseLabel, 0, 8);
    ctx.restore();

    $("oppMeterFill").style.width = `${Math.round(state.oppRage)}%`;
    $("oppMeterVal").textContent = `${Math.round(state.oppRage)}%`;
    $("playerMeterFill").style.width = `${Math.round(state.playerMeter)}%`;
    $("playerMeterVal").textContent = `${state.calmStreak.toFixed(1)}s`;
  }

  function drawFX(dt) {
    // Sparks
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= dt * 2.2;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Floating texts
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
      ctx.font = `900 ${ft.size}px -apple-system, PingFang SC, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = "#000";
      ctx.fillText(ft.text, ft.x + 2, ft.y + 2);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  // ----- Finish & Twist Reveal -----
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
      stats = [`出拳 ${state.hits} 次`, `得分 ${Math.round(state.score)}`, `估测活动 35s`];
      state.shareText = `我刚在「工位续命游乐场」暴揍老板 ${state.hits} 拳 ${emojiRow}，击败 ${pct}% 的带薪摸鱼党，顺手松开了斜方肌。`;
    } else if (cfg.id === "blame") {
      headline = `你成功顶飞了 ${state.deflects} 口锅！`;
      emojiRow = "🍳" + "🛡️".repeat(Math.min(5, Math.max(1, Math.floor(state.deflects / 2)))) + "✨";
      stats = [`甩飞 ${state.deflects} 锅`, `失误 ${state.misses} 次`, `得分 ${Math.round(state.score)}`];
      state.shareText = `我刚在「甩锅大作战」顶飞了 ${state.deflects} 口锅 ${emojiRow}，击败 ${pct}% 的打工人！`;
    } else if (cfg.id === "stretch") {
      headline = `你偷摸伸了 ${state.stretchSeconds.toFixed(1)} 秒懒腰！`;
      emojiRow = "🟢🙆".repeat(Math.min(3, Math.max(1, Math.floor(state.stretchSeconds / 3)))) + (state.caughtCount ? "🚨" : "😎");
      stats = [`偷伸 ${state.stretchSeconds.toFixed(1)}s`, `被抓 ${state.caughtCount} 次`, `得分 ${Math.round(state.score)}`];
      state.shareText = `我在老板眼皮底下偷伸了 ${state.stretchSeconds.toFixed(1)} 秒懒腰 ${emojiRow}，击败 ${pct}% 的打工人！`;
    } else {
      headline = `你扛住了 ${state.quoteIdx + 1} 轮画饼没破防！`;
      emojiRow = "🌬️😌🧘✨".slice(0, 8);
      stats = [`冷静 ${state.calmStreak.toFixed(1)}s`, `得分 ${Math.round(state.score)}`, `对抗 ${state.quoteIdx + 1} 轮`];
      state.shareText = `我刚在「对线降压」硬扛了 ${state.quoteIdx + 1} 轮画饼没破防 ${emojiRow}，击败 ${pct}% 的打工人！`;
    }

    $("resultBadge").textContent = `🏆 ${cfg.title} · 结算`;
    $("resultHeadline").textContent = headline;
    $("resultSub").textContent = `击败了今日 ${pct}% 的带薪摸鱼党`;
    $("shareEmojiRow").textContent = emojiRow;
    $("twistTitle").textContent = cfg.reveal.title;
    $("twistDesc").textContent = cfg.reveal.desc;
    $("twistStats").innerHTML = [cfg.reveal.category, ...stats]
      .map((s) => `<span class="twist-chip">${s}</span>`)
      .join("");

    showView("viewResult");
  }

  // ----- Genki 90s Cooldown Player -----
  function openGenkiCooldown() {
    state.genkiStep = 0;
    state.genkiPaused = false;
    loadGenkiStep(0);
    showView("viewGenki");
    clearInterval(state.genkiTimerId);
    state.genkiTimerId = setInterval(tickGenki, 1000);
  }

  function loadGenkiStep(idx) {
    const moves = GAMES[state.gameId || "punch"].genkiMoves;
    state.genkiStep = Math.max(0, Math.min(moves.length - 1, idx));
    const mv = moves[state.genkiStep];
    state.genkiSecLeft = mv.sec;
    $("genkiVisual").textContent = mv.emoji;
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
        $("genkiVisual").textContent = "🎉";
        $("genkiMoveName").textContent = "90 秒工位重启完成！";
        $("genkiMoveTip").textContent = "肩背是不是轻快了一点？这就是 Genki 想陪你每天做的最小单位轻活动。";
        $("genkiTimer").textContent = "DONE";
        $("genkiBarFill").style.width = "100%";
      }
    } else {
      renderGenkiTimer();
    }
  }

  // ----- Event Wiring -----
  document.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", () => openMatchmaking(card.dataset.game));
  });

  $("btnHome").onclick = () => { stopGame(true); clearInterval(state.genkiTimerId); };
  $("btnCancelMatch").onclick = () => { clearTimeout(state.matchTimerId); showView("viewLobby"); };
  $("btnExitArena").onclick = () => stopGame(true);
  $("btnEnableAndStart").onclick = () => startGame(true);
  $("btnFallbackStart").onclick = () => startGame(false);
  $("btnPlayAgain").onclick = () => openMatchmaking(state.gameId);
  $("btnBackToLobby").onclick = () => showView("viewLobby");
  $("btnOpenGenki").onclick = openGenkiCooldown;
  $("btnCloseGenki").onclick = () => { clearInterval(state.genkiTimerId); showView("viewLobby"); };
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
    $("btnMute").textContent = muted ? "🔇" : "🔊";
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
      $("matchOppAvatar").innerHTML = `<img src="${reader.result}" style="width:48px;height:48px;border-radius:12px;object-fit:cover;" />`;
      $("matchOppName").textContent = "自定义老板（本地）";
      showToast("头像已仅在本地加载，开局会贴在对面玩家的脸上！");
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

  // Keyboard fallbacks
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

  updateCameraBadge();
})();
