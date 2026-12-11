<!DOCTYPE html>
<html lang="zh-CN" data-theme="rams">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>豪豪ID — Pioneer Type Foundry &amp; Codepoint Sequencer</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    /* =======================================================================
       4 FOUNDRY HOMEPAGE EDITIONS (RAMS INDUSTRIAL / PANGRAM / NOTHING / AESOP)
       ======================================================================= */
    :root,
    [data-theme="rams"] {
      /* Dieter Rams / Teenage Engineering Anodized Aluminum & Signal Orange */
      --bg-canvas: #E8E6DF;
      --bg-panel: #F6F5F0;
      --bg-keycap: #FFFFFF;
      --bg-recess: #DEDBD2;
      --ink-1: #161615;
      --ink-2: #52514C;
      --ink-3: #85837B;
      --line: #CBC8BE;
      --line-strong: #161615;
      --signal: #FF4F00;
      --signal-soft: rgba(255, 79, 0, 0.10);
      --ok: #15803D;
      --ok-soft: rgba(21, 128, 61, 0.10);
      --cta-bg: #161615;
      --cta-fg: #F6F5F0;
      --rad: 8px;
      --key-shadow: 0 2px 0 #C5C2B7;
    }

    [data-theme="pangram"] {
      /* Swiss Type Foundry Obsidian & Acid Chartreuse */
      --bg-canvas: #0A0B0D;
      --bg-panel: #121418;
      --bg-keycap: #181B20;
      --bg-recess: #070809;
      --ink-1: #F4F4F0;
      --ink-2: #9CA1AB;
      --ink-3: #5E636E;
      --line: #232730;
      --line-strong: #F4F4F0;
      --signal: #C8FF2E;
      --signal-soft: rgba(200, 255, 46, 0.11);
      --ok: #34D399;
      --ok-soft: rgba(52, 211, 153, 0.12);
      --cta-bg: #C8FF2E;
      --cta-fg: #0A0B0D;
      --rad: 4px;
      --key-shadow: 0 2px 0 #050507;
    }

    [data-theme="nothing"] {
      /* Monochrome Dot-Matrix OLED & Signal Red */
      --bg-canvas: #050505;
      --bg-panel: #0D0D0D;
      --bg-keycap: #151515;
      --bg-recess: #000000;
      --ink-1: #F5F5F5;
      --ink-2: #9A9A9A;
      --ink-3: #595959;
      --line: #242424;
      --line-strong: #FFFFFF;
      --signal: #D71921;
      --signal-soft: rgba(215, 25, 33, 0.14);
      --ok: #E5E5E5;
      --ok-soft: rgba(255, 255, 255, 0.09);
      --cta-bg: #FFFFFF;
      --cta-fg: #050505;
      --rad: 2px;
      --key-shadow: none;
    }

    [data-theme="aesop"] {
      /* Warm Cotton Archival Paper & Apothecary Amber */
      --bg-canvas: #F6F4E8;
      --bg-panel: #FFFEF5;
      --bg-keycap: #FFFEF9;
      --bg-recess: #ECE8D7;
      --ink-1: #1C1B18;
      --ink-2: #57544D;
      --ink-3: #8A857A;
      --line: #DCD7C7;
      --line-strong: #1C1B18;
      --signal: #8C4A19;
      --signal-soft: rgba(140, 74, 25, 0.10);
      --ok: #2E6B40;
      --ok-soft: rgba(46, 107, 64, 0.10);
      --cta-bg: #1C1B18;
      --cta-fg: #FFFEF5;
      --rad: 0px;
      --key-shadow: none;
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg-canvas);
      color: var(--ink-1);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      transition: background-color 0.2s ease, color 0.2s ease;
    }

    /* Subtle architectural dot grid on canvas */
    .canvas-dot-bg {
      background-image: radial-gradient(var(--line) 1px, transparent 1px);
      background-size: 20px 20px;
    }

    .font-display {
      font-family: 'Space Grotesk', 'Inter', sans-serif;
    }

    .font-serif-ed {
      font-family: 'Instrument Serif', Georgia, serif;
    }

    .font-mono-tech {
      font-family: 'JetBrains Mono', monospace;
      font-variant-numeric: tabular-nums;
    }

    .unicode-glyph {
      font-family: 'Cambria Math', 'Segoe UI Symbol', 'Apple Symbols', 'Noto Sans Math', 'Noto Sans Symbols 2', 'Noto Sans Cherokee', 'Noto Sans Canadian Aboriginal', 'Noto Sans Runic', 'Noto Sans Yi', 'Noto Sans Ethiopic', 'Noto Sans Armenian', 'Noto Sans Georgian', 'Noto Sans Tifinagh', 'Noto Sans Coptic', 'Inter', sans-serif;
      letter-spacing: 0.02em;
    }

    .panel-box {
      background-color: var(--bg-panel);
      border: 1px solid var(--line);
      border-radius: var(--rad);
    }

    .recess-box {
      background-color: var(--bg-recess);
      border: 1px solid var(--line);
      border-radius: var(--rad);
    }

    .keycap {
      background-color: var(--bg-keycap);
      border: 1px solid var(--line);
      border-radius: var(--rad);
      box-shadow: var(--key-shadow);
      transition: transform 0.1s ease, border-color 0.15s ease, background-color 0.15s ease;
    }

    .keycap:hover {
      border-color: var(--line-strong);
    }

    .keycap:active {
      transform: translateY(1px);
    }

    .btn-cta {
      background-color: var(--cta-bg);
      color: var(--cta-fg);
      border: 1px solid var(--cta-bg);
      border-radius: var(--rad);
      box-shadow: var(--key-shadow);
      transition: opacity 0.15s ease, transform 0.1s ease;
    }

    .btn-cta:hover {
      opacity: 0.9;
    }

    .btn-cta:active {
      transform: translateY(1px);
    }

    .btn-signal {
      background-color: var(--signal);
      color: #FFFFFF;
      border: 1px solid var(--signal);
      border-radius: var(--rad);
      transition: opacity 0.15s ease, transform 0.1s ease;
    }

    [data-theme="pangram"] .btn-signal {
      color: #0A0B0D;
    }

    .btn-signal:hover {
      opacity: 0.9;
    }

    .led-dot {
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      display: inline-block;
      flex-shrink: 0;
    }

    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: var(--bg-canvas);
    }
    ::-webkit-scrollbar-thumb {
      background: var(--line);
      border-radius: 3px;
    }
  </style>
</head>
<body class="min-h-screen canvas-dot-bg pb-24">

  <!-- ======================================================================= -->
  <!-- TACTILE TOAST NOTIFICATION                                              -->
  <!-- ======================================================================= -->
  <div id="toast" class="fixed bottom-5 right-5 z-50 pointer-events-none opacity-0 translate-y-2 transition-all duration-200 max-w-sm">
    <div class="px-4 py-3.5 shadow-lg" style="background-color: var(--ink-1); color: var(--bg-panel); border-radius: var(--rad);">
      <div class="flex items-center gap-2 text-[10px] font-mono-tech uppercase tracking-widest opacity-80">
        <span class="led-dot" style="background-color: var(--signal);"></span>
        <span id="toast-title">COPIED SPECIMEN</span>
      </div>
      <div id="toast-value" class="unicode-glyph text-lg mt-1 truncate"></div>
      <div id="toast-note" class="text-[11px] font-mono-tech opacity-75 mt-1 hidden"></div>
    </div>
  </div>

  <!-- ======================================================================= -->
  <!-- TOP HARDWARE STATUS BAR & 4-EDITION THEME SELECTOR                      -->
  <!-- ======================================================================= -->
  <header class="sticky top-0 z-40 backdrop-blur-md" style="background-color: color-mix(in srgb, var(--bg-panel) 90%, transparent); border-bottom: 1px solid var(--line);">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
      <!-- Left: Foundry Identity + Quick Section Jumps -->
      <div class="flex items-center gap-5">
        <a href="#deck-top" class="flex items-center gap-2.5">
          <span class="w-6 h-6 flex items-center justify-center text-xs font-mono-tech font-bold" style="background-color: var(--ink-1); color: var(--bg-panel); border-radius: calc(var(--rad) * 0.6);">H</span>
          <span class="font-display font-bold text-sm tracking-tight">HAOHAO.ID</span>
          <span class="text-[10px] font-mono-tech px-1.5 py-0.5 hidden sm:inline" style="background-color: var(--signal-soft); color: var(--signal); border-radius: calc(var(--rad) * 0.5);">v4.2 FOUNDRY</span>
        </a>

        <nav class="hidden lg:flex items-center gap-4 text-xs font-mono-tech" style="color: var(--ink-2);">
          <a href="#deck-top" class="hover:underline underline-offset-4">01 锻造主舱</a>
          <a href="#sequencer-section" class="hover:underline underline-offset-4">02 锁字音序器 &amp; 码位仪</a>
          <a href="#catalog-section" class="hover:underline underline-offset-4">03 58语系索引</a>
        </nav>
      </div>

      <!-- Right: 4 Distinct Homepage Editions -->
      <div class="flex items-center gap-1 overflow-x-auto no-scrollbar">
        <span class="text-[10px] font-mono-tech uppercase tracking-wider mr-1.5 hidden xl:inline" style="color: var(--ink-3);">CHASSIS:</span>
        <button type="button" data-set-theme="rams" class="theme-switch-btn text-[11px] font-mono-tech px-2.5 py-1 transition cursor-pointer shrink-0">
          TE 工业铝
        </button>
        <button type="button" data-set-theme="pangram" class="theme-switch-btn text-[11px] font-mono-tech px-2.5 py-1 transition cursor-pointer shrink-0">
          Pangram 字厂
        </button>
        <button type="button" data-set-theme="nothing" class="theme-switch-btn text-[11px] font-mono-tech px-2.5 py-1 transition cursor-pointer shrink-0">
          Nothing 点阵
        </button>
        <button type="button" data-set-theme="aesop" class="theme-switch-btn text-[11px] font-mono-tech px-2.5 py-1 transition cursor-pointer shrink-0">
          Aesop 暖纸
        </button>
      </div>
    </div>
  </header>

  <!-- ======================================================================= -->
  <!-- MAIN WORKSPACE (ASYMMETRIC SPLIT HERO + SEQUENCER + 58 ARCHIVE)         -->
  <!-- ======================================================================= -->
  <main id="deck-top" class="max-w-[1360px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-8">

    <!-- ===================================================================== -->
    <!-- MODULE 01: SPLIT-SCREEN HERO LAUNCHPAD (LEFT CONSOLE / RIGHT 8-BENTO) -->
    <!-- ===================================================================== -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

      <!-- LEFT 5 COLUMNS: FOUNDRY COMMAND CONSOLE -->
      <div class="lg:col-span-5 panel-box p-5 sm:p-6 space-y-5">
        <!-- Editorial Masthead -->
        <div class="flex items-start justify-between gap-3 pb-4" style="border-bottom: 1px solid var(--line);">
          <div>
            <div class="flex items-center gap-2 text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">
              <span class="led-dot" style="background-color: var(--signal);"></span>
              <span>MODULE 01 // GLYPH SYNTHESIZER</span>
            </div>
            <h1 class="font-display text-2xl sm:text-[28px] font-bold tracking-tight mt-1 leading-tight">
              豪豪ID 字形工程台
              <span class="font-serif-ed italic font-normal text-2xl sm:text-3xl ml-1" style="color: var(--ink-2);">Atelier</span>
            </h1>
          </div>
          <div id="input-mini-telemetry" class="text-right font-mono-tech text-[10px] leading-relaxed shrink-0 px-2.5 py-1.5 recess-box">
            <!-- Populated dynamically: CP / U16 / UTF-8 -->
          </div>
        </div>

        <!-- Tactile Source Input Bay -->
        <div class="space-y-2">
          <div class="flex items-center justify-between text-[11px] font-mono-tech" style="color: var(--ink-2);">
            <span>INPUT / 原词或成品花体逆向解码</span>
            <button id="clear-input-btn" type="button" class="uppercase hover:underline cursor-pointer" style="color: var(--ink-3);">CLEAR</button>
          </div>

          <div class="recess-box p-1.5 flex items-center gap-2">
            <input
              id="source-input"
              type="text"
              value="haohaoid"
              maxlength="64"
              placeholder="输入英文或粘贴成品如 Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚ "
              class="unicode-glyph w-full bg-transparent px-3 py-2.5 text-xl sm:text-2xl font-medium focus:outline-none"
              style="color: var(--ink-1);"
            />
            <button
              id="primary-gacha-btn"
              type="button"
              class="btn-cta px-4 py-3 text-xs font-mono-tech font-semibold uppercase tracking-wider shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <svg id="gacha-dice-icon" class="w-3.5 h-3.5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="3"/>
                <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/>
                <circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/>
                <circle cx="12" cy="12" r="1.2" fill="currentColor"/>
              </svg>
              <span>摇 8 款</span>
            </button>
          </div>

          <!-- Quick Specimen Keycaps -->
          <div class="flex items-center flex-wrap gap-1.5 pt-1">
            <span class="text-[10px] font-mono-tech uppercase mr-1" style="color: var(--ink-3);">PRESET:</span>
            <button type="button" data-sample="haohaoid" class="sample-chip keycap px-2.5 py-1 text-[11px] font-mono-tech cursor-pointer">haohaoid</button>
            <button type="button" data-sample="Colors" class="sample-chip keycap px-2.5 py-1 text-[11px] font-mono-tech cursor-pointer">Colors</button>
            <button type="button" data-sample="Odd, Device" class="sample-chip keycap px-2.5 py-1 text-[11px] font-mono-tech cursor-pointer">Odd, Device</button>
            <button type="button" data-sample="Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚ " class="sample-chip keycap unicode-glyph px-2.5 py-1 text-[11px] cursor-pointer" style="color: var(--signal);">Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚  精修</button>
          </div>

          <!-- Reverse Decode Alert Strip -->
          <div id="reverse-decode-banner" class="hidden px-3 py-2 text-xs flex items-center justify-between gap-2" style="background-color: var(--signal-soft); border: 1px solid var(--signal); border-radius: var(--rad);">
            <div class="min-w-0">
              <span class="font-mono-tech text-[10px] uppercase font-semibold" style="color: var(--signal);">DECODED:</span>
              <strong id="reverse-decoded-word" class="font-mono-tech ml-1">Colors</strong>
              <span class="text-[11px] ml-1" style="color: var(--ink-2);">已 1:1 保留原字入音序器</span>
            </div>
            <button id="reapply-template-from-plain-btn" type="button" class="keycap px-2 py-0.5 text-[10px] font-mono-tech shrink-0 cursor-pointer">
              重置模板
            </button>
          </div>
        </div>

        <!-- 3 Aesthetic Stream Keycaps -->
        <div class="space-y-2 pt-2" style="border-top: 1px solid var(--line);">
          <div class="text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">
            STREAM // 抽卡美学流派
          </div>
          <div class="grid grid-cols-3 gap-2">
            <button type="button" data-rmode="cold" class="rmode-btn keycap p-2.5 text-left cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold">克制高冷</span>
                <span class="rmode-led led-dot"></span>
              </div>
              <div class="text-[10px] font-mono-tech mt-1" style="color: var(--ink-3);">1U 低占省位</div>
            </button>
            <button type="button" data-rmode="float" class="rmode-btn keycap p-2.5 text-left cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold">灵动浮空</span>
                <span class="rmode-led led-dot"></span>
              </div>
              <div class="text-[10px] font-mono-tech mt-1" style="color: var(--ink-3);">游丝蜻蜓上标</div>
            </button>
            <button type="button" data-rmode="gothic" class="rmode-btn keycap p-2.5 text-left cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold">暗黑哥特</span>
                <span class="rmode-led led-dot"></span>
              </div>
              <div class="text-[10px] font-mono-tech mt-1" style="color: var(--ink-3);">古卢恩与刀锋</div>
            </button>
          </div>
        </div>

        <!-- 2x2 Tactile Formulation Parameter Switches -->
        <div class="space-y-2 pt-2" style="border-top: 1px solid var(--line);">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">
              SWITCHES // 全局双向配方
            </span>
            <div class="flex items-center gap-3 text-[10px] font-mono-tech">
              <button id="disable-all-recipe-btn" type="button" class="hover:underline cursor-pointer" style="color: var(--ink-3);">ALL OFF</button>
              <button id="reset-recipe-btn" type="button" class="hover:underline cursor-pointer" style="color: var(--ink-2);">DEFAULT</button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <label class="param-toggle keycap p-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
              <input type="checkbox" id="tog-sharp" checked class="sr-only" />
              <div>
                <div class="text-xs font-medium">北欧斜线首字</div>
                <div class="text-[10px] font-mono-tech" style="color: var(--ink-3);">Ø / Ȼ / Ħ (1U)</div>
              </div>
              <span id="ind-sharp" class="text-[10px] font-mono-tech font-semibold px-1.5 py-0.5">ON</span>
            </label>

            <label class="param-toggle keycap p-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
              <input type="checkbox" id="tog-dip" checked class="sr-only" />
              <div>
                <div class="text-xs font-medium">角标微气口</div>
                <div class="text-[10px] font-mono-tech" style="color: var(--ink-3);">1–2 字浮沉 (1U)</div>
              </div>
              <span id="ind-dip" class="text-[10px] font-mono-tech font-semibold px-1.5 py-0.5">ON</span>
            </label>

            <label class="param-toggle keycap p-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
              <input type="checkbox" id="tog-cedilla" checked class="sr-only" />
              <div>
                <div class="text-xs font-medium">气泡与软音符</div>
                <div class="text-[10px] font-mono-tech" style="color: var(--ink-3);">˚ / ¸ / 叠甲符</div>
              </div>
              <span id="ind-cedilla" class="text-[10px] font-mono-tech font-semibold px-1.5 py-0.5">ON</span>
            </label>

            <label class="param-toggle keycap p-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
              <input type="checkbox" id="tog-u2005" checked class="sr-only" />
              <div>
                <div class="text-xs font-medium">暗藏防重窄格</div>
                <div class="text-[10px] font-mono-tech" style="color: var(--ink-3);">U+2005 (+1CP)</div>
              </div>
              <span id="ind-u2005" class="text-[10px] font-mono-tech font-semibold px-1.5 py-0.5">ON</span>
            </label>
          </div>
        </div>
      </div>

      <!-- RIGHT 7 COLUMNS: BENTO 8-DRAW SHOWCASE MATRIX (VISIBLE ABOVE THE FOLD!) -->
      <div id="gacha-section" class="lg:col-span-7 panel-box p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3" style="border-bottom: 1px solid var(--line);">
          <div class="flex items-center gap-2.5">
            <span class="text-[11px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">LIVE DECK</span>
            <h2 class="font-display text-base sm:text-lg font-bold">八连抽实时标本舱</h2>
            <span id="gacha-mode-badge" class="text-[10px] font-mono-tech px-2 py-0.5" style="background-color: var(--signal-soft); color: var(--signal); border-radius: calc(var(--rad) * 0.6);">灵动浮空</span>
            <span id="gacha-batch-num" class="text-[11px] font-mono-tech" style="color: var(--ink-3);">#01</span>
          </div>

          <button
            id="reroll-batch-btn"
            type="button"
            class="keycap px-3 py-1.5 text-xs font-mono-tech font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <span>↻ 换一批 (08)</span>
          </button>
        </div>

        <!-- 2x4 Tactile Specimen Bento Grid with Live Codepoint Badges -->
        <div id="gacha-cards-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <!-- Populated dynamically -->
        </div>
      </div>

    </section>

    <!-- ===================================================================== -->
    <!-- MODULE 02: OP-1 CHARACTER SEQUENCER & CODEPOINT TELEMETRY GAUGE       -->
    <!-- ===================================================================== -->
    <section id="sequencer-section" class="panel-box p-5 sm:p-7 space-y-6">

      <!-- Top Header & Primary Actions -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4" style="border-bottom: 1px solid var(--line);">
        <div>
          <div class="flex items-center flex-wrap gap-2">
            <span class="led-dot" style="background-color: var(--signal);"></span>
            <span class="text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">MODULE 02 // SEQUENCER &amp; CODEPOINT X-RAY</span>
            <span id="surgery-source-badge" class="text-[11px] font-mono-tech" style="color: var(--signal);"></span>
          </div>
          <h2 class="font-display text-xl sm:text-2xl font-bold mt-1">单字锁字音序器 &amp; 码位占用遥测台</h2>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            id="compress-bmp-btn"
            type="button"
            class="keycap px-3.5 py-2 text-xs font-mono-tech font-semibold cursor-pointer"
            style="border-color: var(--signal); color: var(--signal);"
            title="将占 2 个 UTF-16 码元的数学花体一键替换为仅占 1 个码元的灵动 BMP 异体字，解决游戏改名超长"
          >
            ⚡ BMP 省码元压缩 (2U→1U)
          </button>
          <button id="unlock-all-btn" type="button" class="keycap px-3 py-2 text-xs font-mono-tech cursor-pointer">
            全解锁
          </button>
          <button id="reroll-unlocked-btn" type="button" class="keycap px-3.5 py-2 text-xs font-medium cursor-pointer">
            重摇未锁键
          </button>
          <button id="copy-surgery-btn" type="button" class="btn-signal px-5 py-2 text-xs font-semibold tracking-wide cursor-pointer">
            复制成品 ID
          </button>
        </div>
      </div>

      <!-- Hero Specimen Display + 5-Unit Codepoint & Game Limit Telemetry Dashboard -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <!-- Left 6 Cols: Monumental Specimen Plate + Direct Paste Bar -->
        <div class="lg:col-span-6 recess-box p-5 flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">
            <span>ACTIVE PLATE // 当前成品字牌</span>
            <span id="surgery-slot-count">00 KEYS</span>
          </div>

          <div id="surgery-live-preview" class="unicode-glyph text-3xl sm:text-5xl py-2 select-all break-all leading-tight" style="color: var(--ink-1);"></div>

          <!-- Direct Paste Bar inside Plate -->
          <div class="flex items-center gap-2 pt-3" style="border-top: 1px solid var(--line);">
            <input
              id="direct-surgery-import-input"
              type="text"
              maxlength="64"
              placeholder="粘贴任意成品 (如 Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚ ) 1:1 拆键查码位..."
              class="unicode-glyph flex-1 min-w-0 px-3 py-1.5 text-xs keycap focus:outline-none"
              style="box-shadow: none;"
            />
            <button id="direct-surgery-import-btn" type="button" class="keycap px-2.5 py-1.5 text-[11px] font-mono-tech shrink-0 cursor-pointer">
              拆键入台
            </button>
            <button id="demo-import-styled-btn" type="button" class="keycap unicode-glyph px-2.5 py-1.5 text-[11px] shrink-0 cursor-pointer">
              试 Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚ 
            </button>
          </div>
        </div>

        <!-- Right 6 Cols: 5-Cell Codepoint & Game Engine Length Telemetry Instrument -->
        <div class="lg:col-span-6 recess-box p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">
              CODEPOINT &amp; ENGINE TELEMETRY // 码位与游戏计长
            </span>
            <!-- Platform Limit Preset Selector -->
            <div class="flex items-center gap-1.5 text-[11px] font-mono-tech">
              <span style="color: var(--ink-3);">限长标尺:</span>
              <select id="limit-preset-select" class="keycap px-2 py-0.5 text-[11px] font-mono-tech focus:outline-none cursor-pointer" style="box-shadow: none;">
                <option value="12">王者荣耀 (12 UTF-16)</option>
                <option value="14" selected>和平精英 / 原神 (14 UTF-16)</option>
                <option value="16">英雄联盟 / Steam (16 UTF-16)</option>
                <option value="8">严苛短昵称 (8 UTF-16)</option>
                <option value="24">社交主页 (24 UTF-16)</option>
              </select>
            </div>
          </div>

          <!-- 4 Core Numeric Readout Gauges -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div class="keycap p-3" style="box-shadow: none;">
              <div class="text-[10px] font-mono-tech uppercase" style="color: var(--ink-3);">总码位 (CP)</div>
              <div id="tele-cp-total" class="font-mono-tech text-xl sm:text-2xl font-bold mt-0.5">0</div>
              <div id="tele-cp-detail" class="text-[10px] font-mono-tech mt-0.5" style="color: var(--ink-3);">0基字 + 0叠甲</div>
            </div>

            <div class="keycap p-3" style="box-shadow: none;">
              <div class="text-[10px] font-mono-tech uppercase" style="color: var(--ink-3);">游戏长度 (U16)</div>
              <div id="tele-u16-total" class="font-mono-tech text-xl sm:text-2xl font-bold mt-0.5">0</div>
              <div id="tele-u16-detail" class="text-[10px] font-mono-tech mt-0.5" style="color: var(--ink-3);">0个2U双码字</div>
            </div>

            <div class="keycap p-3" style="box-shadow: none;">
              <div class="text-[10px] font-mono-tech uppercase" style="color: var(--ink-3);">字节 (UTF-8)</div>
              <div id="tele-utf8-total" class="font-mono-tech text-xl sm:text-2xl font-bold mt-0.5">0 B</div>
              <div class="text-[10px] font-mono-tech mt-0.5" style="color: var(--ink-3);">服务端存储</div>
            </div>

            <div class="keycap p-3" style="box-shadow: none;">
              <div class="text-[10px] font-mono-tech uppercase" style="color: var(--ink-3);">视觉字格 (GL)</div>
              <div id="tele-grapheme-total" class="font-mono-tech text-xl sm:text-2xl font-bold mt-0.5">0</div>
              <div class="text-[10px] font-mono-tech mt-0.5" style="color: var(--ink-3);">肉眼独立字数</div>
            </div>
          </div>

          <!-- Platform Limit Progress Bar -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-[11px] font-mono-tech">
              <span id="tele-limit-status" class="font-medium">✓ 未超限</span>
              <span id="tele-limit-fraction" style="color: var(--ink-2);">0 / 14 UTF-16</span>
            </div>
            <div class="w-full h-2 overflow-hidden" style="background-color: var(--bg-panel); border: 1px solid var(--line); border-radius: 999px;">
              <div id="tele-limit-bar" class="h-full transition-all duration-200" style="width: 0%; background-color: var(--ok);"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Punctuation Insertion & Clean Strip Toolbar -->
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="uppercase mr-1" style="color: var(--ink-3);">INSERT KEY:</span>
          <button id="insert-bubble-btn" type="button" class="keycap px-2.5 py-1 cursor-pointer">+ ˚ 气泡 (1U)</button>
          <button id="insert-cedilla-btn" type="button" class="keycap px-2.5 py-1 cursor-pointer">+ ¸ 软音符 (1U)</button>
          <button id="insert-ellipsis-btn" type="button" class="keycap px-2.5 py-1 cursor-pointer">+ … 省略 (1U)</button>
          <button id="insert-u2005-btn" type="button" class="keycap px-2.5 py-1 cursor-pointer">+ U+2005 窄格 (1U)</button>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <button id="purge-modifiers-btn" type="button" class="keycap px-2.5 py-1 cursor-pointer">
            剥离全部叠甲/角标/窄格
          </button>
          <button id="reset-raw-word-btn" type="button" class="keycap px-2.5 py-1 cursor-pointer">
            还原纯 ASCII 原词
          </button>
        </div>
      </div>

      <!-- OP-1 Hardware Keycap Character Slots Row -->
      <div class="recess-box p-3.5 sm:p-4">
        <div id="surgery-slots-row" class="flex flex-wrap items-stretch gap-2.5 min-h-[126px]">
          <!-- Populated dynamically -->
        </div>
      </div>

      <!-- 4-Tab Single-Character Replacement Drawer (Shows 1U / 2U occupancy per candidate!) -->
      <div id="parts-drawer" class="hidden recess-box p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3" style="border-bottom: 1px solid var(--line);">
          <div class="flex items-center gap-2">
            <span class="led-dot" style="background-color: var(--signal);"></span>
            <span id="drawer-title" class="text-xs font-mono-tech font-medium"></span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="strip-active-slot-mark-btn" type="button" class="hidden keycap px-2.5 py-1 text-xs font-mono-tech cursor-pointer" style="color: var(--signal);"></button>
            <button id="delete-slot-btn" type="button" class="keycap px-2.5 py-1 text-xs font-mono-tech cursor-pointer">删除此键</button>
            <button id="close-drawer-btn" type="button" class="keycap px-2.5 py-1 text-xs font-mono-tech cursor-pointer">收起抽屉</button>
          </div>
        </div>

        <div id="drawer-cat-tabs" class="flex flex-wrap items-center gap-1.5"></div>
        <div id="drawer-items-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2"></div>
      </div>

      <!-- Per-Codepoint X-Ray Breakdown Strip -->
      <div class="space-y-2 pt-2" style="border-top: 1px solid var(--line);">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">
            CODEPOINT STREAM X-RAY // 逐码位平面与字节明细 (含隐藏窄空格与组合叠甲符)
          </span>
          <button id="toggle-inspector-btn" type="button" class="text-[10px] font-mono-tech uppercase hover:underline cursor-pointer" style="color: var(--ink-2);">
            FOLD
          </button>
        </div>
        <div id="unicode-inspector-strip" class="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tech"></div>
      </div>

    </section>

    <!-- ===================================================================== -->
    <!-- MODULE 03: 58 GLOBAL UNICODE SCRIPT FOUNDRY INDEX (3-COLUMN MATRIX)   -->
    <!-- ===================================================================== -->
    <section id="catalog-section" class="panel-box p-5 sm:p-7 space-y-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4" style="border-bottom: 1px solid var(--line);">
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-[10px] font-mono-tech uppercase tracking-widest" style="color: var(--ink-3);">MODULE 03 // 58 GLOBAL SCRIPTS</span>
          </div>
          <h2 class="font-display text-xl font-bold">全球跨语系字库总表（实时标注总码位与 U16 计长）</h2>

          <div id="preset-tabs" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
            <button type="button" data-cat="all" class="cat-tab keycap shrink-0 text-xs font-mono-tech px-3 py-1 cursor-pointer">ALL 58</button>
            <button type="button" data-cat="street" class="cat-tab keycap shrink-0 text-xs font-mono-tech px-3 py-1 cursor-pointer">高街跨语系</button>
            <button type="button" data-cat="agile" class="cat-tab keycap shrink-0 text-xs font-mono-tech px-3 py-1 cursor-pointer">灵动与极简</button>
            <button type="button" data-cat="nordic" class="cat-tab keycap shrink-0 text-xs font-mono-tech px-3 py-1 cursor-pointer">北欧与铭文</button>
            <button type="button" data-cat="math" class="cat-tab keycap shrink-0 text-xs font-mono-tech px-3 py-1 cursor-pointer">花体与哥特</button>
            <button type="button" data-cat="seal" class="cat-tab keycap shrink-0 text-xs font-mono-tech px-3 py-1 cursor-pointer">叠甲封印</button>
          </div>
        </div>

        <div class="recess-box px-3 py-2 flex items-center gap-2 w-full md:w-64">
          <input
            id="preset-search"
            type="text"
            placeholder="检索语系 (切罗基 / 1U / 卢恩)..."
            class="w-full bg-transparent text-xs focus:outline-none"
            style="color: var(--ink-1);"
          />
          <span id="preset-count-badge" class="text-[11px] font-mono-tech" style="color: var(--ink-3);">58</span>
        </div>
      </div>

      <!-- 3-Column Foundry Catalog Cards -->
      <div id="presets-grid" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        <!-- Populated dynamically -->
      </div>
    </section>

  </main>

  <script>
    // =========================================================================
    // 1. UTF-32 SAFE UNICODE DICTIONARIES & CODEPOINT TELEMETRY ENGINE
    // =========================================================================

    const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const LOWER = 'abcdefghijklmnopqrstuvwxyz';
    const DIGITS = '0123456789';

    const SPACE_U2005 = '\u2005';
    const SPACE_HAIR  = '\u200A';
    const CEDILLA     = '\u00B8';
    const BUBBLE_RING = '\u02DA';
    const BREEZE_WAVE = '\u02DC';
    const ELLIPSIS    = '\u2026';

    const utf8Encoder = new TextEncoder();

    function isAsciiAlpha(ch) {
      return typeof ch === 'string' && /^[A-Za-z]$/.test(ch);
    }

    function hasStyledUnicode(str) {
      if (!str) return false;
      return /[^\x20-\x7E]/.test(str);
    }

    function isCombiningMarkCode(cp) {
      return (cp >= 0x0300 && cp <= 0x036F) || (cp >= 0x20D0 && cp <= 0x20FF) || (cp >= 0x1AB0 && cp <= 0x1AFF) || (cp >= 0x1DC0 && cp <= 0x1DFF);
    }

    function hasCombiningMark(grapheme) {
      return Array.from(grapheme || '').some(c => isCombiningMarkCode(c.codePointAt(0)));
    }

    function stripCombiningMarksFromGlyph(g) {
      return Array.from(g || '').filter(c => !isCombiningMarkCode(c.codePointAt(0))).join('') || g;
    }

    function splitGraphemes(str) {
      if (!str) return [];
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });
        return Array.from(seg.segment(str), s => s.segment);
      }
      const out = [];
      for (const ch of Array.from(str)) {
        const cp = ch.codePointAt(0);
        if (isCombiningMarkCode(cp) && out.length > 0) out[out.length - 1] += ch;
        else out.push(ch);
      }
      return out;
    }

    /**
     * Full Codepoint, UTF-16 Game Engine Unit, UTF-8 Byte & Plane Telemetry Analyzer
     */
    function measureUnicodeTelemetry(str) {
      const s = str || '';
      const codepoints = Array.from(s);
      let cpMarks = 0;
      let smpCount = 0;
      for (const ch of codepoints) {
        const cp = ch.codePointAt(0);
        if (isCombiningMarkCode(cp)) cpMarks++;
        if (cp > 0xFFFF) smpCount++;
      }
      const cpTotal = codepoints.length;
      const cpBase = cpTotal - cpMarks;
      const u16 = s.length; // JS string .length === exact UTF-16 code units!
      const utf8 = utf8Encoder.encode(s).length;
      const graphemes = splitGraphemes(s).length;
      return { cpTotal, cpBase, cpMarks, u16, utf8, graphemes, smpCount, codepoints };
    }

    function toHexCodepoints(grapheme) {
      return Array.from(grapheme || '')
        .map(c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'))
        .join('+');
    }

    function makeAlphaMap(uStr, lStr, dStr = null) {
      const u = Array.from(uStr);
      const l = lStr ? Array.from(lStr) : u;
      const d = dStr ? Array.from(dStr) : null;
      return { u, l, d };
    }

    function mapChar(ch, dict) {
      const ui = UPPER.indexOf(ch);
      if (ui !== -1 && dict.u[ui]) return dict.u[ui];
      const li = LOWER.indexOf(ch);
      if (li !== -1 && dict.l[li]) return dict.l[li];
      if (dict.d) {
        const di = DIGITS.indexOf(ch);
        if (di !== -1 && dict.d[di]) return dict.d[di];
      }
      return ch;
    }

    const MAPS = {
      boldScript: makeAlphaMap(
        '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
        '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃'
      ),
      regularScript: makeAlphaMap(
        '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
        '𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
      ),
      flowingLoopScript: makeAlphaMap(
        '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
        '𝒶𝒷𝒸𝒹ℯ𝒻ℊℎ𝒾𝒿𝓀ℓ𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
      ),
      boldFraktur: makeAlphaMap(
        '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
        '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟'
      ),
      regularFraktur: makeAlphaMap(
        '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',
        '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷'
      ),
      doubleStruck: makeAlphaMap(
        '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
        '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
        '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'
      ),
      serifBold: makeAlphaMap(
        '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙',
        '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
        '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'
      ),
      serifItalic: makeAlphaMap(
        '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍',
        '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧'
      ),
      serifBoldItalic: makeAlphaMap(
        '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁',
        '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛'
      ),
      sansRegular: makeAlphaMap(
        '𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹',
        '𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝖛𝗐𝗑𝗒𝗓',
        '𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫'
      ),
      sansBold: makeAlphaMap(
        '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭',
        '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇',
        '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'
      ),
      sansItalic: makeAlphaMap(
        '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
        '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹🆈𝘻'
      ),
      sansBoldItalic: makeAlphaMap(
        '𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
        '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯'
      ),
      monospace: makeAlphaMap(
        '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉',
        '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
        '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'
      ),
      nordicFrost: makeAlphaMap(
        'ÅɃȻĐɆƑǤĦƗɈƘŁMƝØⱣɊɌSŦɄVŴӾɎƵ',
        'åƀȼđɇƒǥħɨɉƙłmɲøƥɋɍsŧʉvŵӿɏƶ'
      ),
      currencyBlade: makeAlphaMap(
        '₳฿₵Đ€₣₲ĦƗɈ₭ŁΜ₦Ø₱ɊɌ$₮ɄV₩Ӿ¥Ƶ',
        '₳฿¢đ€ƒǥħɨɉ₭łm₦ø₱ɋɍ$ŧʉv₩ӿ¥ƶ'
      ),
      smallCaps: makeAlphaMap(
        'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ',
        'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'
      ),
      superscript: makeAlphaMap(
        'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ',
        'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖ۹ʳˢᵗᵘᵛʷˣʸᶻ',
        '⁰¹²³⁴⁵⁶⁷⁸⁹'
      ),
      upsideDown: makeAlphaMap(
        '∀ᗺƆᗡƎℲ⅁HIſʞ˥WNOԀΌᴚS⊥∩ΛMX⅄Z',
        'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz'
      ),
      fullwidth: makeAlphaMap(
        'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ',
        'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
        '０１２３４５６７８９'
      ),
      squared: makeAlphaMap(
        '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
        '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉'
      ),
      negSquared: makeAlphaMap(
        '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
        '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉'
      ),
      circled: makeAlphaMap(
        'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
        'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
        '⓪①②③④⑤⑥⑦⑧⑨'
      ),
      negCircled: makeAlphaMap(
        '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
        '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩'
      ),
      cherokee: makeAlphaMap(
        'ᎪᏴᏟᎠᎬᖴᏀᎻᏆᎫᏦᏞᎷΝᎾᏢᎤᎡᏚᎢᏌᏙᎳΧᎩᏃ',
        'ᎯᏏᏟᎠᎬᏝᏀᏂᎥᎫᏦᏞᎷᏁᎾᏢᎤᎡᏕᎢᏌᏙᎳ乂ᎩᏃ'
      ),
      canadian: makeAlphaMap(
        'ᐃᗷᑕᗪᗴᖴᘜᕼIᒍᏦᒪᗰᑎOᑭᘉᖇᔕㄒᑌᐯᗯ乂ㄚ乙',
        'ᐃᗷᑕᗪᗴᖴᘜᕼiᒍᏦᒪᗰᑎoᑭᘉᖇᔕㄒᑌᐯᗯ乂ㄚ乙'
      ),
      runic: makeAlphaMap(
        'ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᚦᚱᛊᛏᚢᚡᚹᛉᛇᛎ',
        'ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᚦᚱᛊᛏᚢᚡᚹᛉᛇᛎ'
      ),
      greek: makeAlphaMap(
        'ΛΒϹΔΕϜGΗΙЈΚΛΜΝΘΡϘRЅΤΥVΩΧΨΖ',
        'αβςδεϝgηιϳκλμνσρϙrѕτυνωχψζ'
      ),
      waterdropSwirl: makeAlphaMap(
        'ɕβɕδℯƒℊℎ𝒾𝒿𝓀ℓ𝓂𝓃𝜎𝓅𝓆𝓇ς𝓉𝓊𝓋𝓌𝓍𝓎𝓏',
        'ɕβɕδℯƒℊℎ𝒾𝒿𝓀ℓ𝓂𝓃𝜎𝓅𝓆𝓇ς𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
      ),
      /* 100% BMP (1 UTF-16 unit per char!) Agile Script Dictionary for 2U->1U Game Length Compression */
      bmpAgileOneUnit: makeAlphaMap(
        '𝒜ℬℋ𝒟ℰℱǤℋℐɈƘℒℳƝØⱣɊℛЅ𝒯Ʉ𝒱Ŵ𝒳𝒴Ƶ'.replace(/𝒜|𝒟|𝒢|𝒥|𝒦|𝒩|𝒪|𝒫|𝒬|𝒮|𝒯|𝒰|𝒱|𝒲|𝒳|𝒴|𝒵/g, m => ({
          '𝒜': 'Λ', '𝒟': 'Đ', '𝒢': 'Ǥ', '𝒥': 'Ɉ', '𝒦': 'Ƙ', '𝒩': 'Ɲ', '𝒪': 'Ø', '𝒫': 'Ᵽ', '𝒬': 'Ɋ', '𝒮': 'Ѕ', '𝒯': 'Ŧ', '𝒰': 'Ʉ', '𝒱': 'Ꮩ', '𝒲': 'Ŵ', '𝒳': 'Ӿ', '𝒴': 'Ɏ', '𝒵': 'Ƶ'
        }[m] || m)),
        'ɑɓɕɖℯƒℊℎɨʝƙℓɱɳℴƥʠɾςŧʉʋɯӿɏʐ'
      ),
      cyrillic: makeAlphaMap(
        'ДБСЂЄFGНІЈКLМИОРQЯЅТЦVШХУZ',
        'абсђеfgніјкlмиорqяѕтцvшхуz'
      ),
      armenian: makeAlphaMap(
        'ԱԲՇԴԵҒԳՀԻՅԿԼՄՆՕՔՌՍՏՈՎՒԽՑԶ',
        'աբշդեғգհիյկլմնօքռստովւխցզ'
      ),
      georgian: makeAlphaMap(
        'ႠႡႢႣႤႥႦႧႨႩႪႫႬႭႮႯႰႱႲႳႴႵႶႷႸႹ',
        'აგcძეfგhიjklმnოპqრsტუvwxყz'
      ),
      ethiopic: makeAlphaMap(
        'ለßᏨᎠይፍግዘ丨ፓКLጠበዐየQ尺ᏕፐሀVሠXሃZ',
        'ለßᏨᎠይፍግዘ丨ፓкlጠበዐየq尺Ꮥፐሀvሠxሃz'
      ),
      yiTotem: makeAlphaMap(
        'ꋫꃃꉔꁕꍟꄘꍌꃅꂑꀭꀘ꒒ꂵꁹꄲꉣꁸꋪꌗ꓄ꐇꅐꅏꉧꌦꁴ',
        'ꋫꃃꉔꁕꍟꄘꍌꃅꂑꀭꀘ꒒ꂵꁹꄲꉣꁸꋪꌗ꓄ꐇꅐꅏꉧꌦꁴ'
      ),
      thaiLao: makeAlphaMap(
        'ค฿ς๔ﻉŦﻮђเјкl๓ภ๏קợгรՇยשฬאץz',
        'ค๖ς๔ﻉŦﻮђเјкl๓ภ๏קợгรՇยשฬאץz'
      ),
      ipaPhonetic: makeAlphaMap(
        'ɑɓɕɖɘɟɠɦɨʝʞɫɱɳɵɸʠɾʂʈʉʋɯχʎʐ',
        'ɑɓɕɖɘɟɠɦɨʝʞɫɱɳɵɸʠɾʂʈʉʋɯχʎʐ'
      ),
      coptic: makeAlphaMap(
        'ⲀⲂⲤⲆⲈϜⲄⲎⲒⲊⲔⲖⲘⲚⲞⲠϤⲢⲤⲦⲨⲪⲰⲬⲮⲌ',
        'ⲁⲃⲥⲇⲉϝⲅⲏⲓⲋⲕⲗⲙⲛⲟⲡϥⲣⲥⲧⲩⲫⲱⲭⲯⲍ'
      ),
      tifinagh: makeAlphaMap(
        'ⴰⴱⵛⴷⴻⴼⴳⵀⵉⵊⴽⵍⵎⵏⵔⵒⵇⵕⵙⵜⵓⵠⵡⵅⵢⵣ',
        'ⴰⴱⵛⴷⴻⴼⴳⵀⵉⵊⴽⵍⵎⵏⵔⵒⵇⵕⵙⵜⵓⵠⵡⵅⵢⵣ'
      ),
      medieval: makeAlphaMap(
        'ÆƁꜬÐƐꝻꝽĦƗɈꝀꝈƜȠŒꝐꝖꞂꞄꞆɄꝞǷᚷꝨȤ',
        'æɓꜭðɛꝼᵹħɨɉꝁꝉɯƞœꝑꝗꞃꞅꞇʉꝟƿᚷꝩȥ'
      )
    };

    // Exact 1-unit BMP Agile Lookup for 2U -> 1U Compression (All <= U+FFFF!)
    const BMP_1U_AGILE_MAP = {
      A: 'Λ', B: 'ℬ', C: 'ɕ', D: 'Đ', E: 'ℰ', F: 'ℱ', G: 'Ǥ', H: 'ℋ', I: 'ℐ', J: 'Ɉ', K: 'Ƙ', L: 'ℒ', M: 'ℳ',
      N: 'Ɲ', O: 'Ø', P: 'Ᵽ', Q: 'Ɋ', R: 'ℛ', S: 'Ѕ', T: 'Ŧ', U: 'Ʉ', V: 'Ꮩ', W: 'Ŵ', X: 'Ӿ', Y: 'Ɏ', Z: 'Ƶ',
      a: 'ɑ', b: 'ɓ', c: 'ɕ', d: 'ɖ', e: 'ℯ', f: 'ƒ', g: 'ℊ', h: 'ℎ', i: 'ɨ', j: 'ʝ', k: 'ƙ', l: 'ℓ', m: 'ɱ',
      n: 'ɳ', o: 'ℴ', p: 'ƥ', q: 'ʠ', r: 'ɾ', s: 'ς', t: 'ŧ', u: 'ʉ', v: 'ʋ', w: 'ɯ', x: 'ӿ', y: 'ɏ', z: 'ʐ'
    };

    const TRUE_SUBSCRIPTS = {
      a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ',
      o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ'
    };

    const TRUE_SUPERSCRIPTS = {
      a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
      j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', r: 'ʳ', s: 'ˢ',
      t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ'
    };

    const SHARP_INITIALS = {
      A: 'Λ', B: 'Ƀ', C: 'Ȼ', D: 'Đ', E: 'Ɇ', F: 'Ƒ', G: 'Ǥ', H: 'Ħ', I: 'Ɨ',
      J: 'Ɉ', K: 'Ƙ', L: 'Ł', M: 'Ꮇ', N: 'Ɲ', O: 'Ø', P: 'Ᵽ', Q: 'Ɋ', R: 'Ɍ',
      S: 'Ѕ', T: 'Ŧ', U: 'Ʉ', V: 'Ꮩ', W: 'Ŵ', X: 'Ӿ', Y: 'Ɏ', Z: 'Ƶ'
    };

    const SUBSCRIPT_GLYPH_SET = new Set([...Object.values(TRUE_SUBSCRIPTS), '₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']);
    const SUPERSCRIPT_GLYPH_SET = new Set([...Object.values(TRUE_SUPERSCRIPTS), ...MAPS.superscript.u, ...MAPS.superscript.l]);
    const STANDALONE_MODIFIER_SET = new Set([CEDILLA, BUBBLE_RING, BREEZE_WAVE, ELLIPSIS, '·', '†', '‡', '⸴']);
    const SHARP_GLYPH_SET = new Set([...Object.values(SHARP_INITIALS), ...MAPS.nordicFrost.u, ...MAPS.nordicFrost.l, '₵', '¢', 'ø', 'Ø', 'ł', 'Ł', 'đ', 'Đ', 'ɍ', 'Ɍ']);

    // =========================================================================
    // 2. REVERSE UNICODE DECODER & BLOCK TELEMETRY CLASSIFIER
    // =========================================================================

    const REVERSE_BASE_MAP = new Map();

    (function buildReverseHomoglyphMap() {
      for (const key of Object.keys(MAPS)) {
        const dict = MAPS[key];
        const sameCase = dict.u.join('') === dict.l.join('');
        for (let i = 0; i < 26; i++) {
          const ug = dict.u[i];
          const lg = dict.l[i];
          if (ug && !isAsciiAlpha(ug) && !REVERSE_BASE_MAP.has(ug)) REVERSE_BASE_MAP.set(ug, UPPER[i]);
          if (lg && !isAsciiAlpha(lg) && (!REVERSE_BASE_MAP.has(lg) || !sameCase)) REVERSE_BASE_MAP.set(lg, LOWER[i]);
        }
        if (!sameCase) {
          for (let i = 0; i < 26; i++) {
            const ug = dict.u[i];
            if (ug && !isAsciiAlpha(ug)) REVERSE_BASE_MAP.set(ug, UPPER[i]);
          }
        }
      }
      for (let i = 0; i < 26; i++) {
        const cu = MAPS.cherokee.u[i];
        if (cu && !isAsciiAlpha(cu)) REVERSE_BASE_MAP.set(cu, UPPER[i]);
      }
      for (const [k, v] of Object.entries(TRUE_SUBSCRIPTS)) REVERSE_BASE_MAP.set(v, k);
      for (const [k, v] of Object.entries(TRUE_SUPERSCRIPTS)) REVERSE_BASE_MAP.set(v, k);
      for (const [k, v] of Object.entries(SHARP_INITIALS)) REVERSE_BASE_MAP.set(v, k);
      for (const [k, v] of Object.entries(BMP_1U_AGILE_MAP)) {
        if (!REVERSE_BASE_MAP.has(v)) REVERSE_BASE_MAP.set(v, k);
      }
      const extraPairs = {
        'ø': 'o', 'Ø': 'O', '₵': 'C', '¢': 'c', 'ł': 'l', 'Ł': 'L', 'đ': 'd', 'Đ': 'D',
        'ɍ': 'r', 'Ɍ': 'R', 'Ȼ': 'C', 'ȼ': 'c', 'ℓ': 'l', '𝜎': 'o', 'ς': 's', 'ɕ': 'c',
        '૮': 'c', 'ƈ': 'c', 'ᑢ': 'c', 'ℎ': 'h', 'ℋ': 'H', 'ɦ': 'h', 'ʰ': 'h', 'ℯ': 'e', 'ℴ': 'o', 'ℊ': 'g'
      };
      for (const [glyph, ascii] of Object.entries(extraPairs)) REVERSE_BASE_MAP.set(glyph, ascii);
    })();

    function decodeCharToAscii(grapheme) {
      if (!grapheme) return '';
      const baseGlyph = stripCombiningMarksFromGlyph(grapheme);
      if (/^[A-Za-z0-9]$/.test(baseGlyph)) return baseGlyph;
      if (REVERSE_BASE_MAP.has(baseGlyph)) return REVERSE_BASE_MAP.get(baseGlyph);
      if (baseGlyph === CEDILLA) return ',';
      if (baseGlyph === SPACE_U2005 || baseGlyph === SPACE_HAIR || /^\s$/.test(baseGlyph)) return ' ';
      return '';
    }

    function decodeToPlainAscii(str) {
      if (!str) return '';
      if (!hasStyledUnicode(str)) return str;
      const out = [];
      for (const g of splitGraphemes(str)) {
        const baseGlyph = stripCombiningMarksFromGlyph(g);
        if (/^[A-Za-z0-9]$/.test(baseGlyph)) out.push(baseGlyph);
        else if (REVERSE_BASE_MAP.has(baseGlyph)) out.push(REVERSE_BASE_MAP.get(baseGlyph));
        else if (baseGlyph === CEDILLA) out.push(',');
        else if (baseGlyph === SPACE_U2005 || baseGlyph === SPACE_HAIR || baseGlyph === ' ') out.push(' ');
        else if (STANDALONE_MODIFIER_SET.has(baseGlyph) || baseGlyph === '「' || baseGlyph === '」' || baseGlyph === '˙') continue;
        else if (/^[\x20-\x7E]$/.test(baseGlyph)) out.push(baseGlyph);
      }
      return out.join('').replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim();
    }

    function getUnicodeBlockName(ch) {
      if (!ch) return 'UNKNOWN';
      const cp = ch.codePointAt(0);
      if (cp === 0x2005) return '四分窄格';
      if (cp === 0x200A) return '发丝窄格';
      if (cp === 0x0020) return '普通空格';
      if (cp === 0x00B8) return '软音符';
      if (cp === 0x02DA || cp === 0x02DC || cp === 0x02D9) return '悬浮音标';
      if (cp >= 0x0021 && cp <= 0x007E) return 'ASCII拉丁';
      if (cp >= 0x00A0 && cp <= 0x024F) return '北欧拉丁';
      if (cp >= 0x0250 && cp <= 0x02AF) return 'IPA音标';
      if (cp >= 0x0300 && cp <= 0x036F) return '组合叠甲';
      if (cp >= 0x0370 && cp <= 0x03FF) return '希腊铭文';
      if (cp >= 0x0400 && cp <= 0x052F) return '西里尔';
      if (cp >= 0x0530 && cp <= 0x058F) return '亚美尼亚';
      if (cp >= 0x0E00 && cp <= 0x0EFF) return '泰老流线';
      if (cp >= 0x10A0 && cp <= 0x10FF) return '格鲁吉亚';
      if (cp >= 0x1200 && cp <= 0x137F) return '吉兹碑文';
      if (cp >= 0x13A0 && cp <= 0x13FF) return '切罗基';
      if (cp >= 0x1400 && cp <= 0x167F) return '加拿大音节';
      if (cp >= 0x16A0 && cp <= 0x16FF) return '卢恩符文';
      if (cp >= 0x1D00 && cp <= 0x1DBF) return '小型大写';
      if (cp >= 0x2070 && cp <= 0x209F) return '上下角标';
      if (cp >= 0x20D0 && cp <= 0x20FF) return '晶格叠甲';
      if (cp >= 0x2100 && cp <= 0x214F) return 'BMP手写体';
      if (cp >= 0x2460 && cp <= 0x24FF) return '几何圆环';
      if (cp >= 0x2C80 && cp <= 0x2CFF) return '科普特';
      if (cp >= 0x2D30 && cp <= 0x2D7F) return '提非纳';
      if (cp >= 0xA000 && cp <= 0xA48F) return '彝文图腾';
      if (cp >= 0x1D400 && cp <= 0x1D7FF) return 'SMP数学花体';
      if (cp >= 0x1F100 && cp <= 0x1F1FF) return 'SMP几何方章';
      return '异体区块';
    }

    function analyzeAndDecodeUnicodeString(rawStr) {
      const graphemes = splitGraphemes(rawStr);
      const styled = hasStyledUnicode(rawStr);
      const slots = [];

      for (let i = 0; i < graphemes.length; i++) {
        const g = graphemes[i];
        const baseGlyph = stripCombiningMarksFromGlyph(g);

        if (/^[A-Za-z0-9]$/.test(baseGlyph)) {
          slots.push({ baseChar: baseGlyph, glyph: g, locked: false, injected: false });
        } else if (REVERSE_BASE_MAP.has(baseGlyph)) {
          slots.push({ baseChar: REVERSE_BASE_MAP.get(baseGlyph), glyph: g, locked: false, injected: false });
        } else if (baseGlyph === SPACE_U2005 || baseGlyph === SPACE_HAIR || baseGlyph === '\u2002' || baseGlyph === '\u2003') {
          const prevSlot = slots[slots.length - 1];
          const nextG = graphemes[i + 1];
          const nextBase = nextG ? stripCombiningMarksFromGlyph(nextG) : '';
          const nextIsWord = Boolean(nextBase && (/^[A-Za-z0-9]$/.test(nextBase) || REVERSE_BASE_MAP.has(nextBase)));
          const prevWasWord = Boolean(prevSlot && (isAsciiAlpha(prevSlot.baseChar) || prevSlot.baseChar === ','));
          slots.push({ baseChar: ' ', glyph: g, locked: false, injected: !(prevWasWord && nextIsWord) });
        } else if (baseGlyph === CEDILLA) {
          slots.push({ baseChar: ',', glyph: g, locked: false, injected: !Boolean(graphemes[i + 1]) });
        } else if (STANDALONE_MODIFIER_SET.has(baseGlyph) || baseGlyph === '「' || baseGlyph === '」' || baseGlyph === '˙') {
          slots.push({ baseChar: baseGlyph, glyph: g, locked: false, injected: true });
        } else {
          slots.push({ baseChar: baseGlyph, glyph: g, locked: false, injected: false });
        }
      }

      return {
        hasStyledUnicode: styled,
        decodedPlain: decodeToPlainAscii(rawStr) || 'haohaoid',
        slots
      };
    }

    function isSubOrSuperGlyph(g) {
      return SUBSCRIPT_GLYPH_SET.has(g) || SUPERSCRIPT_GLYPH_SET.has(g);
    }

    function detectDominantSurgeryDict(slots) {
      const candidates = [
        MAPS.flowingLoopScript, MAPS.boldScript, MAPS.regularScript,
        MAPS.smallCaps, MAPS.cherokee, MAPS.nordicFrost, MAPS.boldFraktur,
        MAPS.regularFraktur, MAPS.doubleStruck, MAPS.canadian, MAPS.runic
      ];
      let bestDict = MAPS.flowingLoopScript;
      let bestScore = 0;

      for (const dict of candidates) {
        let score = 0;
        for (const s of slots) {
          if (!isAsciiAlpha(s.baseChar)) continue;
          const baseGlyph = Array.from(s.glyph)[0];
          if (isSubOrSuperGlyph(baseGlyph)) continue;
          if (mapChar(s.baseChar, dict) === baseGlyph || mapChar(s.baseChar.toUpperCase(), dict) === baseGlyph || mapChar(s.baseChar.toLowerCase(), dict) === baseGlyph) {
            score++;
          }
        }
        if (score > bestScore) {
          bestScore = score;
          bestDict = dict;
        }
      }
      return bestScore > 0 ? bestDict : null;
    }

    function restoreSlotToNormalGlyph(slot, dominantDict) {
      const resolvedBase = isAsciiAlpha(slot.baseChar) ? slot.baseChar : decodeCharToAscii(slot.glyph);
      if (!isAsciiAlpha(resolvedBase)) return slot.baseChar || slot.glyph;
      return dominantDict ? mapChar(resolvedBase, dominantDict) : resolvedBase;
    }

    // =========================================================================
    // 3. TRANSFORMATION & 8-DRAW BENTO SPECIMEN GENERATOR
    // =========================================================================

    function tokenizeWords(str) {
      const tokens = [];
      let buf = '';
      let wordMode = null;
      for (const ch of Array.from(str)) {
        const alpha = isAsciiAlpha(ch);
        if (wordMode === null) {
          wordMode = alpha;
          buf = ch;
        } else if (alpha === wordMode) {
          buf += ch;
        } else {
          tokens.push({ type: wordMode ? 'word' : 'sep', value: buf });
          wordMode = alpha;
          buf = ch;
        }
      }
      if (buf) tokens.push({ type: wordMode ? 'word' : 'sep', value: buf });
      return tokens;
    }

    function findRestrainedMicroDip(wordChars, maxCount = 1) {
      const n = wordChars.length;
      if (n < 4) return new Set();
      const valid = wordChars.map(c => Boolean(TRUE_SUBSCRIPTS[c.toLowerCase()]));
      const center = (n - 1) / 2;

      if (maxCount === 2 && n >= 6) {
        let bestPair = null;
        let bestDist = Infinity;
        for (let i = 1; i <= n - 3; i++) {
          if (valid[i] && valid[i + 1]) {
            const d = Math.abs((i + 0.5) - center);
            if (d < bestDist) {
              bestDist = d;
              bestPair = [i, i + 1];
            }
          }
        }
        if (bestPair) return new Set(bestPair);
      }

      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = Math.max(1, Math.floor(n / 2)); i <= n - 2; i++) {
        if (valid[i]) {
          const d = Math.abs(i - center);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
      }
      if (bestIdx === -1) {
        for (let i = 1; i <= n - 2; i++) {
          if (valid[i]) return new Set([i]);
        }
      }
      return bestIdx !== -1 ? new Set([bestIdx]) : new Set();
    }

    function applyGlobalSeparators(sepStr, opts) {
      let out = '';
      for (const ch of Array.from(sepStr)) {
        if (ch === ',' && opts.cedilla) out += CEDILLA;
        else if (ch === ' ' && opts.u2005) out += SPACE_U2005;
        else out += ch;
      }
      return out;
    }

    function wrapTrailingU2005(str, opts) {
      if (!str) return '';
      if (opts.u2005 && !str.endsWith(SPACE_U2005)) return str + SPACE_U2005;
      return str;
    }

    function runPresetTransform(text, dict, opts, extra = {}) {
      const tokens = tokenizeWords(text);
      const parts = tokens.map(tok => {
        if (tok.type === 'sep') return applyGlobalSeparators(tok.value, opts);
        const chars = Array.from(tok.value);
        const dipSet = (extra.allowDip && opts.dip)
          ? findRestrainedMicroDip(chars, extra.maxDip || 1)
          : new Set();

        return chars.map((ch, idx) => {
          if (dipSet.has(idx) && TRUE_SUBSCRIPTS[ch.toLowerCase()]) return TRUE_SUBSCRIPTS[ch.toLowerCase()];
          if (extra.allowSharp && idx === 0 && opts.sharp && SHARP_INITIALS[ch.toUpperCase()]) return SHARP_INITIALS[ch.toUpperCase()];
          if (extra.slashInnerO && idx > 0 && opts.sharp && (ch === 'o' || ch === 'O')) return ch === 'O' ? 'Ø' : 'ø';
          let g = mapChar(ch, dict);
          if (extra.overlay) g += extra.overlay;
          return g;
        }).join(extra.innerGlue || '');
      });
      return wrapTrailingU2005(parts.join(''), opts);
    }

    function randItem(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function buildGachaCandidate(baseAsciiText, mode, opts, recipeObj, variantSalt = 0) {
      const raw = (baseAsciiText || '').trim() || 'haohaoid';
      const tokens = tokenizeWords(raw);
      const slots = [];
      const tag = recipeObj.name;

      if (mode === 'cold') {
        tokens.forEach(tok => {
          if (tok.type === 'sep') {
            for (const c of Array.from(tok.value)) {
              if (c === ',') slots.push({ baseChar: ',', glyph: opts.cedilla ? CEDILLA : ',' });
              else if (c === ' ') slots.push({ baseChar: ' ', glyph: opts.u2005 ? SPACE_U2005 : ' ' });
              else slots.push({ baseChar: c, glyph: c });
            }
            return;
          }
          const chars = Array.from(tok.value);
          const singleDip = (recipeObj.type === 'bladeScriptSingleDip' && opts.dip)
            ? findRestrainedMicroDip(chars, 1)
            : new Set();

          chars.forEach((ch, idx) => {
            if (recipeObj.type === 'breathCaps' && idx > 0 && opts.u2005) {
              slots.push({ baseChar: ' ', glyph: SPACE_U2005, injected: true });
            }
            const U = ch.toUpperCase();
            const L = ch.toLowerCase();
            if (recipeObj.type === 'nordicFull') {
              const useUpper = (variantSalt % 2 === 1) && idx === 0;
              slots.push({ baseChar: ch, glyph: mapChar(useUpper ? U : ch, MAPS.nordicFrost) });
            } else if (recipeObj.type === 'cherokeeCaps') {
              if (idx === 0 || (variantSalt % 2 === 0 && idx === chars.length - 1)) slots.push({ baseChar: ch, glyph: mapChar(U, MAPS.cherokee) });
              else if (opts.sharp && L === 'o') slots.push({ baseChar: ch, glyph: 'ø' });
              else slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.smallCaps) });
            } else if (recipeObj.type === 'bladeScriptSingleDip') {
              if (idx === 0 && opts.sharp && SHARP_INITIALS[U]) slots.push({ baseChar: ch, glyph: SHARP_INITIALS[U] });
              else if (singleDip.has(idx) && TRUE_SUBSCRIPTS[L]) slots.push({ baseChar: ch, glyph: TRUE_SUBSCRIPTS[L] });
              else slots.push({ baseChar: ch, glyph: mapChar(ch, variantSalt % 2 === 0 ? MAPS.boldScript : MAPS.regularScript) });
            } else if (recipeObj.type === 'smallCapsFrost' || recipeObj.type === 'breathCaps') {
              if (opts.sharp && L === 'o') slots.push({ baseChar: ch, glyph: 'ø' });
              else slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.smallCaps) });
            } else if (recipeObj.type === 'cherokeeFull') {
              slots.push({ baseChar: ch, glyph: mapChar(U, MAPS.cherokee) });
            } else if (recipeObj.type === 'canadianGeo') {
              slots.push({ baseChar: ch, glyph: mapChar(U, MAPS.canadian) });
            } else if (recipeObj.type === 'greekCaps') {
              slots.push({ baseChar: ch, glyph: idx === 0 ? mapChar(U, MAPS.greek) : mapChar(ch, MAPS.smallCaps) });
            } else if (recipeObj.type === 'doubleBlade') {
              slots.push({ baseChar: ch, glyph: (idx === 0 && opts.sharp && SHARP_INITIALS[U]) ? SHARP_INITIALS[U] : mapChar(ch, MAPS.doubleStruck) });
            } else if (recipeObj.type === 'tifinaghCold') {
              slots.push({ baseChar: ch, glyph: mapChar(U, MAPS.tifinagh) });
            } else {
              slots.push({ baseChar: ch, glyph: mapChar(U, MAPS.yiTotem) });
            }
          });
        });
      } else if (mode === 'float') {
        tokens.forEach(tok => {
          if (tok.type === 'sep') {
            for (const c of Array.from(tok.value)) {
              if (c === ',') slots.push({ baseChar: ',', glyph: opts.cedilla ? BUBBLE_RING : ',' });
              else if (c === ' ') slots.push({ baseChar: ' ', glyph: opts.u2005 ? SPACE_U2005 : ' ' });
              else slots.push({ baseChar: c, glyph: c });
            }
            return;
          }
          const chars = Array.from(tok.value);
          const mid = Math.max(1, Math.ceil(chars.length / 2) - (variantSalt % 2));

          chars.forEach((ch, idx) => {
            const L = ch.toLowerCase();
            if (opts.cedilla && recipeObj.type === 'bubbleLoop' && idx === mid) slots.push({ baseChar: '˚', glyph: BUBBLE_RING, injected: true });
            else if (opts.cedilla && recipeObj.type === 'breezeCut' && idx === mid) slots.push({ baseChar: '˜', glyph: BREEZE_WAVE, injected: true });
            else if (opts.u2005 && recipeObj.type === 'starlightHair' && idx > 0) slots.push({ baseChar: ' ', glyph: SPACE_HAIR, injected: true });

            if (recipeObj.type === 'bmpOneUnitAgile') {
              slots.push({ baseChar: ch, glyph: BMP_1U_AGILE_MAP[idx === 0 ? ch.toUpperCase() : L] || ch });
            } else if (recipeObj.type === 'archFloat') {
              const archPos = variantSalt % 2 === 0 ? (idx === 1 || idx === 2) : (idx === 2 || idx === 3);
              if (opts.dip && chars.length >= 4 && archPos && TRUE_SUPERSCRIPTS[L]) slots.push({ baseChar: ch, glyph: TRUE_SUPERSCRIPTS[L] });
              else slots.push({ baseChar: ch, glyph: mapChar(idx === 0 ? ch.toUpperCase() : ch, MAPS.flowingLoopScript) });
            } else if (recipeObj.type === 'featherTail') {
              if (opts.dip && chars.length >= 3 && idx >= chars.length - 2 && TRUE_SUPERSCRIPTS[L]) slots.push({ baseChar: ch, glyph: TRUE_SUPERSCRIPTS[L] });
              else slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) });
            } else if (recipeObj.type === 'waterdrop') {
              slots.push({ baseChar: ch, glyph: mapChar(L, MAPS.waterdropSwirl) });
            } else if (recipeObj.type === 'curlFloat') {
              if (idx === 0) slots.push({ baseChar: ch, glyph: mapChar(L, MAPS.ipaPhonetic) });
              else if (opts.dip && idx === 1 && TRUE_SUPERSCRIPTS[L]) slots.push({ baseChar: ch, glyph: TRUE_SUPERSCRIPTS[L] });
              else slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) });
            } else if (recipeObj.type === 'elvenFlow') {
              slots.push({ baseChar: ch, glyph: mapChar(L, MAPS.georgian) });
            } else if (recipeObj.type === 'thaiSilk') {
              slots.push({ baseChar: ch, glyph: mapChar(L, MAPS.thaiLao) });
            } else {
              slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) });
            }
          });
        });
      } else {
        tokens.forEach(tok => {
          if (tok.type === 'sep') {
            for (const c of Array.from(tok.value)) {
              slots.push({ baseChar: c, glyph: c === ',' ? (opts.cedilla ? '†' : ',') : (c === ' ' && opts.u2005 ? SPACE_U2005 : c) });
            }
            return;
          }
          const chars = Array.from(tok.value);
          chars.forEach((ch, idx) => {
            let g = (idx === 0 && opts.sharp && !recipeObj.mark && SHARP_INITIALS[ch.toUpperCase()] && recipeObj.dict === MAPS.boldFraktur)
              ? SHARP_INITIALS[ch.toUpperCase()]
              : mapChar(ch, recipeObj.dict);
            if (recipeObj.mark && opts.cedilla) g += recipeObj.mark;
            slots.push({ baseChar: ch, glyph: g });
          });
        });
      }

      if (opts.u2005 && slots.length > 0 && slots[slots.length - 1].glyph !== SPACE_U2005) {
        slots.push({ baseChar: ' ', glyph: SPACE_U2005, injected: true });
      }

      return { text: slots.map(s => s.glyph).join(''), tag, slots };
    }

    function getModeRecipePool(mode) {
      if (mode === 'cold') {
        return [
          { name: '北欧全斜线 (全1U)', type: 'nordicFull' },
          { name: '切罗基 × 小大写 (全1U)', type: 'cherokeeCaps' },
          { name: '小型大写 + Ø (全1U)', type: 'smallCapsFrost' },
          { name: '刀锋首字 + 微气口', type: 'bladeScriptSingleDip' },
          { name: '切罗基全衬线 (全1U)', type: 'cherokeeFull' },
          { name: '加拿大几何 (全1U)', type: 'canadianGeo' },
          { name: '希腊碑铭 × 小大写', type: 'greekCaps' },
          { name: '窄距呼吸小大写', type: 'breathCaps' },
          { name: '提非纳几何 (全1U)', type: 'tifinaghCold' },
          { name: '彝文高冷图腾 (全1U)', type: 'yiCold' }
        ];
      }
      if (mode === 'float') {
        return [
          { name: 'BMP 零双码灵动体 (全1U)', type: 'bmpOneUnitAgile' },
          { name: '蜻蜓点水上扬', type: 'archFloat' },
          { name: '气泡留白游丝', type: 'bubbleLoop' },
          { name: '水滴旋尾流线', type: 'waterdrop' },
          { name: '尾羽轻扬手写', type: 'featherTail' },
          { name: '微风波浪音节', type: 'breezeCut' },
          { name: 'IPA 内旋浮空', type: 'curlFloat' },
          { name: '发丝微距花体', type: 'starlightHair' },
          { name: '格鲁吉亚轻弧 (全1U)', type: 'elvenFlow' },
          { name: '东南亚丝绸回环 (全1U)', type: 'thaiSilk' }
        ];
      }
      return [
        { name: '古卢恩石刻 (全1U)', dict: MAPS.runic, mark: '' },
        { name: '中世纪手抄卷 (全1U)', dict: MAPS.medieval, mark: '' },
        { name: '重哥特 × 北欧刃', dict: MAPS.boldFraktur, mark: '' },
        { name: '45° 斜刃贯穿', dict: MAPS.smallCaps, mark: '\u0337' },
        { name: '细哥特底轨', dict: MAPS.regularFraktur, mark: '\u0331' },
        { name: '菱形晶格封印', dict: MAPS.smallCaps, mark: '\u20DF' },
        { name: '横线封印花体', dict: MAPS.boldScript, mark: '\u0336' },
        { name: '十字暗记斜线', dict: MAPS.nordicFrost, mark: '\u0353' }
      ];
    }

    function rollEightGachaCards(baseAsciiText, mode, opts) {
      const cleanSource = decodeToPlainAscii(baseAsciiText) || 'haohaoid';
      const pool = shuffleArray(getModeRecipePool(mode));
      const batch = [];
      const seen = new Set();

      for (const salt of [0, 1, 2]) {
        for (const recipe of pool) {
          if (batch.length >= 8) break;
          const cand = buildGachaCandidate(cleanSource, mode, opts, recipe, salt);
          if (!seen.has(cand.text)) {
            seen.add(cand.text);
            batch.push(cand);
          }
        }
        if (batch.length >= 8) break;
      }
      return batch;
    }

    // =========================================================================
    // 4. SEQUENCER 4-TAB CHARACTER CATALOG (WITH 1U/2U TELEMETRY & AGILE CURATION)
    // =========================================================================

    function getCharacterReplacementTabs(baseChar) {
      if (!isAsciiAlpha(baseChar)) {
        return [
          {
            id: 'punct',
            name: '断拍标点与窄空格',
            items: [
              { glyph: BUBBLE_RING, label: '气泡圆圈 ˚' },
              { glyph: CEDILLA, label: '法语软音符 ¸' },
              { glyph: ELLIPSIS, label: '省略修饰 …' },
              { glyph: BREEZE_WAVE, label: '微风波浪 ˜' },
              { glyph: SPACE_U2005, label: 'U+2005 四分窄格' },
              { glyph: SPACE_HAIR, label: 'U+200A 发丝窄格' },
              { glyph: '·', label: '极简中点' },
              { glyph: '†', label: '哥特短剑' }
            ]
          }
        ];
      }

      const U = baseChar.toUpperCase();
      const L = baseChar.toLowerCase();

      function dedupe(list) {
        const seen = new Set();
        return list.filter(item => {
          if (!item.glyph || seen.has(item.glyph)) return false;
          seen.add(item.glyph);
          return true;
        });
      }

      const extraAgile = [];
      if (BMP_1U_AGILE_MAP[U]) extraAgile.push({ glyph: BMP_1U_AGILE_MAP[U], label: '1U 省位灵动大' });
      if (BMP_1U_AGILE_MAP[L]) extraAgile.push({ glyph: BMP_1U_AGILE_MAP[L], label: '1U 省位灵动小' });
      if (U === 'C') {
        extraAgile.push(
          { glyph: 'ɕ', label: '水滴内旋 ɕ' },
          { glyph: '૮', label: '轻羽弯月 ૮' },
          { glyph: 'ƈ', label: '顶钩上扬 ƈ' },
          { glyph: 'ς', label: '希腊水滴尾 ς' },
          { glyph: 'ᑢ', label: '半月细弧 ᑢ' }
        );
      } else if (U === 'H') {
        extraAgile.push(
          { glyph: 'ℋ', label: '古典游丝 ℋ' },
          { glyph: 'ℎ', label: '普朗克斜体 ℎ' },
          { glyph: 'ɦ', label: 'IPA 内旋钩 ɦ' },
          { glyph: 'ʰ', label: '蜻蜓浮空 ʰ' }
        );
      }

      return [
        {
          id: 'script_float',
          name: '01 灵动花体与省位1U',
          items: dedupe([
            ...extraAgile,
            { glyph: TRUE_SUPERSCRIPTS[L], label: '上标轻浮空' },
            { glyph: TRUE_SUBSCRIPTS[L], label: '微沉降下标' },
            { glyph: mapChar(U, MAPS.flowingLoopScript), label: '游丝细花体大' },
            { glyph: mapChar(L, MAPS.flowingLoopScript), label: '游丝细花体小' },
            { glyph: mapChar(U, MAPS.boldScript), label: '粗花体大写' },
            { glyph: mapChar(L, MAPS.boldScript), label: '粗花体小写' },
            { glyph: mapChar(U, MAPS.boldFraktur), label: '暗黑粗哥特' },
            { glyph: mapChar(L, MAPS.regularFraktur), label: '古典细哥特' }
          ])
        },
        {
          id: 'nordic_blade',
          name: '02 北欧刀锋与小大写 (全1U)',
          items: dedupe([
            { glyph: SHARP_INITIALS[U], label: '招牌刀锋首字' },
            { glyph: mapChar(U, MAPS.nordicFrost), label: '北欧斜线大' },
            { glyph: mapChar(L, MAPS.nordicFrost), label: '北欧斜线小' },
            { glyph: mapChar(U, MAPS.currencyBlade), label: '货币切割体' },
            { glyph: mapChar(L, MAPS.smallCaps), label: '极简小型大写' },
            { glyph: mapChar(U, MAPS.medieval), label: '中世纪古卷' },
            { glyph: mapChar(U, MAPS.doubleStruck), label: '空心双线体' },
            { glyph: baseChar, label: 'ASCII 原字母' }
          ])
        },
        {
          id: 'global_homoglyph',
          name: '03 切罗基与全球异体 (全1U)',
          items: dedupe([
            { glyph: mapChar(U, MAPS.cherokee), label: '切罗基衬线' },
            { glyph: mapChar(L, MAPS.cherokee), label: '切罗基异体' },
            { glyph: mapChar(U, MAPS.canadian), label: '加拿大几何' },
            { glyph: mapChar(U, MAPS.runic), label: '北欧卢恩刻' },
            { glyph: mapChar(U, MAPS.greek), label: '希腊碑铭体' },
            { glyph: mapChar(U, MAPS.cyrillic), label: '西里尔重工' },
            { glyph: mapChar(L, MAPS.georgian), label: '格鲁吉亚弧' },
            { glyph: mapChar(U, MAPS.yiTotem), label: '彝文几何图腾' },
            { glyph: mapChar(U, MAPS.tifinagh), label: '柏柏尔提非纳' }
          ])
        },
        {
          id: 'phonetic_seal',
          name: '04 音标与叠甲封印 (+1CP)',
          items: dedupe([
            { glyph: mapChar(L, MAPS.ipaPhonetic), label: 'IPA 内旋音标' },
            { glyph: mapChar(L, MAPS.thaiLao), label: '东南亚回环' },
            { glyph: mapChar(L, MAPS.smallCaps) + '\u0337', label: '45° 斜刃贯穿' },
            { glyph: (BMP_1U_AGILE_MAP[L] || L) + '\u0307', label: '1U 星芒顶微点' },
            { glyph: mapChar(L, MAPS.smallCaps) + '\u20DF', label: '菱形晶格印' },
            { glyph: mapChar(U, MAPS.cherokee) + '\u0331', label: '契约底单轨' }
          ])
        }
      ];
    }

    function rollSingleSlotGlyph(baseChar, currentGlyph, mode) {
      let resolvedBase = isAsciiAlpha(baseChar) ? baseChar : decodeCharToAscii(currentGlyph);
      if (!resolvedBase) resolvedBase = baseChar || 'h';
      const tabs = getCharacterReplacementTabs(resolvedBase);
      if (tabs.length === 1) {
        const pool = tabs[0].items.map(i => i.glyph).filter(g => g && g !== currentGlyph);
        return pool.length ? randItem(pool) : currentGlyph;
      }
      let items = [];
      if (mode === 'float') items = [...tabs[0].items.slice(0, 7), ...tabs[2].items.slice(5, 8)];
      else if (mode === 'gothic') items = [...tabs[0].items.slice(6), ...tabs[3].items.slice(2)];
      else items = [...tabs[1].items.slice(0, 6), ...tabs[2].items.slice(0, 5)];

      let candidates = items.map(i => i.glyph).filter(g => g && g !== currentGlyph && !isAsciiAlpha(g));
      if (!candidates.length) {
        candidates = tabs.flatMap(t => t.items.map(i => i.glyph)).filter(g => g && g !== currentGlyph && !isAsciiAlpha(g));
      }
      return candidates.length ? randItem(candidates) : currentGlyph;
    }

    // =========================================================================
    // 5. 58 GLOBAL UNICODE SCRIPT ARCHIVE CATALOG
    // =========================================================================

    const PRESETS = [
      {
        id: 'agl_bmp_1u', cat: 'agile', name: 'BMP 零双码省位灵动体', block: 'All 1-Unit BMP Script',
        transform(t, o) {
          return wrapTrailingU2005(tokenizeWords(t).map(tok => {
            if (tok.type === 'sep') return applyGlobalSeparators(tok.value, o);
            return Array.from(tok.value).map((ch, idx) => BMP_1U_AGILE_MAP[idx === 0 ? ch.toUpperCase() : ch.toLowerCase()] || ch).join('');
          }).join(''), o);
        }
      },
      {
        id: 'agl_dragonfly_arch', cat: 'agile', name: '蜻蜓点水浮空上扬', block: 'Script + Superscript',
        transform(t, o) {
          return wrapTrailingU2005(tokenizeWords(t).map(tok => {
            if (tok.type === 'sep') return applyGlobalSeparators(tok.value, o);
            const chars = Array.from(tok.value);
            return chars.map((ch, idx) => {
              const L = ch.toLowerCase();
              if (o.dip && chars.length >= 5 && idx >= 1 && idx <= 2 && TRUE_SUPERSCRIPTS[L]) return TRUE_SUPERSCRIPTS[L];
              return mapChar(idx === 0 ? ch.toUpperCase() : ch, MAPS.flowingLoopScript);
            }).join('');
          }).join(''), o);
        }
      },
      {
        id: 'agl_bubble_loop', cat: 'agile', name: '气泡留白游丝花体', block: 'Loop Script + U+02DA',
        transform(t, o) {
          return wrapTrailingU2005(tokenizeWords(t).map(tok => {
            if (tok.type === 'sep') return applyGlobalSeparators(tok.value, o);
            const chars = Array.from(tok.value);
            const mid = Math.ceil(chars.length / 2);
            return chars.map((ch, idx) => {
              const g = mapChar(ch.toLowerCase(), MAPS.flowingLoopScript);
              return (o.cedilla && idx === mid) ? (BUBBLE_RING + g) : g;
            }).join('');
          }).join(''), o);
        }
      },
      { id: 'agl_waterdrop_swirl', cat: 'agile', name: '希腊水滴旋尾流线', block: 'IPA + Greek Waterdrop', transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.waterdropSwirl, o) },
      {
        id: 'agl_feather_tail', cat: 'agile', name: '尾羽轻扬古典手写', block: 'Script + Super Tail',
        transform(t, o) {
          return wrapTrailingU2005(tokenizeWords(t).map(tok => {
            if (tok.type === 'sep') return applyGlobalSeparators(tok.value, o);
            const chars = Array.from(tok.value);
            return chars.map((ch, idx) => {
              const L = ch.toLowerCase();
              if (o.dip && chars.length >= 4 && idx >= chars.length - 2 && TRUE_SUPERSCRIPTS[L]) return TRUE_SUPERSCRIPTS[L];
              return mapChar(ch, MAPS.flowingLoopScript);
            }).join('');
          }).join(''), o);
        }
      },
      {
        id: 'agl_breeze_wave', cat: 'agile', name: '微风波浪音节花体', block: 'Loop Script + U+02DC',
        transform(t, o) {
          return wrapTrailingU2005(tokenizeWords(t).map(tok => {
            if (tok.type === 'sep') return applyGlobalSeparators(tok.value, o);
            const chars = Array.from(tok.value);
            const mid = Math.ceil(chars.length / 2);
            return chars.map((ch, idx) => {
              const g = mapChar(ch.toLowerCase(), MAPS.flowingLoopScript);
              return (o.cedilla && idx === mid) ? (BREEZE_WAVE + g) : g;
            }).join('');
          }).join(''), o);
        }
      },
      { id: 'agl_small_caps', cat: 'agile', name: '纯净极简小型大写', block: 'Small Capitals (1U)', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o) },
      { id: 'agl_small_caps_frost', cat: 'agile', name: '北欧冷淡小型大写', block: 'Small Caps + Ø (1U)', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o, { slashInnerO: true }) },
      { id: 'agl_superscript_all', cat: 'agile', name: '全上标微缩悬浮体', block: 'Superscripts (1U)', transform: (t, o) => runPresetTransform(t, MAPS.superscript, o) },
      { id: 'agl_hair_breath', cat: 'agile', name: '发丝微距留白花体', block: 'U+200A Hair Kerning', transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.flowingLoopScript, o, { innerGlue: SPACE_HAIR }) },
      {
        id: 'agl_upside_mirror', cat: 'agile', name: '180° 倒置逆序镜像', block: 'Turned IPA Flip (1U)',
        transform(t, o) {
          const rev = Array.from(t).reverse();
          return wrapTrailingU2005(rev.map(c => c === ',' ? '‘' : (c === ' ' ? (o.u2005 ? SPACE_U2005 : ' ') : mapChar(c, MAPS.upsideDown))).join(''), o);
        }
      },
      { id: 'agl_fullwidth', cat: 'agile', name: '全角宽距排版留白', block: 'Fullwidth Forms (1U)', transform: (t, o) => runPresetTransform(t, MAPS.fullwidth, o) },
      { id: 'agl_circled_clean', cat: 'agile', name: '精密仪器空心圆环', block: 'Enclosed Circled (1U)', transform: (t, o) => runPresetTransform(t, MAPS.circled, o) },

      {
        id: 'str_cherokee_caps', cat: 'street', name: '切罗基 × 小型大写', block: 'Cherokee + Caps (1U)',
        transform(t, o) {
          return wrapTrailingU2005(tokenizeWords(t).map(tok => {
            if (tok.type === 'sep') return applyGlobalSeparators(tok.value, o);
            const chars = Array.from(tok.value);
            return chars.map((ch, idx) => {
              if (idx === 0 || idx === chars.length - 1) return mapChar(ch.toUpperCase(), MAPS.cherokee);
              if (o.sharp && ch.toLowerCase() === 'o') return 'ø';
              return mapChar(ch, MAPS.smallCaps);
            }).join('');
          }).join(''), o);
        }
      },
      { id: 'str_cherokee_full', cat: 'street', name: '美洲切罗基全衬线', block: 'Cherokee (1U)', transform: (t, o) => runPresetTransform(t.toUpperCase(), MAPS.cherokee, o) },
      { id: 'str_canadian_geo', cat: 'street', name: '加拿大原住民几何', block: 'Canadian (1U)', transform: (t, o) => runPresetTransform(t, MAPS.canadian, o) },
      { id: 'str_yi_totem', cat: 'street', name: '东方彝文远古图腾', block: 'Yi Syllables (1U)', transform: (t, o) => runPresetTransform(t, MAPS.yiTotem, o) },
      { id: 'str_tifinagh', cat: 'street', name: '撒哈拉柏柏尔提非纳', block: 'Tifinagh (1U)', transform: (t, o) => runPresetTransform(t, MAPS.tifinagh, o) },
      { id: 'str_ethiopic', cat: 'street', name: '埃塞俄比亚吉兹碑文', block: 'Ethiopic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.ethiopic, o) },
      { id: 'str_georgian_elven', cat: 'street', name: '格鲁吉亚藤蔓轻弧', block: 'Georgian (1U)', transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.georgian, o) },
      { id: 'str_armenian_arch', cat: 'street', name: '亚美尼亚古典拱弧', block: 'Armenian (1U)', transform: (t, o) => runPresetTransform(t, MAPS.armenian, o) },
      { id: 'str_thai_flow', cat: 'street', name: '东南亚泰老丝绸回环', block: 'Southeast Flow (1U)', transform: (t, o) => runPresetTransform(t, MAPS.thaiLao, o) },
      { id: 'str_ipa_geek', cat: 'street', name: 'IPA 国际音标内旋钩', block: 'IPA Extensions (1U)', transform: (t, o) => runPresetTransform(t, MAPS.ipaPhonetic, o) },
      { id: 'str_currency_blade', cat: 'street', name: '货币斜杠几何切割', block: 'Currency (1U)', transform: (t, o) => runPresetTransform(t, MAPS.currencyBlade, o) },
      { id: 'str_neg_circled', cat: 'street', name: '实心反白几何圆章', block: 'Neg Circled (2U)', transform: (t, o) => runPresetTransform(t, MAPS.negCircled, o) },
      { id: 'str_neg_squared', cat: 'street', name: '实心反白工业方印', block: 'Neg Squared (2U)', transform: (t, o) => runPresetTransform(t, MAPS.negSquared, o) },

      { id: 'nrd_frost_full', cat: 'nordic', name: '北欧凛冬同字重斜线', block: 'Nordic Stroke (1U)', transform: (t, o) => runPresetTransform(t, MAPS.nordicFrost, o) },
      { id: 'nrd_odd_device_sig', cat: 'nordic', name: '北欧刀锋 × 双字微沉降', block: 'Nordic Ø + Script', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o, { allowSharp: true, allowDip: true, maxDip: 2 }) },
      { id: 'nrd_single_dip_script', cat: 'nordic', name: '古典花体单字微气口', block: 'Script + 1-Char Dip', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o, { allowSharp: false, allowDip: true, maxDip: 1 }) },
      { id: 'nrd_elder_runic', cat: 'nordic', name: '古北欧维京卢恩符文', block: 'Elder Futhark (1U)', transform: (t, o) => runPresetTransform(t, MAPS.runic, o) },
      { id: 'nrd_greek_temple', cat: 'nordic', name: '古希腊神庙碑铭体', block: 'Greek (1U)', transform: (t, o) => runPresetTransform(t, MAPS.greek, o) },
      { id: 'nrd_cyrillic_cold', cat: 'nordic', name: '西里尔重工铭牌体', block: 'Cyrillic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.cyrillic, o) },
      { id: 'nrd_coptic_sacred', cat: 'nordic', name: '古埃及科普特圣书体', block: 'Coptic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.coptic, o) },
      { id: 'nrd_medieval_scroll', cat: 'nordic', name: '中世纪盎格鲁古卷体', block: 'Insular Latin (1U)', transform: (t, o) => runPresetTransform(t, MAPS.medieval, o) },
      { id: 'nrd_spaced_frost', cat: 'nordic', name: '北欧窄距呼吸铭牌', block: 'U+2005 + Nordic', transform: (t, o) => runPresetTransform(t, MAPS.nordicFrost, o, { innerGlue: o.u2005 ? SPACE_U2005 : '' }) },
      {
        id: 'nrd_cedilla_cut', cat: 'nordic', name: '法语软音符双段断拍', block: 'U+00B8 Break (1U)',
        transform(t, o) {
          const clean = t.trim();
          if (o.cedilla && /^[A-Za-z]{4,}$/.test(clean)) {
            const cut = Math.ceil(clean.length / 2);
            return runPresetTransform(clean.slice(0, cut) + (o.u2005 ? ', ' : ',') + clean.slice(cut), MAPS.nordicFrost, o);
          }
          return runPresetTransform(t, MAPS.nordicFrost, o);
        }
      },
      {
        id: 'nrd_corner_plate', cat: 'nordic', name: '直角装帧线框铭牌', block: 'Bracket Plate (1U)',
        transform(t, o) {
          const inner = runPresetTransform(t, MAPS.nordicFrost, { ...o, u2005: false });
          return `「${SPACE_U2005}${inner}${SPACE_U2005}」`;
        }
      },

      { id: 'mth_bold_script', cat: 'math', name: '皇家铜版粗花体', block: 'Bold Script (2U)', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o) },
      { id: 'mth_reg_script', cat: 'math', name: '古典细线铜版花体', block: 'Reg Script (1U/2U)', transform: (t, o) => runPresetTransform(t, MAPS.regularScript, o) },
      { id: 'mth_bold_fraktur', cat: 'math', name: '中世纪教堂粗哥特', block: 'Bold Fraktur (2U)', transform: (t, o) => runPresetTransform(t, MAPS.boldFraktur, o) },
      { id: 'mth_reg_fraktur', cat: 'math', name: '德式细线古典哥特', block: 'Reg Fraktur (1U/2U)', transform: (t, o) => runPresetTransform(t, MAPS.regularFraktur, o) },
      { id: 'mth_double_struck', cat: 'math', name: '学院黑板空心双线', block: 'Double-Struck (2U)', transform: (t, o) => runPresetTransform(t, MAPS.doubleStruck, o) },
      { id: 'mth_serif_bold', cat: 'math', name: '刊头高对比粗衬线', block: 'Serif Bold (2U)', transform: (t, o) => runPresetTransform(t, MAPS.serifBold, o) },
      { id: 'mth_serif_italic', cat: 'math', name: '书卷古典斜衬线体', block: 'Serif Italic (2U)', transform: (t, o) => runPresetTransform(t, MAPS.serifItalic, o) },
      { id: 'mth_serif_bi', cat: 'math', name: '戏剧张力粗斜衬线', block: 'Serif Bold Italic', transform: (t, o) => runPresetTransform(t, MAPS.serifBoldItalic, o) },
      { id: 'mth_sans_reg', cat: 'math', name: '现代纯净几何无衬线', block: 'Math Sans (2U)', transform: (t, o) => runPresetTransform(t, MAPS.sansRegular, o) },
      { id: 'mth_sans_bold', cat: 'math', name: '工业紧排无衬线粗体', block: 'Sans Bold (2U)', transform: (t, o) => runPresetTransform(t, MAPS.sansBold, o) },
      { id: 'mth_sans_italic', cat: 'math', name: '流线极简无衬线斜体', block: 'Sans Italic (2U)', transform: (t, o) => runPresetTransform(t, MAPS.sansItalic, o) },
      { id: 'mth_sans_bi', cat: 'math', name: '机能斜切无衬线粗体', block: 'Sans Bold Italic', transform: (t, o) => runPresetTransform(t, MAPS.sansBoldItalic, o) },
      { id: 'mth_monospace', cat: 'math', name: '精密仪器等宽打字机', block: 'Monospace (2U)', transform: (t, o) => runPresetTransform(t, MAPS.monospace, o) },

      { id: 'sel_slash_blade', cat: 'seal', name: '45° 短斜刃贯穿小大写', block: 'U+0337 Overlay', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o, { overlay: o.cedilla ? '\u0337' : '' }) },
      { id: 'sel_long_stroke', cat: 'seal', name: '档案横线贯穿粗花体', block: 'U+0336 Stroke', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o, { overlay: o.cedilla ? '\u0336' : '' }) },
      { id: 'sel_cherokee_macron', cat: 'seal', name: '切罗基契约底单轨', block: 'U+0331 Macron', transform: (t, o) => runPresetTransform(t.toUpperCase(), MAPS.cherokee, o, { overlay: o.cedilla ? '\u0331' : '' }) },
      { id: 'sel_diamond_lattice', cat: 'seal', name: '几何菱形晶格封印', block: 'U+20DF Diamond', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o, { overlay: o.cedilla ? '\u20DF' : '' }) },
      { id: 'sel_seagull_gothic', cat: 'seal', name: '底浮雕暗纹粗哥特', block: 'U+033C Seagull', transform: (t, o) => runPresetTransform(t, MAPS.boldFraktur, o, { overlay: o.cedilla ? '\u033C' : '' }) },
      { id: 'sel_star_dot', cat: 'seal', name: '星芒顶冠微点游丝', block: 'U+0307 Star Dot', transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.flowingLoopScript, o, { overlay: o.cedilla ? '\u0307' : '' }) },
      { id: 'sel_serif_slash', cat: 'seal', name: '长斜杠解构刊头衬线', block: 'U+0338 Solidus', transform: (t, o) => runPresetTransform(t, MAPS.serifBold, o, { overlay: o.cedilla ? '\u0338' : '' }) },
      { id: 'sel_nordic_cross', cat: 'seal', name: '十字暗记北欧斜线', block: 'U+0353 Cross', transform: (t, o) => runPresetTransform(t, MAPS.nordicFrost, o, { overlay: o.cedilla ? '\u0353' : '' }) }
    ];

    // =========================================================================
    // 6. STATE & UI RENDERING
    // =========================================================================

    const state = {
      theme: 'rams',
      rawInput: 'haohaoid',
      baseAsciiText: 'haohaoid',
      isCustomStyledInput: false,
      randomMode: 'float',
      batchNum: 1,
      gachaCards: [],
      opts: { sharp: true, dip: true, cedilla: true, u2005: true },
      platformLimitU16: 14,
      surgeryTitle: 'BMP 零双码省位灵动体',
      surgerySlots: [],
      activeSlotIdx: null,
      activeDrawerTabIdx: 0,
      inspectorOpen: true,
      activeCat: 'all',
      searchQuery: ''
    };

    const el = {
      sourceInput: document.getElementById('source-input'),
      inputMiniTelemetry: document.getElementById('input-mini-telemetry'),
      clearInputBtn: document.getElementById('clear-input-btn'),
      reverseDecodeBanner: document.getElementById('reverse-decode-banner'),
      reverseDecodedWord: document.getElementById('reverse-decoded-word'),
      reapplyTemplateFromPlainBtn: document.getElementById('reapply-template-from-plain-btn'),
      primaryGachaBtn: document.getElementById('primary-gacha-btn'),
      gachaDiceIcon: document.getElementById('gacha-dice-icon'),
      rerollBatchBtn: document.getElementById('reroll-batch-btn'),
      gachaModeBadge: document.getElementById('gacha-mode-badge'),
      gachaBatchNum: document.getElementById('gacha-batch-num'),
      gachaCardsGrid: document.getElementById('gacha-cards-grid'),
      togSharp: document.getElementById('tog-sharp'),
      togDip: document.getElementById('tog-dip'),
      togCedilla: document.getElementById('tog-cedilla'),
      togU2005: document.getElementById('tog-u2005'),
      indSharp: document.getElementById('ind-sharp'),
      indDip: document.getElementById('ind-dip'),
      indCedilla: document.getElementById('ind-cedilla'),
      indU2005: document.getElementById('ind-u2005'),
      disableAllRecipeBtn: document.getElementById('disable-all-recipe-btn'),
      resetRecipeBtn: document.getElementById('reset-recipe-btn'),
      surgerySourceBadge: document.getElementById('surgery-source-badge'),
      directSurgeryImportInput: document.getElementById('direct-surgery-import-input'),
      directSurgeryImportBtn: document.getElementById('direct-surgery-import-btn'),
      demoImportStyledBtn: document.getElementById('demo-import-styled-btn'),
      surgeryLivePreview: document.getElementById('surgery-live-preview'),
      surgerySlotCount: document.getElementById('surgery-slot-count'),
      surgerySlotsRow: document.getElementById('surgery-slots-row'),
      compressBmpBtn: document.getElementById('compress-bmp-btn'),
      limitPresetSelect: document.getElementById('limit-preset-select'),
      teleCpTotal: document.getElementById('tele-cp-total'),
      teleCpDetail: document.getElementById('tele-cp-detail'),
      teleU16Total: document.getElementById('tele-u16-total'),
      teleU16Detail: document.getElementById('tele-u16-detail'),
      teleUtf8Total: document.getElementById('tele-utf8-total'),
      teleGraphemeTotal: document.getElementById('tele-grapheme-total'),
      teleLimitStatus: document.getElementById('tele-limit-status'),
      teleLimitFraction: document.getElementById('tele-limit-fraction'),
      teleLimitBar: document.getElementById('tele-limit-bar'),
      unlockAllBtn: document.getElementById('unlock-all-btn'),
      rerollUnlockedBtn: document.getElementById('reroll-unlocked-btn'),
      copySurgeryBtn: document.getElementById('copy-surgery-btn'),
      insertBubbleBtn: document.getElementById('insert-bubble-btn'),
      insertCedillaBtn: document.getElementById('insert-cedilla-btn'),
      insertEllipsisBtn: document.getElementById('insert-ellipsis-btn'),
      insertU2005Btn: document.getElementById('insert-u2005-btn'),
      purgeModifiersBtn: document.getElementById('purge-modifiers-btn'),
      resetRawWordBtn: document.getElementById('reset-raw-word-btn'),
      partsDrawer: document.getElementById('parts-drawer'),
      drawerTitle: document.getElementById('drawer-title'),
      stripActiveSlotMarkBtn: document.getElementById('strip-active-slot-mark-btn'),
      drawerCatTabs: document.getElementById('drawer-cat-tabs'),
      drawerItemsGrid: document.getElementById('drawer-items-grid'),
      deleteSlotBtn: document.getElementById('delete-slot-btn'),
      closeDrawerBtn: document.getElementById('close-drawer-btn'),
      toggleInspectorBtn: document.getElementById('toggle-inspector-btn'),
      inspectorStrip: document.getElementById('unicode-inspector-strip'),
      presetSearch: document.getElementById('preset-search'),
      presetCountBadge: document.getElementById('preset-count-badge'),
      presetsGrid: document.getElementById('presets-grid'),
      toast: document.getElementById('toast'),
      toastTitle: document.getElementById('toast-title'),
      toastValue: document.getElementById('toast-value'),
      toastNote: document.getElementById('toast-note')
    };

    function escapeHtml(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function applyTheme(themeId) {
      state.theme = themeId;
      document.documentElement.setAttribute('data-theme', themeId);
      document.querySelectorAll('.theme-switch-btn').forEach(btn => {
        const active = btn.getAttribute('data-set-theme') === themeId;
        btn.style.borderRadius = 'var(--rad)';
        btn.style.border = active ? '1px solid var(--line-strong)' : '1px solid transparent';
        btn.style.backgroundColor = active ? 'var(--bg-keycap)' : 'transparent';
        btn.style.color = active ? 'var(--ink-1)' : 'var(--ink-3)';
        btn.style.fontWeight = active ? '600' : '400';
      });
    }

    let toastTimer = null;
    function showToast(val, title = 'COPIED SPECIMEN', customNote = '') {
      const m = measureUnicodeTelemetry(val);
      el.toastTitle.textContent = title;
      el.toastValue.textContent = val;
      const noteText = customNote || `${m.cpTotal} 码位(CP) · ${m.u16} UTF-16 · ${m.utf8} Bytes`;
      el.toastNote.textContent = noteText;
      el.toastNote.classList.remove('hidden');
      el.toast.classList.remove('opacity-0', 'translate-y-2');
      el.toast.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.toast.classList.add('opacity-0', 'translate-y-2');
        el.toast.classList.remove('opacity-100', 'translate-y-0');
      }, 2500);
    }

    function copyTextToClipboard(str, title = 'COPIED SPECIMEN') {
      if (!str) return;
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(str, title);
      } catch (e) {
        showToast(str, 'SELECT MANUALLY TO COPY');
      }
      document.body.removeChild(ta);
    }

    function updateInputTelemetryReadout() {
      const m = measureUnicodeTelemetry(state.rawInput);
      el.inputMiniTelemetry.innerHTML = `
        <div style="color: var(--ink-1); font-weight: 600;">${m.cpTotal} CP · ${m.u16} U16</div>
        <div style="color: var(--ink-3);">${m.utf8} UTF-8 B</div>
      `;
    }

    function updateParamToggleStyles() {
      const pairs = [
        [el.togSharp, el.indSharp],
        [el.togDip, el.indDip],
        [el.togCedilla, el.indCedilla],
        [el.togU2005, el.indU2005]
      ];
      pairs.forEach(([input, ind]) => {
        const label = input.closest('.param-toggle');
        const on = input.checked;
        ind.textContent = on ? 'ON' : 'OFF';
        ind.style.borderRadius = 'calc(var(--rad) * 0.5)';
        ind.style.backgroundColor = on ? 'var(--signal-soft)' : 'var(--bg-recess)';
        ind.style.color = on ? 'var(--signal)' : 'var(--ink-3)';
        label.style.borderColor = on ? 'var(--line-strong)' : 'var(--line)';
      });
    }

    function setRandomModeUI(mode) {
      state.randomMode = mode;
      const names = { cold: '克制高冷', float: '灵动浮空', gothic: '暗黑哥特' };
      el.gachaModeBadge.textContent = names[mode];
      document.querySelectorAll('.rmode-btn').forEach(btn => {
        const active = btn.getAttribute('data-rmode') === mode;
        btn.style.borderColor = active ? 'var(--line-strong)' : 'var(--line)';
        const led = btn.querySelector('.rmode-led');
        if (led) led.style.backgroundColor = active ? 'var(--signal)' : 'var(--line)';
      });
    }

    function triggerGachaRoll(spinIcon = true) {
      const numStr = String(state.batchNum++).padStart(2, '0');
      el.gachaBatchNum.textContent = `#${numStr}`;
      if (spinIcon) {
        el.gachaDiceIcon.style.transform = `rotate(${state.batchNum * 90}deg)`;
      }
      const cleanAscii = state.baseAsciiText.trim() || 'haohaoid';
      state.gachaCards = rollEightGachaCards(cleanAscii, state.randomMode, state.opts);
      renderGachaGrid();
    }

    function renderGachaGrid() {
      el.gachaCardsGrid.innerHTML = '';
      state.gachaCards.forEach((cardData, idx) => {
        const noStr = String(idx + 1).padStart(2, '0');
        const m = measureUnicodeTelemetry(cardData.text);
        const fits = m.u16 <= state.platformLimitU16;

        const card = document.createElement('div');
        card.className = 'keycap p-4 flex flex-col justify-between gap-3';

        card.innerHTML = `
          <div class="flex items-center justify-between gap-2 text-[10px] font-mono-tech">
            <span class="truncate" style="color: var(--ink-2);">${noStr} // ${escapeHtml(cardData.tag)}</span>
            <span class="px-1.5 py-0.5 shrink-0" style="border-radius: calc(var(--rad)*0.5); background-color: ${fits ? 'var(--ok-soft)' : 'var(--signal-soft)'}; color: ${fits ? 'var(--ok)' : 'var(--signal)'};">
              ${m.cpTotal}CP · ${m.u16}U16 · ${m.utf8}B
            </span>
          </div>

          <div class="unicode-glyph text-2xl sm:text-[26px] py-1 break-all select-all leading-snug" style="color: var(--ink-1);">
            ${escapeHtml(cardData.text)}
          </div>

          <div class="pt-2.5 flex items-center justify-between text-[11px] font-mono-tech" style="border-top: 1px solid var(--line);">
            <button type="button" data-gacha-edit="${idx}" class="hover:underline underline-offset-4 cursor-pointer" style="color: var(--ink-2);">
              载入音序器 →
            </button>
            <button type="button" data-gacha-copy="${idx}" class="font-semibold uppercase tracking-wider hover:underline underline-offset-4 cursor-pointer" style="color: var(--ink-1);">
              COPY
            </button>
          </div>
        `;

        card.querySelector(`[data-gacha-copy="${idx}"]`).addEventListener('click', () => {
          copyTextToClipboard(cardData.text, `COPIED #${noStr}`);
        });

        card.querySelector(`[data-gacha-edit="${idx}"]`).addEventListener('click', () => {
          loadSlotsIntoSurgery(cardData.slots, `#${noStr} ${cardData.tag}`);
          document.getElementById('sequencer-section').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          showToast(cardData.text, 'LOADED INTO SEQUENCER');
        });

        el.gachaCardsGrid.appendChild(card);
      });
    }

    function loadSlotsIntoSurgery(slots, title) {
      state.surgeryTitle = title;
      state.surgerySlots = slots.map(s => {
        const inferredAscii = isAsciiAlpha(s.baseChar) ? s.baseChar : (decodeCharToAscii(s.glyph) || s.baseChar);
        return { baseChar: inferredAscii, glyph: s.glyph, locked: false, injected: Boolean(s.injected) };
      });
      state.activeSlotIdx = null;
      state.activeDrawerTabIdx = 0;
      renderSurgeryWorkbench();
    }

    function loadPresetIntoSurgery(preset) {
      const raw = state.baseAsciiText.trim() || 'haohaoid';
      const out = preset.transform(raw, state.opts);
      const graphemes = splitGraphemes(out);
      const rawChars = Array.from(raw);
      const slots = [];
      let rIdx = 0;

      for (const g of graphemes) {
        const isInsertedMark = (
          g === SPACE_U2005 || g === SPACE_HAIR || g === BUBBLE_RING ||
          g === BREEZE_WAVE || g === CEDILLA || g === ELLIPSIS || g === '「' || g === '」'
        ) && rawChars[rIdx] !== g && !(g === CEDILLA && rawChars[rIdx] === ',') && !(g === SPACE_U2005 && rawChars[rIdx] === ' ');

        if (isInsertedMark) {
          slots.push({ baseChar: g === SPACE_U2005 ? ' ' : g, glyph: g, locked: false, injected: true });
        } else if (rIdx < rawChars.length) {
          slots.push({ baseChar: rawChars[rIdx], glyph: g, locked: false, injected: false });
          rIdx++;
        } else {
          const fallbackAscii = decodeCharToAscii(g) || ' ';
          slots.push({ baseChar: fallbackAscii, glyph: g, locked: false, injected: !isAsciiAlpha(fallbackAscii) });
        }
      }
      state.surgeryTitle = preset.name;
      state.surgerySlots = slots;
      state.activeSlotIdx = null;
      state.activeDrawerTabIdx = 0;
      renderSurgeryWorkbench();
    }

    function loadStyledStringIntoSurgery(styledStr) {
      if (!styledStr) return;
      const decoded = analyzeAndDecodeUnicodeString(styledStr);
      state.rawInput = styledStr;
      state.baseAsciiText = decoded.decodedPlain || 'haohaoid';
      state.isCustomStyledInput = decoded.hasStyledUnicode;
      updateInputTelemetryReadout();

      if (decoded.hasStyledUnicode) {
        el.reverseDecodedWord.textContent = state.baseAsciiText;
        el.reverseDecodeBanner.classList.remove('hidden');
      } else {
        el.reverseDecodeBanner.classList.add('hidden');
      }

      state.surgeryTitle = decoded.hasStyledUnicode ? `原样拆键 (${state.baseAsciiText})` : state.baseAsciiText;
      state.surgerySlots = decoded.slots;
      state.activeSlotIdx = 0;
      state.activeDrawerTabIdx = 0;

      triggerGachaRoll(false);
      renderSurgeryWorkbench();
      renderPresetsGrid();
    }

    function handleSourceInputChange(rawVal, spinGacha = false) {
      state.rawInput = rawVal;
      updateInputTelemetryReadout();

      if (!rawVal || !rawVal.trim()) {
        state.baseAsciiText = '';
        state.isCustomStyledInput = false;
        el.reverseDecodeBanner.classList.add('hidden');
        state.surgerySlots = [];
        triggerGachaRoll(false);
        renderSurgeryWorkbench();
        renderPresetsGrid();
        return;
      }

      if (hasStyledUnicode(rawVal)) {
        loadStyledStringIntoSurgery(rawVal);
      } else {
        state.isCustomStyledInput = false;
        state.baseAsciiText = rawVal;
        el.reverseDecodeBanner.classList.add('hidden');
        triggerGachaRoll(spinGacha);
        const targetPreset = rawVal.includes(',')
          ? (PRESETS.find(p => p.id === 'nrd_odd_device_sig') || PRESETS[0])
          : (PRESETS.find(p => p.id === 'agl_dragonfly_arch') || PRESETS[0]);
        loadPresetIntoSurgery(targetPreset);
        renderPresetsGrid();
      }
    }

    function applyFormulaSwitchesToSurgerySlots(prevOpts, nextOpts) {
      if (!state.surgerySlots.length) return;
      const dominantDict = detectDominantSurgeryDict(state.surgerySlots);
      let nextSlots = [...state.surgerySlots];

      if (prevOpts.dip && !nextOpts.dip) {
        nextSlots = nextSlots.map(slot => {
          const lead = Array.from(stripCombiningMarksFromGlyph(slot.glyph))[0];
          if (isAsciiAlpha(slot.baseChar) && isSubOrSuperGlyph(lead)) {
            return { ...slot, glyph: restoreSlotToNormalGlyph(slot, dominantDict) };
          }
          return slot;
        });
      } else if (!prevOpts.dip && nextOpts.dip) {
        const alphaIndices = nextSlots.map((s, i) => isAsciiAlpha(s.baseChar) ? i : -1).filter(i => i !== -1);
        if (alphaIndices.length >= 4) {
          const wordChars = alphaIndices.map(i => nextSlots[i].baseChar);
          findRestrainedMicroDip(wordChars, 1).forEach(relIdx => {
            const targetIdx = alphaIndices[relIdx];
            const targetSlot = nextSlots[targetIdx];
            if (targetSlot && !targetSlot.locked && TRUE_SUBSCRIPTS[targetSlot.baseChar.toLowerCase()]) {
              nextSlots[targetIdx] = { ...targetSlot, glyph: TRUE_SUBSCRIPTS[targetSlot.baseChar.toLowerCase()] };
            }
          });
        }
      }

      if (prevOpts.cedilla && !nextOpts.cedilla) {
        nextSlots = nextSlots.filter(slot => !(slot.injected && (STANDALONE_MODIFIER_SET.has(slot.glyph) || slot.glyph === '˙')))
          .map(slot => {
            if (slot.baseChar === ',' && STANDALONE_MODIFIER_SET.has(slot.glyph)) return { ...slot, glyph: ',' };
            if (hasCombiningMark(slot.glyph)) return { ...slot, glyph: stripCombiningMarksFromGlyph(slot.glyph) };
            return slot;
          });
      } else if (!prevOpts.cedilla && nextOpts.cedilla) {
        nextSlots = nextSlots.map(slot => (slot.baseChar === ',' && slot.glyph === ',') ? { ...slot, glyph: CEDILLA } : slot);
      }

      if (prevOpts.u2005 && !nextOpts.u2005) {
        nextSlots = nextSlots.filter(slot => !((slot.glyph === SPACE_U2005 || slot.glyph === SPACE_HAIR) && slot.injected))
          .map(slot => (slot.glyph === SPACE_U2005 || slot.glyph === SPACE_HAIR) ? { ...slot, glyph: ' ' } : slot);
      } else if (!prevOpts.u2005 && nextOpts.u2005) {
        nextSlots = nextSlots.map(slot => (slot.baseChar === ' ' && slot.glyph === ' ') ? { ...slot, glyph: SPACE_U2005 } : slot);
        if (nextSlots.length > 0 && nextSlots[nextSlots.length - 1].glyph !== SPACE_U2005) {
          nextSlots.push({ baseChar: ' ', glyph: SPACE_U2005, locked: false, injected: true });
        }
      }

      if (prevOpts.sharp && !nextOpts.sharp) {
        const nonNordicDict = (dominantDict && dominantDict !== MAPS.nordicFrost) ? dominantDict : MAPS.flowingLoopScript;
        nextSlots = nextSlots.map(slot => {
          const lead = Array.from(stripCombiningMarksFromGlyph(slot.glyph))[0];
          if (isAsciiAlpha(slot.baseChar) && SHARP_GLYPH_SET.has(lead)) {
            return { ...slot, glyph: mapChar(slot.baseChar, nonNordicDict) };
          }
          return slot;
        });
      } else if (!prevOpts.sharp && nextOpts.sharp) {
        const firstIdx = nextSlots.findIndex(s => isAsciiAlpha(s.baseChar));
        if (firstIdx !== -1 && !nextSlots[firstIdx].locked) {
          const U = nextSlots[firstIdx].baseChar.toUpperCase();
          if (SHARP_INITIALS[U]) nextSlots[firstIdx] = { ...nextSlots[firstIdx], glyph: SHARP_INITIALS[U] };
        }
      }

      state.surgerySlots = nextSlots;
      if (state.activeSlotIdx !== null && state.activeSlotIdx >= state.surgerySlots.length) state.activeSlotIdx = null;
      renderSurgeryWorkbench();
    }

    /**
     * Updates the 5-Cell Telemetry Gauge & Platform Limit Progress Bar
     */
    function updateSurgeryTelemetryDashboard(assembled) {
      const m = measureUnicodeTelemetry(assembled);
      const limit = state.platformLimitU16;
      const over = m.u16 - limit;

      el.teleCpTotal.textContent = String(m.cpTotal);
      el.teleCpDetail.textContent = `${m.cpBase}基字 + ${m.cpMarks}叠甲`;

      el.teleU16Total.textContent = String(m.u16);
      el.teleU16Total.style.color = over > 0 ? 'var(--signal)' : 'var(--ink-1)';
      el.teleU16Detail.textContent = m.smpCount > 0 ? `含 ${m.smpCount} 个 2U 花体` : '全 1U 极省位';

      el.teleUtf8Total.textContent = `${m.utf8} B`;
      el.teleGraphemeTotal.textContent = String(m.graphemes);

      el.teleLimitFraction.textContent = `${m.u16} / ${limit} UTF-16`;
      const pct = Math.min(100, Math.round((m.u16 / Math.max(1, limit)) * 100));
      el.teleLimitBar.style.width = `${pct}%`;

      if (over > 0) {
        el.teleLimitBar.style.backgroundColor = 'var(--signal)';
        el.teleLimitStatus.style.color = 'var(--signal)';
        el.teleLimitStatus.textContent = `⚠ 超出限长 ${over} U16 — 点上方「⚡ BMP 省码元压缩」可立减`;
      } else {
        el.teleLimitBar.style.backgroundColor = 'var(--ok)';
        el.teleLimitStatus.style.color = 'var(--ok)';
        el.teleLimitStatus.textContent = `✓ 符合平台改名限长 (余量 ${limit - m.u16} U16)`;
      }
    }

    function renderSurgeryWorkbench() {
      el.surgerySourceBadge.textContent = `// ${state.surgeryTitle}`;
      const assembled = state.surgerySlots.map(s => s.glyph).join('');
      el.surgeryLivePreview.textContent = assembled || '—';
      el.surgerySlotCount.textContent = `${String(state.surgerySlots.length).padStart(2, '0')} KEYS`;
      updateSurgeryTelemetryDashboard(assembled);

      el.surgerySlotsRow.innerHTML = '';

      if (state.surgerySlots.length === 0) {
        el.surgerySlotsRow.innerHTML = `<div class="text-xs self-center font-mono-tech" style="color: var(--ink-3);">NO ACTIVE KEYS — INPUT A WORD ABOVE</div>`;
        el.partsDrawer.classList.add('hidden');
        el.inspectorStrip.innerHTML = '';
        return;
      }

      const dominantDict = detectDominantSurgeryDict(state.surgerySlots);

      state.surgerySlots.forEach((slot, idx) => {
        if (!isAsciiAlpha(slot.baseChar)) {
          const recovered = decodeCharToAscii(slot.glyph);
          if (isAsciiAlpha(recovered)) slot.baseChar = recovered;
        }

        const isSelected = state.activeSlotIdx === idx;
        const isSpace = slot.glyph === SPACE_U2005 || slot.glyph === SPACE_HAIR || slot.glyph === ' ';
        const strippedBase = stripCombiningMarksFromGlyph(slot.glyph);
        const leadChar = Array.from(strippedBase)[0] || Array.from(slot.glyph)[0];
        const isSubOrSuper = isAsciiAlpha(slot.baseChar) && isSubOrSuperGlyph(leadChar);
        const hasOverlay = hasCombiningMark(slot.glyph);
        const slotTelem = measureUnicodeTelemetry(slot.glyph);
        const is2U = slotTelem.smpCount > 0;
        const hexCode = toHexCodepoints(slot.glyph);

        const slotEl = document.createElement('div');
        slotEl.className = 'keycap flex flex-col justify-between min-w-[82px] max-w-[120px] select-none overflow-hidden';
        if (isSelected) {
          slotEl.style.borderColor = 'var(--signal)';
          slotEl.style.boxShadow = '0 0 0 1px var(--signal)';
        } else if (slot.locked) {
          slotEl.style.borderColor = 'var(--line-strong)';
        }

        // Top Sequencer LED Bar
        const topBar = document.createElement('div');
        topBar.className = 'flex items-center justify-between text-[10px] font-mono-tech px-1.5 py-1';
        topBar.style.borderBottom = '1px solid var(--line)';
        topBar.style.backgroundColor = slot.locked ? 'var(--signal-soft)' : 'transparent';

        const lockBtn = document.createElement('button');
        lockBtn.type = 'button';
        lockBtn.className = 'flex items-center gap-1 cursor-pointer';
        lockBtn.style.color = slot.locked ? 'var(--signal)' : 'var(--ink-3)';
        lockBtn.innerHTML = `<span class="led-dot" style="width:5px;height:5px;background-color:${slot.locked ? 'var(--signal)' : 'var(--line)'};"></span><span>${slot.locked ? 'LOCK' : 'FREE'}</span>`;
        lockBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          slot.locked = !slot.locked;
          renderSurgeryWorkbench();
        });
        topBar.appendChild(lockBtn);

        const rightCtrls = document.createElement('div');
        rightCtrls.className = 'flex items-center gap-1';

        if (isAsciiAlpha(slot.baseChar) && (hasOverlay || isSubOrSuper || slot.glyph !== slot.baseChar)) {
          const revertBtn = document.createElement('button');
          revertBtn.type = 'button';
          revertBtn.title = hasOverlay ? '剥离叠甲符' : '还原原字';
          revertBtn.className = 'px-1 cursor-pointer';
          revertBtn.style.color = hasOverlay ? 'var(--signal)' : 'var(--ink-2)';
          revertBtn.textContent = '↺';
          revertBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (hasOverlay) slot.glyph = strippedBase;
            else if (isSubOrSuper) slot.glyph = restoreSlotToNormalGlyph(slot, dominantDict);
            else slot.glyph = slot.baseChar;
            renderSurgeryWorkbench();
          });
          rightCtrls.appendChild(revertBtn);
        }

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'px-0.5 cursor-pointer';
        delBtn.style.color = 'var(--ink-3)';
        delBtn.textContent = '×';
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.surgerySlots.splice(idx, 1);
          if (state.activeSlotIdx === idx) state.activeSlotIdx = null;
          else if (state.activeSlotIdx !== null && state.activeSlotIdx > idx) state.activeSlotIdx--;
          renderSurgeryWorkbench();
        });
        rightCtrls.appendChild(delBtn);
        topBar.appendChild(rightCtrls);

        // Center Keycap Glyph + Per-Slot Codepoint Occupancy Pill
        const bodyBtn = document.createElement('button');
        bodyBtn.type = 'button';
        bodyBtn.className = 'py-2.5 px-2 flex flex-col items-center justify-center cursor-pointer flex-1';

        const unitBadgeStyle = is2U
          ? 'background-color: var(--signal-soft); color: var(--signal);'
          : 'background-color: var(--bg-recess); color: var(--ink-2);';

        if (isSpace) {
          bodyBtn.innerHTML = `
            <span class="text-[10px] font-mono-tech px-1.5 py-0.5 recess-box">U+2005</span>
            <span class="text-[9px] font-mono-tech mt-1.5 px-1.5 py-0.2" style="${unitBadgeStyle} border-radius:3px;">1CP · 1U · 3B</span>
          `;
        } else {
          bodyBtn.innerHTML = `
            <span class="unicode-glyph text-2xl leading-none" style="color: var(--ink-1);">${escapeHtml(slot.glyph)}</span>
            <span class="text-[9px] font-mono-tech mt-1.5 px-1.5" style="${unitBadgeStyle} border-radius:3px;">
              ${slotTelem.cpTotal}CP · ${slotTelem.u16}U
            </span>
            <span class="text-[9px] font-mono-tech mt-0.5 truncate max-w-[82px]" style="color: var(--ink-3);">
              ${hexCode.split('+')[0]}
            </span>
          `;
        }
        bodyBtn.addEventListener('click', () => {
          state.activeSlotIdx = state.activeSlotIdx === idx ? null : idx;
          state.activeDrawerTabIdx = 0;
          renderSurgeryWorkbench();
        });

        // Bottom Keycap Roll Trigger
        const rollBtn = document.createElement('button');
        rollBtn.type = 'button';
        rollBtn.className = 'py-1 text-[10px] font-mono-tech uppercase tracking-wider cursor-pointer';
        rollBtn.style.borderTop = '1px solid var(--line)';
        rollBtn.style.color = 'var(--ink-3)';
        rollBtn.textContent = 'ROLL';
        rollBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          slot.glyph = rollSingleSlotGlyph(slot.baseChar, slot.glyph, state.randomMode);
          renderSurgeryWorkbench();
        });

        slotEl.appendChild(topBar);
        slotEl.appendChild(bodyBtn);
        slotEl.appendChild(rollBtn);
        el.surgerySlotsRow.appendChild(slotEl);
      });

      // Render 4-Tab Replacement Drawer with 1U/2U Telemetry Badges
      if (state.activeSlotIdx !== null && state.surgerySlots[state.activeSlotIdx]) {
        const activeSlot = state.surgerySlots[state.activeSlotIdx];
        const resolvedBase = isAsciiAlpha(activeSlot.baseChar)
          ? activeSlot.baseChar
          : (decodeCharToAscii(activeSlot.glyph) || activeSlot.baseChar);
        const tabs = getCharacterReplacementTabs(resolvedBase);
        if (state.activeDrawerTabIdx >= tabs.length) state.activeDrawerTabIdx = 0;

        const cleanGlyphNoMark = stripCombiningMarksFromGlyph(activeSlot.glyph);
        const lead = Array.from(cleanGlyphNoMark)[0] || Array.from(activeSlot.glyph)[0];
        const activeHasOverlay = hasCombiningMark(activeSlot.glyph);
        const activeIsSubSuper = isAsciiAlpha(resolvedBase) && isSubOrSuperGlyph(lead);
        const curM = measureUnicodeTelemetry(activeSlot.glyph);

        el.drawerTitle.textContent = `KEY #${String(state.activeSlotIdx + 1).padStart(2, '0')} (原字 "${resolvedBase}") // 当前 ${toHexCodepoints(activeSlot.glyph)} · ${curM.cpTotal}CP / ${curM.u16}U16 / ${curM.utf8}B`;

        if (activeHasOverlay) {
          el.stripActiveSlotMarkBtn.textContent = `剥离叠甲符 (-1CP: ${activeSlot.glyph} → ${cleanGlyphNoMark})`;
          el.stripActiveSlotMarkBtn.classList.remove('hidden');
          el.stripActiveSlotMarkBtn.onclick = () => {
            activeSlot.glyph = cleanGlyphNoMark;
            renderSurgeryWorkbench();
          };
        } else if (activeIsSubSuper) {
          const restored = restoreSlotToNormalGlyph(activeSlot, dominantDict);
          el.stripActiveSlotMarkBtn.textContent = `恢复平齐字高 (${activeSlot.glyph} → ${restored})`;
          el.stripActiveSlotMarkBtn.classList.remove('hidden');
          el.stripActiveSlotMarkBtn.onclick = () => {
            activeSlot.glyph = restored;
            renderSurgeryWorkbench();
          };
        } else {
          el.stripActiveSlotMarkBtn.classList.add('hidden');
        }

        el.drawerCatTabs.innerHTML = '';
        tabs.forEach((tab, tIdx) => {
          const tBtn = document.createElement('button');
          tBtn.type = 'button';
          const active = tIdx === state.activeDrawerTabIdx;
          tBtn.className = 'keycap text-xs font-mono-tech px-3 py-1.5 cursor-pointer';
          tBtn.style.boxShadow = 'none';
          tBtn.style.borderColor = active ? 'var(--line-strong)' : 'var(--line)';
          tBtn.style.color = active ? 'var(--ink-1)' : 'var(--ink-3)';
          tBtn.style.fontWeight = active ? '600' : '400';
          tBtn.textContent = tab.name;
          tBtn.addEventListener('click', () => {
            state.activeDrawerTabIdx = tIdx;
            renderSurgeryWorkbench();
          });
          el.drawerCatTabs.appendChild(tBtn);
        });

        el.drawerItemsGrid.innerHTML = '';
        tabs[state.activeDrawerTabIdx].items.forEach(item => {
          const isCur = item.glyph === activeSlot.glyph;
          const isSp = item.glyph === SPACE_U2005 || item.glyph === SPACE_HAIR || item.glyph === ' ';
          const im = measureUnicodeTelemetry(item.glyph);
          const pBtn = document.createElement('button');
          pBtn.type = 'button';
          pBtn.className = 'keycap p-3 text-left flex items-center justify-between gap-2 cursor-pointer';
          if (isCur) pBtn.style.borderColor = 'var(--signal)';

          pBtn.innerHTML = `
            <div class="min-w-0">
              <div class="text-[11px] font-medium truncate" style="color: var(--ink-1);">${escapeHtml(item.label)}</div>
              <div class="text-[10px] font-mono-tech mt-0.5 truncate" style="color: ${im.u16 === 1 ? 'var(--ok)' : 'var(--ink-3)'};">
                ${im.cpTotal}CP · ${im.u16}U · ${im.utf8}B
              </div>
            </div>
            <span class="unicode-glyph text-2xl shrink-0" style="color: ${isCur ? 'var(--signal)' : 'var(--ink-1)'};">
              ${isSp ? '␣' : escapeHtml(item.glyph)}
            </span>
          `;
          pBtn.addEventListener('click', () => {
            state.surgerySlots[state.activeSlotIdx].glyph = item.glyph;
            renderSurgeryWorkbench();
          });
          el.drawerItemsGrid.appendChild(pBtn);
        });

        el.partsDrawer.classList.remove('hidden');
      } else {
        el.partsDrawer.classList.add('hidden');
      }

      // Render Per-Codepoint Stream X-Ray (Every single codepoint individually!)
      if (state.inspectorOpen) {
        el.inspectorStrip.classList.remove('hidden');
        const allCps = Array.from(assembled);
        el.inspectorStrip.innerHTML = allCps.map((ch, cpIdx) => {
          const cp = ch.codePointAt(0);
          const hex = 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');
          const u16 = cp > 0xFFFF ? '2U' : '1U';
          const bytes = utf8Encoder.encode(ch).length;
          const isComb = isCombiningMarkCode(cp);
          const disp = (ch === SPACE_U2005 || ch === SPACE_HAIR || ch === ' ') ? '␣' : (isComb ? '◌' + ch : escapeHtml(ch));
          const blk = getUnicodeBlockName(ch);
          return `
            <span class="inline-flex items-center gap-1.5 px-2 py-1 keycap" style="box-shadow:none;">
              <span class="text-[10px]" style="color:var(--ink-3);">#${cpIdx + 1}</span>
              <span class="unicode-glyph text-xs font-semibold">${disp}</span>
              <span style="color:var(--ink-2);">${hex}</span>
              <span class="px-1 text-[10px]" style="border-radius:3px; background-color:${cp > 0xFFFF ? 'var(--signal-soft)' : 'var(--ok-soft)'}; color:${cp > 0xFFFF ? 'var(--signal)' : 'var(--ok)'};">${u16}/${bytes}B</span>
              <span style="color:var(--ink-3);">${escapeHtml(blk)}</span>
            </span>
          `;
        }).join('');
      } else {
        el.inspectorStrip.classList.add('hidden');
      }
    }

    /**
     * 1-Click BMP Length Compressor: Replaces 2-Unit SMP Math Characters with 1-Unit BMP Agile Equivalents
     */
    function compressSurgerySlotsToBMP() {
      if (!state.surgerySlots.length) return;
      const beforeStr = state.surgerySlots.map(s => s.glyph).join('');
      const beforeM = measureUnicodeTelemetry(beforeStr);
      let replaced = 0;

      state.surgerySlots = state.surgerySlots.map(slot => {
        if (slot.locked) return slot;
        const m = measureUnicodeTelemetry(slot.glyph);
        if (m.smpCount === 0) return slot;

        const baseAscii = isAsciiAlpha(slot.baseChar) ? slot.baseChar : decodeCharToAscii(slot.glyph);
        if (isAsciiAlpha(baseAscii) && BMP_1U_AGILE_MAP[baseAscii]) {
          // Preserve combining mark if any while swapping base letter from 2U SMP to 1U BMP
          const marks = Array.from(slot.glyph).filter(c => isCombiningMarkCode(c.codePointAt(0))).join('');
          replaced++;
          return { ...slot, glyph: BMP_1U_AGILE_MAP[baseAscii] + marks };
        }
        return slot;
      });

      const afterStr = state.surgerySlots.map(s => s.glyph).join('');
      const afterM = measureUnicodeTelemetry(afterStr);
      state.surgeryTitle = '已执行 BMP 1U 省码元压缩';
      renderSurgeryWorkbench();
      renderGachaGrid();

      if (replaced > 0) {
        showToast(
          afterStr,
          `⚡ 已压缩 ${replaced} 个双码元字母`,
          `游戏长度从 ${beforeM.u16} U16 降至 ${afterM.u16} U16 (立省 ${beforeM.u16 - afterM.u16} 码元)`
        );
      } else {
        showToast(afterStr, '当前已是全 1U 最优省位状态', `${afterM.cpTotal} CP · ${afterM.u16} UTF-16 · 无需压缩`);
      }
    }

    function setPresetCategoryTab(cat) {
      state.activeCat = cat;
      document.querySelectorAll('.cat-tab').forEach(tab => {
        const active = tab.getAttribute('data-cat') === cat;
        tab.style.boxShadow = 'none';
        tab.style.borderColor = active ? 'var(--line-strong)' : 'var(--line)';
        tab.style.backgroundColor = active ? 'var(--ink-1)' : 'var(--bg-keycap)';
        tab.style.color = active ? 'var(--bg-panel)' : 'var(--ink-2)';
      });
      renderPresetsGrid();
    }

    function renderPresetsGrid() {
      const text = state.baseAsciiText.trim() || 'haohaoid';
      const q = state.searchQuery.trim().toLowerCase();
      el.presetsGrid.innerHTML = '';

      const list = PRESETS.filter(p => {
        if (state.activeCat !== 'all' && p.cat !== state.activeCat) return false;
        if (q && !`${p.name} ${p.block}`.toLowerCase().includes(q)) return false;
        return true;
      });

      el.presetCountBadge.textContent = String(list.length).padStart(2, '0');

      if (list.length === 0) {
        el.presetsGrid.innerHTML = `
          <div class="col-span-full recess-box p-10 text-center text-xs font-mono-tech" style="color: var(--ink-3);">
            NO MATCHING FOUNDRY SPECIMEN — CLEAR SEARCH FILTER
          </div>
        `;
        return;
      }

      list.forEach((preset, idx) => {
        const out = preset.transform(text, state.opts);
        const m = measureUnicodeTelemetry(out);
        const catNo = String(idx + 1).padStart(2, '0');
        const fits = m.u16 <= state.platformLimitU16;

        const card = document.createElement('div');
        card.className = 'keycap p-4 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer';

        card.innerHTML = `
          <div class="flex items-center justify-between gap-2 text-[10px] font-mono-tech">
            <span class="truncate" style="color: var(--ink-2);">${catNo} · ${escapeHtml(preset.name)}</span>
            <span class="px-1.5 py-0.5 shrink-0" style="border-radius:3px; background-color:${fits ? 'var(--ok-soft)' : 'var(--bg-recess)'}; color:${fits ? 'var(--ok)' : 'var(--ink-2)'};">
              ${m.cpTotal}CP · ${m.u16}U16 · ${m.utf8}B
            </span>
          </div>

          <div class="unicode-glyph text-2xl py-1 break-all select-all leading-snug" style="color: var(--ink-1);">
            ${escapeHtml(out)}
          </div>

          <div class="pt-2.5 flex items-center justify-between text-[11px] font-mono-tech" style="border-top: 1px solid var(--line);">
            <button type="button" data-preset-surgery="${preset.id}" class="hover:underline underline-offset-4 cursor-pointer" style="color: var(--ink-3);">
              拆键微调 →
            </button>
            <span class="font-semibold uppercase" style="color: var(--ink-1);">COPY</span>
          </div>
        `;

        card.addEventListener('click', (e) => {
          if (e.target.closest('[data-preset-surgery]')) {
            e.stopPropagation();
            loadPresetIntoSurgery(preset);
            document.getElementById('sequencer-section').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            showToast(out, `LOADED: ${preset.name}`);
            return;
          }
          copyTextToClipboard(out, `COPIED · ${preset.name}`);
        });

        el.presetsGrid.appendChild(card);
      });
    }

    // =========================================================================
    // 7. EVENT BINDINGS & INITIAL BOOT
    // =========================================================================

    document.querySelectorAll('.theme-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-set-theme')));
    });

    el.sourceInput.addEventListener('input', (e) => handleSourceInputChange(e.target.value, false));
    el.sourceInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerGachaRoll(true);
      }
    });

    el.clearInputBtn.addEventListener('click', () => {
      el.sourceInput.value = '';
      handleSourceInputChange('', false);
    });

    el.reapplyTemplateFromPlainBtn.addEventListener('click', () => {
      const cleanWord = state.baseAsciiText.trim() || 'haohaoid';
      el.sourceInput.value = cleanWord;
      handleSourceInputChange(cleanWord, true);
    });

    document.querySelectorAll('.sample-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const sample = chip.getAttribute('data-sample');
        el.sourceInput.value = sample;
        handleSourceInputChange(sample, true);
      });
    });

    el.directSurgeryImportBtn.addEventListener('click', () => {
      const val = el.directSurgeryImportInput.value;
      if (!val.trim()) return;
      el.sourceInput.value = val;
      loadStyledStringIntoSurgery(val);
      showToast(val, '1:1 SEQUENCER IMPORT');
    });

    el.demoImportStyledBtn.addEventListener('click', () => {
      const sampleStyled = 'Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶\u2005˚\u2005';
      el.directSurgeryImportInput.value = sampleStyled;
      el.sourceInput.value = sampleStyled;
      loadStyledStringIntoSurgery(sampleStyled);
      showToast(sampleStyled, '已载入 Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚  并透视全部码位');
    });

    el.primaryGachaBtn.addEventListener('click', () => triggerGachaRoll(true));
    el.rerollBatchBtn.addEventListener('click', () => triggerGachaRoll(true));

    document.querySelectorAll('.rmode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setRandomModeUI(btn.getAttribute('data-rmode'));
        triggerGachaRoll(true);
      });
    });

    function syncFormulaSwitches() {
      const prevOpts = { ...state.opts };
      const nextOpts = {
        sharp: el.togSharp.checked,
        dip: el.togDip.checked,
        cedilla: el.togCedilla.checked,
        u2005: el.togU2005.checked
      };
      state.opts = nextOpts;
      updateParamToggleStyles();
      applyFormulaSwitchesToSurgerySlots(prevOpts, nextOpts);
      triggerGachaRoll(false);
      renderPresetsGrid();
    }

    el.togSharp.addEventListener('change', syncFormulaSwitches);
    el.togDip.addEventListener('change', syncFormulaSwitches);
    el.togCedilla.addEventListener('change', syncFormulaSwitches);
    el.togU2005.addEventListener('change', syncFormulaSwitches);

    el.disableAllRecipeBtn.addEventListener('click', () => {
      el.togSharp.checked = false;
      el.togDip.checked = false;
      el.togCedilla.checked = false;
      el.togU2005.checked = false;
      syncFormulaSwitches();
    });

    el.resetRecipeBtn.addEventListener('click', () => {
      el.togSharp.checked = true;
      el.togDip.checked = true;
      el.togCedilla.checked = true;
      el.togU2005.checked = true;
      syncFormulaSwitches();
    });

    el.compressBmpBtn.addEventListener('click', compressSurgerySlotsToBMP);

    el.limitPresetSelect.addEventListener('change', (e) => {
      state.platformLimitU16 = Number(e.target.value) || 14;
      renderSurgeryWorkbench();
      renderGachaGrid();
      renderPresetsGrid();
    });

    el.unlockAllBtn.addEventListener('click', () => {
      state.surgerySlots.forEach(s => { s.locked = false; });
      renderSurgeryWorkbench();
    });

    el.rerollUnlockedBtn.addEventListener('click', () => {
      let changed = 0;
      state.surgerySlots.forEach(slot => {
        if (!slot.locked && isAsciiAlpha(slot.baseChar)) {
          changed++;
          slot.glyph = rollSingleSlotGlyph(slot.baseChar, slot.glyph, state.randomMode);
        }
      });
      if (changed === 0) {
        showToast(state.surgerySlots.map(s => s.glyph).join(''), 'ALL KEYS ARE LOCKED');
        return;
      }
      state.surgeryTitle = 'SEQUENCER REROLL';
      renderSurgeryWorkbench();
    });

    el.copySurgeryBtn.addEventListener('click', () => {
      copyTextToClipboard(state.surgerySlots.map(s => s.glyph).join(''), 'COPIED ACTIVE PLATE');
    });

    el.insertBubbleBtn.addEventListener('click', () => {
      const pos = state.activeSlotIdx !== null ? state.activeSlotIdx + 1 : Math.ceil(state.surgerySlots.length / 2);
      state.surgerySlots.splice(pos, 0, { baseChar: '˚', glyph: BUBBLE_RING, locked: false, injected: true });
      renderSurgeryWorkbench();
    });

    el.insertCedillaBtn.addEventListener('click', () => {
      const pos = state.activeSlotIdx !== null ? state.activeSlotIdx + 1 : Math.ceil(state.surgerySlots.length / 2);
      state.surgerySlots.splice(pos, 0, { baseChar: ',', glyph: CEDILLA, locked: false, injected: true });
      renderSurgeryWorkbench();
    });

    el.insertEllipsisBtn.addEventListener('click', () => {
      const pos = state.activeSlotIdx !== null ? state.activeSlotIdx + 1 : state.surgerySlots.length;
      state.surgerySlots.splice(pos, 0, { baseChar: '…', glyph: ELLIPSIS, locked: false, injected: true });
      renderSurgeryWorkbench();
    });

    el.insertU2005Btn.addEventListener('click', () => {
      const pos = state.activeSlotIdx !== null ? state.activeSlotIdx + 1 : state.surgerySlots.length;
      state.surgerySlots.splice(pos, 0, { baseChar: ' ', glyph: SPACE_U2005, locked: false, injected: true });
      renderSurgeryWorkbench();
    });

    el.purgeModifiersBtn.addEventListener('click', () => {
      if (!state.surgerySlots.length) return;
      const dominantDict = detectDominantSurgeryDict(state.surgerySlots);
      state.surgerySlots = state.surgerySlots.filter(slot => {
        const clean = stripCombiningMarksFromGlyph(slot.glyph);
        if (slot.injected) return false;
        if (STANDALONE_MODIFIER_SET.has(clean) || clean === SPACE_U2005 || clean === SPACE_HAIR) return false;
        return true;
      }).map(slot => {
        let nextGlyph = stripCombiningMarksFromGlyph(slot.glyph);
        const lead = Array.from(nextGlyph)[0];
        if (isAsciiAlpha(slot.baseChar) && isSubOrSuperGlyph(lead)) {
          nextGlyph = restoreSlotToNormalGlyph(slot, dominantDict);
        }
        return { ...slot, glyph: nextGlyph };
      });
      state.activeSlotIdx = null;
      renderSurgeryWorkbench();
    });

    el.resetRawWordBtn.addEventListener('click', () => {
      const cleanWord = state.baseAsciiText.trim() || 'haohaoid';
      state.surgerySlots = Array.from(cleanWord).map(ch => ({
        baseChar: ch, glyph: ch, locked: false, injected: false
      }));
      state.activeSlotIdx = null;
      state.surgeryTitle = cleanWord;
      renderSurgeryWorkbench();
    });

    el.deleteSlotBtn.addEventListener('click', () => {
      if (state.activeSlotIdx !== null) {
        state.surgerySlots.splice(state.activeSlotIdx, 1);
        state.activeSlotIdx = null;
        renderSurgeryWorkbench();
      }
    });

    el.closeDrawerBtn.addEventListener('click', () => {
      state.activeSlotIdx = null;
      renderSurgeryWorkbench();
    });

    el.toggleInspectorBtn.addEventListener('click', () => {
      state.inspectorOpen = !state.inspectorOpen;
      el.toggleInspectorBtn.textContent = state.inspectorOpen ? 'FOLD' : 'EXPAND';
      renderSurgeryWorkbench();
    });

    document.querySelectorAll('.cat-tab').forEach(tab => {
      tab.addEventListener('click', () => setPresetCategoryTab(tab.getAttribute('data-cat')));
    });

    el.presetSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderPresetsGrid();
    });

    // Boot in Dieter Rams / Teenage Engineering Industrial Aluminum Edition
    applyTheme('rams');
    setRandomModeUI('float');
    updateParamToggleStyles();
    setPresetCategoryTab('all');
    handleSourceInputChange('haohaoid', false);
  </script>
</body>
</html>
