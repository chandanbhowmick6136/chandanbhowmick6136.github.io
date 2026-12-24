/* ==========================================================================
   Chandan Bhowmick — Portfolio Interactivity & Data
   Zero dependencies · Accessible · Keyboard-friendly (⌘K palette, Esc close)
   ========================================================================== */
(() => {
  'use strict';

  const PROFILE = {
    email: 'chandan.sek@gmail.com',
    linkedin: 'https://www.linkedin.com/in/chandan-bhowmick-6780a799',
    github: 'https://github.com/chandanbhowmick6136',
  };

  /* ------------------------------------------------------------------------
     1. Interactive Hero Architecture Console
     ------------------------------------------------------------------------ */
  const ARCH_VIEWS = {
    platform: {
      title: 'magnit-platform.topo',
      badge: 'AWS · Production',
      caption: '<b>Magnit Global Platform:</b> Incremental modernization from legacy Yii2 + PostgreSQL to Spring Boot 3.5 &amp; Angular on AWS EC2 behind ALB with CloudWatch monitoring.',
      svg: `
        <svg viewBox="0 0 480 228" role="img" aria-label="Platform modernization architecture">
          <defs>
            <linearGradient id="ambG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e8a23a" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#e8a23a" stop-opacity="0.04"/>
            </linearGradient>
            <linearGradient id="teaG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.2"/>
              <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.04"/>
            </linearGradient>
          </defs>
          <!-- Static base rails -->
          <path class="arch-rail" d="M 110 114 H 152"/>
          <path class="arch-rail" d="M 250 114 H 306"/>
          <path class="arch-rail" d="M 250 114 H 270 Q 278 114 278 106 V 56 Q 278 48 286 48 H 306"/>
          <path class="arch-rail" d="M 250 114 H 270 Q 278 114 278 122 V 172 Q 278 180 286 180 H 306"/>
          <!-- Smooth pulses -->
          <path class="arch-flow" pathLength="100" d="M 110 114 H 152" stroke="var(--amber)"/>
          <path class="arch-flow d2" pathLength="100" d="M 250 114 H 270 Q 278 114 278 106 V 56 Q 278 48 286 48 H 306" stroke="var(--teal)"/>
          <path class="arch-flow" pathLength="100" d="M 250 114 H 306" stroke="var(--amber)"/>
          <path class="arch-flow d3" pathLength="100" d="M 250 114 H 270 Q 278 114 278 122 V 172 Q 278 180 286 180 H 306" stroke="var(--blue)"/>

          <!-- Port dots -->
          <g fill="var(--svg-dot-bg)" stroke-width="1.5">
            <circle cx="110" cy="114" r="3" stroke="var(--amber)"/><circle cx="152" cy="114" r="3" stroke="var(--amber)"/>
            <circle cx="250" cy="114" r="3" stroke="var(--amber)"/>
            <circle cx="306" cy="48" r="3" stroke="var(--teal)"/><circle cx="306" cy="114" r="3" stroke="var(--amber)"/><circle cx="306" cy="180" r="3" stroke="var(--blue)"/>
          </g>

          <!-- Nodes -->
          <rect x="18" y="82" width="92" height="64" rx="12" fill="url(#ambG)" stroke="var(--amber)" stroke-opacity="0.55"/>
          <text x="64" y="109" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="700">AWS ALB</text>
          <text x="64" y="126" text-anchor="middle" fill="var(--svg-sub)" font-size="8.8" font-family="JetBrains Mono, monospace">Traffic Router</text>

          <rect x="152" y="74" width="98" height="80" rx="12" fill="var(--svg-node)" stroke="var(--svg-node-border)"/>
          <text x="201" y="101" text-anchor="middle" fill="var(--amber)" font-size="8.5" font-family="JetBrains Mono, monospace">CORE</text>
          <text x="201" y="119" text-anchor="middle" fill="var(--svg-text)" font-size="11.2" font-weight="700">API Layer</text>
          <text x="201" y="135" text-anchor="middle" fill="var(--svg-muted)" font-size="8.6" font-family="JetBrains Mono, monospace">EC2 · S3</text>

          <rect x="306" y="22" width="156" height="52" rx="11" fill="url(#teaG)" stroke="var(--teal)" stroke-opacity="0.55"/>
          <text x="384" y="45" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Spring Boot + Angular</text>
          <text x="384" y="61" text-anchor="middle" fill="var(--teal)" font-size="8.3" font-family="JetBrains Mono, monospace">MODERN STACK · 3.5 / 18</text>

          <rect x="306" y="88" width="156" height="52" rx="11" fill="var(--svg-node)" stroke="var(--amber)" stroke-opacity="0.5"/>
          <text x="384" y="111" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Amazon SQS</text>
          <text x="384" y="127" text-anchor="middle" fill="var(--svg-sub)" font-size="8.3" font-family="JetBrains Mono, monospace">Async Email / SMS</text>

          <rect x="306" y="154" width="156" height="52" rx="11" fill="var(--svg-node)" stroke="var(--blue)" stroke-opacity="0.5"/>
          <text x="384" y="177" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Yii2 + PostgreSQL</text>
          <text x="384" y="193" text-anchor="middle" fill="var(--blue)" font-size="8.3" font-family="JetBrains Mono, monospace">Core Platform</text>

          <!-- Clean bottom-left CloudWatch pill -->
          <rect x="18" y="174" width="134" height="30" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.32"/>
          <circle cx="34" cy="189" r="3.2" fill="var(--teal)"/>
          <text x="45" y="192.5" fill="var(--svg-sub)" font-size="8.8" font-family="JetBrains Mono, monospace">CloudWatch Ops</text>
        </svg>`,
    },
    data: {
      title: 'search-indexing.pipeline',
      badge: 'Real-Time Sync',
      caption: '<b>Justdial Search Pipeline:</b> Multi-threaded PHP workers stream PL/SQL-flattened MySQL catalog records into Apache Solr and the ELK Stack.',
      svg: `
        <svg viewBox="0 0 480 228" role="img" aria-label="Search and ELK indexing pipeline">
          <!-- Static base rails -->
          <path class="arch-rail" d="M 104 108 H 130"/>
          <path class="arch-rail" d="M 222 108 H 248"/>
          <path class="arch-rail" d="M 342 108 H 358 Q 366 108 366 100 V 77 Q 366 69 374 69 H 388"/>
          <path class="arch-rail" d="M 342 108 H 358 Q 366 108 366 116 V 139 Q 366 147 374 147 H 388"/>
          <!-- Smooth pulses -->
          <path class="arch-flow" pathLength="100" d="M 104 108 H 130" stroke="var(--blue)"/>
          <path class="arch-flow d2" pathLength="100" d="M 222 108 H 248" stroke="var(--amber)"/>
          <path class="arch-flow d3" pathLength="100" d="M 342 108 H 358 Q 366 108 366 100 V 77 Q 366 69 374 69 H 388" stroke="var(--teal)"/>
          <path class="arch-flow d2" pathLength="100" d="M 342 108 H 358 Q 366 108 366 116 V 139 Q 366 147 374 147 H 388" stroke="var(--amber)"/>

          <!-- Port dots -->
          <g fill="var(--svg-dot-bg)" stroke-width="1.5">
            <circle cx="104" cy="108" r="3" stroke="var(--blue)"/><circle cx="130" cy="108" r="3" stroke="var(--blue)"/>
            <circle cx="222" cy="108" r="3" stroke="var(--amber)"/><circle cx="248" cy="108" r="3" stroke="var(--amber)"/>
            <circle cx="342" cy="108" r="3" stroke="var(--amber)"/>
            <circle cx="388" cy="69" r="3" stroke="var(--teal)"/><circle cx="388" cy="147" r="3" stroke="var(--amber)"/>
          </g>

          <rect x="16" y="76" width="88" height="64" rx="12" fill="var(--svg-node)" stroke="var(--blue)" stroke-opacity="0.52"/>
          <text x="60" y="99" text-anchor="middle" fill="var(--blue)" font-size="8" font-family="JetBrains Mono, monospace">SOURCE</text>
          <text x="60" y="116" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">MySQL DB</text>
          <text x="60" y="130" text-anchor="middle" fill="var(--svg-muted)" font-size="8" font-family="JetBrains Mono, monospace">Catalog</text>

          <rect x="130" y="76" width="92" height="64" rx="12" fill="var(--svg-node)" stroke="var(--amber)" stroke-opacity="0.52"/>
          <text x="176" y="99" text-anchor="middle" fill="var(--amber)" font-size="8" font-family="JetBrains Mono, monospace">TRANSFORM</text>
          <text x="176" y="116" text-anchor="middle" fill="var(--svg-text)" font-size="10.8" font-weight="700">PL/SQL Job</text>
          <text x="176" y="130" text-anchor="middle" fill="var(--svg-muted)" font-size="8" font-family="JetBrains Mono, monospace">Flatten</text>

          <rect x="248" y="76" width="94" height="64" rx="12" fill="var(--svg-node)" stroke="var(--svg-node-border)"/>
          <text x="295" y="99" text-anchor="middle" fill="var(--svg-sub)" font-size="8" font-family="JetBrains Mono, monospace">INDEXER</text>
          <text x="295" y="116" text-anchor="middle" fill="var(--svg-text)" font-size="10.8" font-weight="700">PHP Workers</text>
          <text x="295" y="130" text-anchor="middle" fill="var(--svg-muted)" font-size="8" font-family="JetBrains Mono, monospace">Multi-thread</text>

          <rect x="388" y="42" width="76" height="54" rx="11" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.58"/>
          <text x="426" y="66" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Solr</text>
          <text x="426" y="81" text-anchor="middle" fill="var(--teal)" font-size="8" font-family="JetBrains Mono, monospace">Search</text>

          <rect x="388" y="120" width="76" height="54" rx="11" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.58"/>
          <text x="426" y="144" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">ELK</text>
          <text x="426" y="159" text-anchor="middle" fill="var(--amber)" font-size="8" font-family="JetBrains Mono, monospace">Analytics</text>

          <text x="240" y="208" text-anchor="middle" fill="var(--svg-muted)" font-size="8.8" font-family="JetBrains Mono, monospace">Continuous sync · E-commerce visibility &amp; low-latency search</text>
        </svg>`,
    },
    ai: {
      title: 'talent-pool-ai-search.sys',
      badge: 'Live in Prod',
      caption: '<b>Magnit Direct Sourcing AI:</b> Plain-English &amp; boolean input → LLM prompt → checked filters → injection-safe Elasticsearch query + match-score tables.',
      svg: `
        <svg viewBox="0 0 480 228" role="img" aria-label="Talent Pool AI Search pipeline">
          <!-- Static base rails -->
          <path class="arch-rail" d="M 114 64 H 146"/>
          <path class="arch-rail" d="M 238 64 H 270"/>
          <path class="arch-rail" d="M 362 64 H 394"/>
          <path class="arch-rail" d="M 430 96 V 138"/>
          <path class="arch-rail" d="M 204 166 H 270"/>
          <!-- Smooth organized pulses -->
          <path class="arch-flow" pathLength="100" d="M 114 64 H 146" stroke="var(--teal)"/>
          <path class="arch-flow d2" pathLength="100" d="M 238 64 H 270" stroke="var(--amber)"/>
          <path class="arch-flow d3" pathLength="100" d="M 362 64 H 394" stroke="var(--blue)"/>
          <path class="arch-flow d2" pathLength="100" d="M 430 96 V 138" stroke="var(--teal)"/>
          <path class="arch-flow" pathLength="100" d="M 204 166 H 270" stroke="var(--amber)"/>

          <!-- Port dots -->
          <g fill="var(--svg-dot-bg)" stroke-width="1.5">
            <circle cx="114" cy="64" r="3" stroke="var(--teal)"/><circle cx="146" cy="64" r="3" stroke="var(--teal)"/>
            <circle cx="238" cy="64" r="3" stroke="var(--amber)"/><circle cx="270" cy="64" r="3" stroke="var(--amber)"/>
            <circle cx="362" cy="64" r="3" stroke="var(--blue)"/><circle cx="394" cy="64" r="3" stroke="var(--blue)"/>
            <circle cx="430" cy="96" r="3" stroke="var(--teal)"/><circle cx="430" cy="138" r="3" stroke="var(--teal)"/>
            <circle cx="204" cy="166" r="3" stroke="var(--amber)"/><circle cx="270" cy="166" r="3" stroke="var(--amber)"/>
          </g>

          <!-- Top Row -->
          <rect x="18" y="32" width="96" height="64" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.55"/>
          <text x="66" y="55" text-anchor="middle" fill="var(--teal)" font-size="8" font-family="JetBrains Mono, monospace">INPUT</text>
          <text x="66" y="72" text-anchor="middle" fill="var(--svg-text)" font-size="10.5" font-weight="700">NL / Boolean</text>
          <text x="66" y="86" text-anchor="middle" fill="var(--svg-sub)" font-size="8" font-family="JetBrains Mono, monospace">Angular 18 UI</text>

          <rect x="146" y="32" width="92" height="64" rx="12" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.62"/>
          <text x="192" y="55" text-anchor="middle" fill="var(--amber)" font-size="8" font-family="JetBrains Mono, monospace">IN-HOUSE</text>
          <text x="192" y="72" text-anchor="middle" fill="var(--svg-text)" font-size="10.5" font-weight="700">LLM Prompt</text>
          <text x="192" y="86" text-anchor="middle" fill="var(--svg-sub)" font-size="8" font-family="JetBrains Mono, monospace">Cached Calls</text>

          <rect x="270" y="32" width="92" height="64" rx="12" fill="var(--svg-node)" stroke="var(--blue)" stroke-opacity="0.55"/>
          <text x="316" y="55" text-anchor="middle" fill="var(--blue)" font-size="8" font-family="JetBrains Mono, monospace">GUARDRAIL</text>
          <text x="316" y="72" text-anchor="middle" fill="var(--svg-text)" font-size="10.5" font-weight="700">Validator</text>
          <text x="316" y="86" text-anchor="middle" fill="var(--svg-sub)" font-size="8" font-family="JetBrains Mono, monospace">Checked Filters</text>

          <rect x="394" y="32" width="72" height="64" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.62"/>
          <text x="430" y="55" text-anchor="middle" fill="var(--teal)" font-size="7.8" font-family="JetBrains Mono, monospace">SAFE</text>
          <text x="430" y="72" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">ES</text>
          <text x="430" y="86" text-anchor="middle" fill="var(--svg-sub)" font-size="7.8" font-family="JetBrains Mono, monospace">Query</text>

          <!-- Bottom Row -->
          <rect x="18" y="138" width="186" height="56" rx="12" fill="var(--svg-node)" stroke="var(--amber)" stroke-opacity="0.48"/>
          <text x="111" y="162" text-anchor="middle" fill="var(--svg-text)" font-size="10.6" font-weight="700">Match Scores &amp; EOR Data</text>
          <text x="111" y="178" text-anchor="middle" fill="var(--svg-sub)" font-size="8.1" font-family="JetBrains Mono, monospace">PostgreSQL · 12+ tables</text>

          <rect x="270" y="138" width="196" height="56" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.52"/>
          <text x="368" y="162" text-anchor="middle" fill="var(--svg-text)" font-size="10.6" font-weight="700">Criteria Panel &amp; Results</text>
          <text x="368" y="178" text-anchor="middle" fill="var(--teal)" font-size="8.1" font-family="JetBrains Mono, monospace">Recruiter-controlled filters</text>

          <text x="240" y="216" text-anchor="middle" fill="var(--svg-muted)" font-size="8.6" font-family="JetBrains Mono, monospace">Tenant-isolated · PII-safe logs · Per-company feature flags</text>
        </svg>`,
    },
  };

  const stage = document.getElementById('archStage');
  const titleEl = document.getElementById('consoleTitle');
  const captionEl = document.getElementById('archCaption');
  const badgeEl = document.getElementById('archBadge');
  const tabs = [...document.querySelectorAll('.arch-tab')];

  function renderArch(key) {
    const view = ARCH_VIEWS[key];
    if (!view || !stage) return;
    stage.innerHTML = view.svg;
    titleEl.textContent = view.title;
    captionEl.innerHTML = view.caption;
    badgeEl.textContent = view.badge;
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.arch === key)));
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderArch(tab.dataset.arch));
  });
  renderArch('ai');

  /* ------------------------------------------------------------------------
     2. Bespoke Schematic SVGs for Case Studies
     ------------------------------------------------------------------------ */
  const SCHEMATICS = {
    nlsearch: () => `
      <svg viewBox="0 0 420 130" aria-hidden="true">
        <path class="arch-rail" d="M108 65 H132M210 65 H234M318 65 H340"/>
        <path class="arch-flow" pathLength="100" d="M108 65 H132" stroke="var(--teal)"/>
        <path class="arch-flow d2" pathLength="100" d="M210 65 H234" stroke="var(--amber)"/>
        <path class="arch-flow d3" pathLength="100" d="M318 65 H340" stroke="var(--blue)"/>
        <g fill="var(--svg-dot-bg)" stroke-width="1.5">
          <circle cx="108" cy="65" r="2.8" stroke="var(--teal)"/><circle cx="132" cy="65" r="2.8" stroke="var(--teal)"/>
          <circle cx="210" cy="65" r="2.8" stroke="var(--amber)"/><circle cx="234" cy="65" r="2.8" stroke="var(--amber)"/>
          <circle cx="318" cy="65" r="2.8" stroke="var(--blue)"/><circle cx="340" cy="65" r="2.8" stroke="var(--blue)"/>
        </g>
        <rect x="18" y="34" width="90" height="62" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.55"/>
        <text x="63" y="60" text-anchor="middle" fill="var(--svg-text)" font-size="10.2" font-weight="700">NL / Boolean</text>
        <text x="63" y="76" text-anchor="middle" fill="var(--teal)" font-size="8.2" font-family="JetBrains Mono, monospace">PLAIN TEXT</text>
        <rect x="132" y="28" width="78" height="74" rx="10" fill="var(--svg-node)" stroke="var(--amber)" stroke-opacity="0.7"/>
        <text x="171" y="59" text-anchor="middle" fill="var(--amber)" font-size="10.5" font-weight="800">LLM</text>
        <text x="171" y="76" text-anchor="middle" fill="var(--svg-sub)" font-size="8" font-family="JetBrains Mono, monospace">+ CHECKS</text>
        <rect x="234" y="34" width="84" height="62" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-opacity="0.55"/>
        <text x="276" y="60" text-anchor="middle" fill="var(--svg-text)" font-size="10" font-weight="700">Safe Query</text>
        <text x="276" y="76" text-anchor="middle" fill="var(--blue)" font-size="7.8" font-family="JetBrains Mono, monospace">ELASTIC</text>
        <rect x="340" y="34" width="64" height="62" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.7"/>
        <text x="372" y="60" text-anchor="middle" fill="var(--svg-text)" font-size="10" font-weight="700">UI</text>
        <text x="372" y="76" text-anchor="middle" fill="var(--teal)" font-size="7.8" font-family="JetBrains Mono, monospace">FILTERS</text>
      </svg>`,
    modernize: (c) => `
      <svg viewBox="0 0 420 130" aria-hidden="true">
        <path class="arch-rail" d="M128 65 H178M242 65 H292"/>
        <path class="arch-flow" pathLength="100" d="M128 65 H178" stroke="var(--amber)"/>
        <path class="arch-flow d2" pathLength="100" d="M242 65 H292" stroke="var(--teal)"/>
        <rect x="20" y="34" width="108" height="62" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.5"/>
        <text x="74" y="61" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Legacy Yii2</text>
        <text x="74" y="78" text-anchor="middle" fill="var(--svg-sub)" font-size="9" font-family="JetBrains Mono, monospace">PostgreSQL</text>
        <rect x="178" y="24" width="64" height="82" rx="10" fill="var(--svg-node)" stroke="var(--amber)" stroke-opacity="0.7"/>
        <text x="210" y="60" text-anchor="middle" fill="var(--amber)" font-size="11.5" font-weight="800">API</text>
        <text x="210" y="76" text-anchor="middle" fill="var(--svg-sub)" font-size="8" font-family="JetBrains Mono, monospace">BRIDGE</text>
        <rect x="292" y="34" width="108" height="62" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.55"/>
        <text x="346" y="61" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Spring Boot</text>
        <text x="346" y="78" text-anchor="middle" fill="var(--teal)" font-size="9" font-family="JetBrains Mono, monospace">Angular · AWS</text>
      </svg>`,
    queue: (c) => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path class="arch-rail" d="M68 60 H96M184 48 H194 Q200 48 200 42 V38 Q200 34 204 34 H212M184 72 H194 Q200 72 200 78 V82 Q200 86 204 86 H212"/>
        <path class="arch-flow" pathLength="100" d="M68 60 H96" stroke="var(--teal)"/>
        <path class="arch-flow d2" pathLength="100" d="M184 48 H194 Q200 48 200 42 V38 Q200 34 204 34 H212" stroke="var(--teal)"/>
        <path class="arch-flow d3" pathLength="100" d="M184 72 H194 Q200 72 200 78 V82 Q200 86 204 86 H212" stroke="var(--amber)"/>
        <rect x="16" y="42" width="52" height="36" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.5"/>
        <text x="42" y="64" text-anchor="middle" fill="var(--svg-text)" font-size="9.5" font-weight="700">APP</text>
        <rect x="96" y="28" width="88" height="64" rx="10" fill="var(--svg-node)" stroke="var(--teal)" stroke-opacity="0.65"/>
        <rect x="108" y="42" width="64" height="8" rx="3" fill="var(--teal)" fill-opacity="0.72"/>
        <rect x="108" y="56" width="52" height="8" rx="3" fill="var(--teal)" fill-opacity="0.45"/>
        <rect x="108" y="70" width="38" height="8" rx="3" fill="var(--teal)" fill-opacity="0.28"/>
        <rect x="212" y="18" width="54" height="32" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.55"/>
        <text x="239" y="38" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="600">EMAIL</text>
        <rect x="212" y="70" width="54" height="32" rx="7" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.55"/>
        <text x="239" y="90" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="600">SMS</text>
      </svg>`,
    search: (c) => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path class="arch-rail" d="M76 33 H94 Q100 33 100 39 V54 Q100 60 106 60 H116M76 60 H116M76 87 H94 Q100 87 100 81 V66 Q100 60 106 60 H116"/>
        <path class="arch-rail" d="M172 60 H182 Q188 60 188 54 V43 Q188 37 194 37 H206M172 60 H182 Q188 60 188 66 V77 Q188 83 194 83 H206"/>
        <path class="arch-flow" pathLength="100" d="M76 60 H116" stroke="var(--blue)"/>
        <path class="arch-flow d2" pathLength="100" d="M172 60 H182 Q188 60 188 54 V43 Q188 37 194 37 H206" stroke="var(--teal)"/>
        <path class="arch-flow d3" pathLength="100" d="M172 60 H182 Q188 60 188 66 V77 Q188 83 194 83 H206" stroke="var(--amber)"/>
        <g fill="var(--blue-soft)" stroke="var(--blue)" stroke-opacity="0.55">
          <rect x="22" y="24" width="54" height="18" rx="5"/>
          <rect x="22" y="51" width="54" height="18" rx="5"/>
          <rect x="22" y="78" width="54" height="18" rx="5"/>
        </g>
        <circle cx="144" cy="60" r="28" fill="var(--svg-node)" stroke="var(--blue)" stroke-opacity="0.7" stroke-width="1.8"/>
        <circle cx="140" cy="56" r="10" fill="none" stroke="var(--blue)" stroke-width="2"/>
        <line x1="147" y1="63" x2="156" y2="72" stroke="var(--blue)" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="206" y="22" width="54" height="30" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.55"/>
        <text x="233" y="41" text-anchor="middle" fill="var(--svg-text)" font-size="9.5" font-weight="700">SOLR</text>
        <rect x="206" y="68" width="54" height="30" rx="7" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.55"/>
        <text x="233" y="87" text-anchor="middle" fill="var(--svg-text)" font-size="9.5" font-weight="700">ELK</text>
      </svg>`,
    auto: (c) => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <rect x="24" y="28" width="232" height="64" rx="12" fill="none" stroke="var(--svg-node-border)" stroke-dasharray="4 4"/>
        <path class="arch-rail" d="M96 60 H112M168 60 H184"/>
        <path class="arch-flow" pathLength="100" d="M96 60 H112" stroke="var(--amber)"/>
        <path class="arch-flow d2" pathLength="100" d="M168 60 H184" stroke="var(--amber)"/>
        <rect x="38" y="42" width="58" height="36" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.5"/>
        <text x="67" y="64" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="700">INTRANET</text>
        <rect x="112" y="42" width="56" height="36" rx="8" fill="var(--svg-node)" stroke="var(--amber)" stroke-opacity="0.72"/>
        <text x="140" y="64" text-anchor="middle" fill="var(--svg-text)" font-size="9.5" font-weight="700">pFirts</text>
        <rect x="184" y="42" width="58" height="36" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.5"/>
        <text x="213" y="64" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="700">MySQL</text>
      </svg>`,
    ml: () => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path class="arch-rail" d="M22 60 H46 M234 44 H258 M234 76 H258"/>
        <path class="arch-flow" pathLength="100" d="M22 60 H46" stroke="var(--teal)"/>
        <path class="arch-flow d2" pathLength="100" d="M234 44 H258" stroke="var(--teal)"/>
        <path class="arch-flow d3" pathLength="100" d="M234 76 H258" stroke="var(--amber)"/>
        <g class="arch-rail">
          <line x1="60" y1="32" x2="140" y2="28"/><line x1="60" y1="32" x2="140" y2="60"/><line x1="60" y1="32" x2="140" y2="92"/>
          <line x1="60" y1="60" x2="140" y2="28"/><line x1="60" y1="60" x2="140" y2="60"/><line x1="60" y1="60" x2="140" y2="92"/>
          <line x1="60" y1="88" x2="140" y2="28"/><line x1="60" y1="88" x2="140" y2="60"/><line x1="60" y1="88" x2="140" y2="92"/>
          <line x1="140" y1="28" x2="220" y2="44"/><line x1="140" y1="28" x2="220" y2="76"/>
          <line x1="140" y1="60" x2="220" y2="44"/><line x1="140" y1="60" x2="220" y2="76"/>
          <line x1="140" y1="92" x2="220" y2="44"/><line x1="140" y1="92" x2="220" y2="76"/>
        </g>
        <path class="arch-flow" pathLength="100" d="M60 32 L140 28 L220 44" stroke="var(--teal)"/>
        <path class="arch-flow d2" pathLength="100" d="M60 60 L140 60 L220 76" stroke="var(--amber)"/>
        <path class="arch-flow d3" pathLength="100" d="M60 88 L140 92 L220 44" stroke="var(--blue)"/>
        <g fill="var(--svg-dot-bg)" stroke-width="2">
          <circle cx="60" cy="32" r="7" stroke="var(--teal)"/><circle cx="60" cy="60" r="7" stroke="var(--teal)"/><circle cx="60" cy="88" r="7" stroke="var(--teal)"/>
          <circle cx="140" cy="28" r="8" stroke="var(--blue)"/><circle cx="140" cy="60" r="8" stroke="var(--blue)"/><circle cx="140" cy="92" r="8" stroke="var(--blue)"/>
        </g>
        <circle cx="220" cy="44" r="8.5" fill="var(--svg-dot-bg)" stroke="var(--teal)" stroke-width="2.2"/>
        <circle cx="220" cy="44" r="3.5" fill="var(--teal)"/>
        <circle cx="220" cy="76" r="8.5" fill="var(--svg-dot-bg)" stroke="var(--amber)" stroke-width="2.2"/>
        <circle cx="220" cy="76" r="3.5" fill="var(--amber)"/>
        <text x="140" y="112" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5" font-family="JetBrains Mono, monospace">DJANGO BOT API · TENSORFLOW ML</text>
      </svg>`,
    map: (c) => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <g fill="var(--blue-soft)" stroke="var(--blue)" stroke-opacity="0.48">
          <rect x="28" y="24" width="224" height="72" rx="10"/>
        </g>
        <g stroke="var(--blue)" stroke-opacity="0.22" stroke-width="1">
          <line x1="84" y1="24" x2="84" y2="96"/><line x1="140" y1="24" x2="140" y2="96"/><line x1="196" y1="24" x2="196" y2="96"/>
          <line x1="28" y1="60" x2="252" y2="60"/>
        </g>
        <path class="arch-flow" pathLength="100" d="M72 44 L116 74 L168 40 L212 72" stroke="var(--teal)" stroke-opacity="0.8"/>
        <circle cx="72" cy="44" r="5" fill="var(--blue)"/><circle cx="116" cy="74" r="5" fill="var(--teal)"/>
        <circle cx="168" cy="40" r="5" fill="var(--blue)"/><circle cx="212" cy="72" r="5" fill="var(--teal)"/>
        <text x="140" y="65" text-anchor="middle" fill="var(--svg-text)" font-size="14" font-weight="800">52 US DISTRICTS</text>
      </svg>`,
    wave: () => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <rect x="14" y="34" width="52" height="44" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.55"/>
        <text x="40" y="54" text-anchor="middle" fill="var(--teal)" font-size="7.2" font-family="JetBrains Mono, monospace">SENSOR</text>
        <text x="40" y="67" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="700">MQTT</text>
        <path class="arch-rail" d="M66 56 H86 L96 34 L110 78 L126 26 L142 74 L156 56 H172 L182 40 L194 70 L204 56 H214"/>
        <path class="arch-flow" pathLength="100" d="M66 56 H86 L96 34 L110 78 L126 26 L142 74 L156 56 H172 L182 40 L194 70 L204 56 H214" stroke="var(--teal)"/>
        <g fill="var(--svg-dot-bg)" stroke-width="1.5">
          <circle cx="66" cy="56" r="2.8" stroke="var(--teal)"/><circle cx="214" cy="56" r="2.8" stroke="var(--amber)"/>
        </g>
        <circle cx="126" cy="26" r="3.5" fill="var(--amber)"/>
        <rect x="214" y="34" width="52" height="44" rx="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.55"/>
        <text x="240" y="54" text-anchor="middle" fill="var(--amber)" font-size="7.2" font-family="JetBrains Mono, monospace">API</text>
        <text x="240" y="67" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="700">Django</text>
        <text x="140" y="106" text-anchor="middle" fill="var(--svg-muted)" font-size="7.6" font-family="JetBrains Mono, monospace">MQTT TELEMETRY · CHILLER POC</text>
      </svg>`,
    suite: (c) => `
      <svg viewBox="0 0 420 130" aria-hidden="true">
        <path class="arch-rail" d="M136 65 H155M265 65 H284"/>
        <path class="arch-flow" pathLength="100" d="M136 65 H155" stroke="var(--amber)"/>
        <path class="arch-flow d2" pathLength="100" d="M265 65 H284" stroke="var(--teal)"/>
        <rect x="26" y="28" width="110" height="74" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.5"/>
        <rect x="40" y="44" width="44" height="6" rx="3" fill="var(--amber)" fill-opacity="0.72"/>
        <rect x="40" y="58" width="80" height="6" rx="3" fill="var(--amber)" fill-opacity="0.34"/>
        <rect x="40" y="72" width="66" height="6" rx="3" fill="var(--amber)" fill-opacity="0.34"/>
        <text x="81" y="92" text-anchor="middle" fill="var(--svg-sub)" font-size="8.5" font-family="JetBrains Mono, monospace">CMS · RBAC</text>

        <rect x="155" y="28" width="110" height="74" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-opacity="0.5"/>
        <rect x="169" y="44" width="52" height="6" rx="3" fill="var(--teal)" fill-opacity="0.72"/>
        <rect x="169" y="58" width="82" height="6" rx="3" fill="var(--teal)" fill-opacity="0.34"/>
        <rect x="169" y="72" width="60" height="6" rx="3" fill="var(--teal)" fill-opacity="0.34"/>
        <text x="210" y="92" text-anchor="middle" fill="var(--svg-sub)" font-size="8.5" font-family="JetBrains Mono, monospace">DMS · SBC</text>

        <rect x="284" y="28" width="110" height="74" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-opacity="0.5"/>
        <rect x="298" y="44" width="48" height="6" rx="3" fill="var(--blue)" fill-opacity="0.72"/>
        <rect x="298" y="58" width="82" height="6" rx="3" fill="var(--blue)" fill-opacity="0.34"/>
        <rect x="298" y="72" width="56" height="6" rx="3" fill="var(--blue)" fill-opacity="0.34"/>
        <text x="339" y="92" text-anchor="middle" fill="var(--svg-sub)" font-size="8.5" font-family="JetBrains Mono, monospace">PAYROLL</text>
      </svg>`,
    ocr: () => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path class="arch-rail" d="M74 60 H98M182 60 H206"/>
        <path class="arch-flow" pathLength="100" d="M74 60 H98" stroke="var(--amber)"/>
        <path class="arch-flow d2" pathLength="100" d="M182 60 H206" stroke="var(--teal)"/>
        <path class="arch-rail" d="M236 94 V104 Q236 108 230 108 H146 Q140 108 140 104 V96"/>
        <path class="arch-flow d3" pathLength="100" d="M236 94 V104 Q236 108 230 108 H146 Q140 108 140 104 V96" stroke="var(--blue)"/>
        <g fill="var(--svg-dot-bg)" stroke-width="1.5">
          <circle cx="74" cy="60" r="2.8" stroke="var(--amber)"/><circle cx="98" cy="60" r="2.8" stroke="var(--amber)"/>
          <circle cx="182" cy="60" r="2.8" stroke="var(--teal)"/><circle cx="206" cy="60" r="2.8" stroke="var(--teal)"/>
          <circle cx="236" cy="94" r="2.6" stroke="var(--blue)"/><circle cx="140" cy="96" r="2.6" stroke="var(--blue)"/>
        </g>
        <rect x="14" y="24" width="60" height="72" rx="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.55"/>
        <rect x="25" y="37" width="38" height="5" rx="2.5" fill="var(--amber)" fill-opacity="0.72"/>
        <rect x="25" y="48" width="30" height="4" rx="2" fill="var(--amber)" fill-opacity="0.4"/>
        <rect x="25" y="58" width="36" height="4" rx="2" fill="var(--amber)" fill-opacity="0.4"/>
        <text x="44" y="83" text-anchor="middle" fill="var(--svg-text)" font-size="7.5" font-weight="700" font-family="JetBrains Mono, monospace">SCAN</text>
        <rect x="98" y="24" width="84" height="72" rx="10" fill="var(--svg-node)" stroke="var(--teal)" stroke-opacity="0.68"/>
        <text x="140" y="47" text-anchor="middle" fill="var(--teal)" font-size="7.5" font-family="JetBrains Mono, monospace">VISION OCR</text>
        <text x="140" y="63" text-anchor="middle" fill="var(--svg-text)" font-size="9.6" font-weight="700">Qwen2.5-VL</text>
        <text x="140" y="79" text-anchor="middle" fill="var(--svg-sub)" font-size="7.3" font-family="JetBrains Mono, monospace">HI · MR · EN</text>
        <rect x="206" y="24" width="60" height="70" rx="9" fill="var(--blue-soft)" stroke="var(--blue)" stroke-opacity="0.58"/>
        <text x="236" y="49" text-anchor="middle" fill="var(--blue)" font-size="7.3" font-family="JetBrains Mono, monospace">INDIA POST</text>
        <text x="236" y="65" text-anchor="middle" fill="var(--svg-text)" font-size="9" font-weight="700">JSON / CSV</text>
        <text x="236" y="80" text-anchor="middle" fill="var(--svg-sub)" font-size="7" font-family="JetBrains Mono, monospace">VALIDATED</text>
      </svg>`,
    pdfstudio: () => `
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path class="arch-rail" d="M74 60 H98M182 60 H206"/>
        <path class="arch-flow" pathLength="100" d="M74 60 H98" stroke="var(--blue)"/>
        <path class="arch-flow d2" pathLength="100" d="M182 60 H206" stroke="var(--teal)"/>
        <path class="arch-rail" d="M140 24 V14 H236 V24"/>
        <path class="arch-flow d3" pathLength="100" d="M140 24 V14 H236 V24" stroke="var(--amber)"/>
        <g fill="var(--svg-dot-bg)" stroke-width="1.5">
          <circle cx="74" cy="60" r="2.8" stroke="var(--blue)"/><circle cx="98" cy="60" r="2.8" stroke="var(--blue)"/>
          <circle cx="182" cy="60" r="2.8" stroke="var(--teal)"/><circle cx="206" cy="60" r="2.8" stroke="var(--teal)"/>
          <circle cx="140" cy="24" r="2.6" stroke="var(--amber)"/><circle cx="236" cy="24" r="2.6" stroke="var(--amber)"/>
        </g>
        <rect x="14" y="24" width="60" height="72" rx="9" fill="var(--blue-soft)" stroke="var(--blue)" stroke-opacity="0.55"/>
        <text x="44" y="48" text-anchor="middle" fill="var(--blue)" font-size="7.2" font-family="JetBrains Mono, monospace">INPUT</text>
        <text x="44" y="64" text-anchor="middle" fill="var(--svg-text)" font-size="9.2" font-weight="700">PDF / CSV</text>
        <text x="44" y="79" text-anchor="middle" fill="var(--svg-sub)" font-size="6.9" font-family="JetBrains Mono, monospace">XLSX · .NUM</text>
        <rect x="98" y="24" width="84" height="72" rx="10" fill="var(--svg-node)" stroke="var(--teal)" stroke-opacity="0.68"/>
        <text x="140" y="46" text-anchor="middle" fill="var(--teal)" font-size="7.3" font-family="JetBrains Mono, monospace">OPENCV + ONNX</text>
        <text x="140" y="62" text-anchor="middle" fill="var(--svg-text)" font-size="9.6" font-weight="700">RapidOCR</text>
        <text x="140" y="78" text-anchor="middle" fill="var(--svg-sub)" font-size="7.1" font-family="JetBrains Mono, monospace">IPC · PYMUPDF</text>
        <rect x="206" y="24" width="60" height="72" rx="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-opacity="0.58"/>
        <text x="236" y="48" text-anchor="middle" fill="var(--amber)" font-size="7.2" font-family="JetBrains Mono, monospace">STUDIO</text>
        <text x="236" y="64" text-anchor="middle" fill="var(--svg-text)" font-size="9.2" font-weight="700">Batch PDF</text>
        <text x="236" y="79" text-anchor="middle" fill="var(--svg-sub)" font-size="6.9" font-family="JetBrains Mono, monospace">PRINT-READY</text>
        <text x="140" y="111" text-anchor="middle" fill="var(--svg-muted)" font-size="7.2" font-family="JetBrains Mono, monospace">OPTIONAL GEMINI VISION REFINEMENT</text>
      </svg>`,
  };

  /* ------------------------------------------------------------------------
     3. Case Studies Data (100% grounded in resume)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'talent-pool-ai-search',
      group: 'ai',
      wide: true,
      color: '#2dd4bf',
      art: 'nlsearch',
      org: 'Magnit Direct Sourcing',
      year: '2025–2026',
      title: 'Talent Pool AI Search & Match Scoring',
      summary: 'End-to-end natural-language Talent Pool search (backend + Angular UI) turning plain English or boolean strings into validated, injection-safe Elasticsearch filters — plus match-score tables and EOR enrichment.',
      tags: ['LLM Integration', 'Elasticsearch', 'Angular 18', 'PHP / Yii2', 'PostgreSQL', 'Prompt Engineering'],
      problem: 'Recruiters needed faster candidate discovery without wrestling complex boolean syntax, while every AI feature had to meet strict Fortune 500 tenant isolation, PII-safe logging, and reliability guardrails.',
      solution: [
        'Owned Talent Pool AI Search end to end (backend + UI): prompt design, structured output validation checks, injection-safe Elasticsearch query builder, and the recruiter search criteria panel.',
        'Built PostgreSQL match-score tables and automated score generation supporting sortable AI candidate ranking.',
        'Enriched Employer-of-Record (EOR) candidate data to improve AI matching quality alongside TextKernel v10 and ConverzAI integrations built by our team.',
      ],
      impact: 'Part of 10+ generative AI features shipped to production in ~18 months (mid-2025 POC to late-2026 production) across an 8-migration, 12+ table PostgreSQL AI data layer with caching and per-company feature flags.',
    },
    {
      id: 'registration-pipeline',
      group: 'ai',
      color: '#e8a23a',
      art: 'ocr',
      org: 'Open Source · AI',
      year: '2026',
      repoUrl: 'https://github.com/chandanbhowmick6136/registration-pipeline',
      title: 'Handwritten Form OCR & India Post Pipeline',
      summary: 'Multimodal OCR pipeline that parses scanned handwritten Hindi, Marathi, and English forms with Ollama (Qwen2.5-VL) or Gemini, verifies addresses via India Post API, and exports JSON/CSV.',
      tags: ['Python', 'FastAPI', 'Qwen2.5-VL', 'Pydantic v2', 'React', 'Docker'],
      problem: 'Scanned handwritten registration forms in Hindi, Marathi, and English need accurate transliteration into English, structured field extraction, and verified postal addresses before downstream processing.',
      solution: [
        'Built a FastAPI + async CLI pipeline extracting structured Pydantic v2 JSON using local Ollama (qwen2.5vl:7b) or Gemini Cloud API with rate limiting (15 RPM) and PDF page guardrails.',
        'Integrated India Post API (api.postalpincode.in) with fuzzy matching (0.70 threshold) to validate postal addresses and flag low-confidence entries for review, backed by a SQLite pincode cache.',
        'Packaged the React/Vite upload dashboard, Nginx reverse proxy, and FastAPI backend cleanly with Docker Compose.',
      ],
      impact: 'Public open-source reference pipeline covering multimodal Vision OCR, address verification, caching, concurrency, and structured JSON/CSV export.',
    },
    {
      id: 'pdf-form-studio',
      group: 'ai',
      color: '#60a5fa',
      art: 'pdfstudio',
      org: 'Open Source · AI / CV',
      year: '2026',
      repoUrl: 'https://github.com/chandanbhowmick6136/pdf-form-studio',
      title: 'PDF Form Studio (OpenCV & RapidOCR)',
      summary: 'Electron + Python desktop studio that auto-detects multi-card PDF/image templates with OpenCV & offline RapidOCR (ONNX), maps multilingual spreadsheets (English + Devanagari), and exports print-ready batch PDFs.',
      tags: ['Electron', 'Python', 'OpenCV', 'RapidOCR (ONNX)', 'PyMuPDF', 'Gemini Vision'],
      problem: 'Filling multi-card print templates from varied CSV, Excel, and Apple Numbers spreadsheets required tedious manual alignment, language matching, and error-prone batch layout checks.',
      solution: [
        'Architected a desktop Electron UI backed by an auto-restarting Python stdio JSON-RPC IPC engine (with HTTP fallback).',
        'Combined OpenCV grid/box/underline detection (1×1, 2×2, 4×2), PyMuPDF vector reading, offline RapidOCR (ONNX Runtime), and optional Gemini 2.0 Flash Vision refinement.',
        'Built fuzzy multilingual header matching (English + Devanagari), value-type sniffing, Apple .numbers support, drag-and-drop JSON profile designer, and live batch PDF preview/export.',
      ],
      impact: 'Public open-source studio delivering an offline-first 4-step workflow from scanned template detection to print-ready batch card generation.',
    },
    {
      id: 'magnit-modernization',
      group: 'platform',
      color: '#e8a23a',
      art: 'modernize',
      org: 'Magnit Global',
      year: '2022–Present',
      title: 'Direct Sourcing Platform Modernization',
      summary: 'Leading the incremental migration of a Fortune 500 workforce management platform from legacy PHP (Yii2) to Spring Boot 3.5 and Angular on AWS.',
      tags: ['Spring Boot 3.5', 'Angular', 'Yii2', 'PostgreSQL', 'AWS'],
      problem: 'A mission-critical direct sourcing platform serving Fortune 500 enterprises ran on a legacy Yii2 + PostgreSQL monolith that slowed feature velocity and increased maintenance cost.',
      solution: [
        'Maintained stability and resolved high-priority client issues in the production Yii2 + PostgreSQL codebase while migrating incrementally.',
        'Architected and led transition of core workflows to Spring Boot 3.5 and Angular with ongoing integration components.',
        'Managed AWS EC2 deployments behind Application Load Balancer (ALB), S3 static assets, and CloudWatch monitoring.',
      ],
      impact: 'Incrementally modernized core platform flows to Spring Boot + Angular without disrupting Fortune 500 clients.',
    },
    {
      id: 'sqs-messaging',
      group: 'platform',
      color: '#2dd4bf',
      art: 'queue',
      org: 'Magnit Global',
      year: '2023–2025',
      title: 'Async Bulk Email & SMS Engine',
      summary: 'Decoupled high-volume candidate and client notifications using Amazon SQS for reliable asynchronous delivery and burst resilience.',
      tags: ['Amazon SQS', 'AWS', 'Backend', 'Reliability'],
      problem: 'Synchronous bulk email and SMS dispatches risked request timeouts, thread starvation, and partial failures during large sourcing campaigns.',
      solution: [
        'Introduced Amazon SQS queues to decouple notification triggers from downstream delivery providers.',
        'Designed reliable worker consumption for retries, failure isolation, and predictable throughput.',
      ],
      impact: 'Improved platform scalability, responsiveness, and delivery reliability for bulk communication workflows.',
    },
    {
      id: 'justdial-search',
      group: 'data',
      color: '#60a5fa',
      art: 'search',
      org: 'Justdial',
      year: '2021–2022',
      title: 'High-Throughput Search & ELK Sync',
      summary: 'Multi-threaded PHP indexing engine and PL/SQL flattening pipeline pushing normalized MySQL product data to Apache Solr and ELK.',
      tags: ['PHP', 'MySQL', 'PL/SQL', 'Apache Solr', 'ELK Stack'],
      problem: 'Complex normalized product tables slowed e-commerce search indexing and limited operational visibility across customizable storefronts.',
      solution: [
        'Engineered a multi-threaded PHP reader/indexer to stream MySQL records directly into Apache Solr.',
        'Built a continuous PL/SQL-based MySQL routine to flatten and normalize product data for fast indexing.',
        'Upgraded the backend sync routine to feed the ELK stack for analytics and log visibility.',
      ],
      impact: 'Significantly improved search efficiency, indexing freshness, and real-time data observability.',
    },
    {
      id: 'pfirts-tata',
      group: 'platform',
      color: '#e8a23a',
      art: 'auto',
      org: 'Tata Technologies',
      year: '2019–2021',
      title: 'pFirts Vehicle Rollout & Inventory Intranet',
      summary: 'Maintained and enhanced Tata Motors’ internal inventory and vehicle rollout application inside the corporate intranet, plus TMH operational workflows.',
      tags: ['Perl', 'Core PHP', 'MySQL', 'Enterprise'],
      problem: 'High-stakes internal manufacturing and rollout operations depended on long-lived intranet applications with zero tolerance for workflow regressions.',
      solution: [
        'Maintained and enhanced pFirts (PERL + MySQL) for internal inventory and vehicle rollout tracking.',
        'Contributed backend development to the TMH operational workflow application using Core PHP and MySQL.',
      ],
      impact: 'Kept critical Tata Motors intranet operations reliable while delivering ongoing enhancements.',
    },
    {
      id: 'ai-bot-ml',
      group: 'ai',
      color: '#2dd4bf',
      art: 'ml',
      org: 'Tata Technologies',
      year: '2019–2021',
      title: 'Issue-Resolution Bot API & ML Pipeline',
      summary: 'Django-based issue-resolution assistant backed by historical product issue data, paired with a TensorFlow ML pipeline using NumPy and Pandas.',
      tags: ['Python', 'Django', 'TensorFlow', 'NumPy', 'Pandas'],
      problem: 'Support and engineering teams repeatedly spent time looking up past product issues and diagnosing recurring patterns manually.',
      solution: [
        'Developed a Django REST bot API leveraging historical product issue data to assist resolution.',
        'Built a machine learning model in TensorFlow with structured preprocessing and feature manipulation in NumPy and Pandas.',
      ],
      impact: 'Laid practical production foundations in Python APIs, ML data pipelines, and intelligent automation.',
    },
    {
      id: 'municipal-inspection',
      group: 'leadership',
      color: '#60a5fa',
      art: 'map',
      org: 'Awishcar.com',
      year: '2016–2019',
      title: 'Municipal Inspection Suite & QA Tool',
      summary: 'Led the development team supporting a U.S. municipal inspection platform across 52 districts, plus a custom Java Swing + Selenium regression tool.',
      tags: ['PHP', 'Java Swing', 'Selenium', 'Shell / Expect', 'Team Lead'],
      problem: 'Multi-district municipal deployments required predictable releases, backward compatibility with legacy PHP, and faster regression validation.',
      solution: [
        'Led the development team shipping new modules aligned with the legacy PHP architecture.',
        'Built a standalone Java Swing + Selenium desktop utility for automated regression testing.',
        'Scripted CI/CD deployment automation pipelines using Shell and Expect.',
      ],
      impact: 'Supported live inspection operations across 52 U.S. districts with tighter release quality.',
    },
    {
      id: 'tata-steel-iiot',
      group: 'ai',
      color: '#2dd4bf',
      art: 'wave',
      org: 'Awishcar.com',
      year: '2017–2019',
      title: 'Tata Steel Chiller IIoT Telemetry POC',
      summary: 'Industrial IoT proof of concept connecting chiller telemetry over MQTT into a Django backend for real-time operational monitoring.',
      tags: ['MQTT', 'IIoT', 'Django', 'Python'],
      problem: 'Industrial chiller units needed lightweight, real-time telemetry ingestion to validate remote monitoring and predictive maintenance ideas.',
      solution: [
        'Built MQTT-based ingestion pipelines tailored for constrained industrial telemetry messages.',
        'Created a Django backend API to capture, structure, and expose device readings.',
      ],
      impact: 'Demonstrated practical end-to-end IIoT connectivity from sensor broker to web API for Tata Steel chillers.',
    },
    {
      id: 'custom-enterprise-suite',
      group: 'leadership',
      color: '#e8a23a',
      art: 'suite',
      org: 'Independent · Freelance',
      year: '2014–2016',
      title: 'Custom CMS, Document Systems & Payroll Suite',
      summary: 'End-to-end delivery of RBAC CMS, Document Management, Suggestion Box Committee (SBC) web apps, and a Java SwingX + JasperReports payroll application.',
      tags: ['PHP', 'MySQL', 'Java SwingX', 'JasperReports', 'RBAC'],
      problem: 'Local enterprise clients and Tata brand vendor teams needed tailored internal tools for documents, employee suggestions, and payroll reporting.',
      solution: [
        'Delivered custom CMS, DMS, and SBC web tools with role-based access control using PHP, MySQL, HTML/CSS/JS.',
        'Built a standalone Payroll Management System with Java, SwingX UI, and JasperReports export generation.',
      ],
      impact: 'Shipped full-lifecycle backend and UI software directly to business stakeholders.',
    },
  ];

  const GROUPS = [
    ['all', 'All'],
    ['platform', 'Platforms & Cloud'],
    ['data', 'Search & Data'],
    ['ai', 'AI & IIoT'],
    ['leadership', 'Leadership & Tools'],
  ];

  const grid = document.getElementById('workGrid');
  const filterBar = document.getElementById('filters');

  if (filterBar) {
    filterBar.innerHTML = GROUPS.map(([k, label]) => {
      const count = k === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.group === k).length;
      return `<button type="button" class="filter-btn" data-filter="${k}" aria-pressed="${k === 'all'}">${label}<small>${count}</small></button>`;
    }).join('');
  }

  function renderProjects() {
    if (!grid) return;
    grid.innerHTML = PROJECTS.map((p) => `
      <button type="button" class="card work-card ${p.wide ? 'wide' : ''}" data-id="${p.id}" data-group="${p.group}" style="--c:${p.color}">
        <div class="work-art">${SCHEMATICS[p.art](p.color)}</div>
        <div class="work-body">
          <div class="work-meta">
            <span class="work-org">${p.org}</span>
            <span class="work-year">${p.year}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="xp-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <div class="work-foot">
            <span>${p.repoUrl ? 'Open source · View notes' : 'View architecture notes'}</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </button>
    `).join('');
  }
  renderProjects();

  function applyFilter(key) {
    filterBar.querySelectorAll('.filter-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.filter === key));
    });
    grid.querySelectorAll('.work-card').forEach((card) => {
      const show = key === 'all' || card.dataset.group === key;
      card.hidden = !show;
      const proj = PROJECTS.find((p) => p.id === card.dataset.id);
      card.classList.toggle('wide', key === 'all' && Boolean(proj?.wide));
    });
  }

  filterBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (btn) applyFilter(btn.dataset.filter);
  });

  /* ------------------------------------------------------------------------
     4. Case Study Detail Drawer
     ------------------------------------------------------------------------ */
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerBody = document.getElementById('drawerBody');
  const drawerClose = document.getElementById('drawerClose');

  function openDrawer(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !drawerBackdrop) return;
    drawerBody.innerHTML = `
      <div class="work-meta" style="margin-bottom:-6px">
        <span class="work-org" style="color:${p.color}">${p.org}</span>
        <span class="work-year">${p.year}</span>
      </div>
      <h3>${p.title}</h3>
      <div class="drawer-art" style="border-color:${p.color}44">${SCHEMATICS[p.art](p.color)}</div>
      <div class="drawer-section">
        <h4>Context &amp; Challenge</h4>
        <p>${p.problem}</p>
      </div>
      <div class="drawer-section">
        <h4>Engineering Approach</h4>
        <ul>${p.solution.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="drawer-section">
        <h4>Outcome</h4>
        <p>${p.impact}</p>
      </div>
      <div class="drawer-section">
        <h4>Stack &amp; Technologies</h4>
        <div class="xp-tags" style="margin-top:8px">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
      ${p.repoUrl ? `<div style="padding-top:6px"><a class="btn btn-primary btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener">View source repository ↗</a></div>` : ''}
    `;
    drawerBackdrop.classList.add('open');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawerClose?.focus();
  }

  function closeDrawer() {
    drawerBackdrop?.classList.remove('open');
    drawerBackdrop?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  grid?.addEventListener('click', (e) => {
    const card = e.target.closest('.work-card');
    if (card) openDrawer(card.dataset.id);
  });
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) closeDrawer();
  });

  /* ------------------------------------------------------------------------
     5. Toast & Copy Email
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }
  document.querySelectorAll('[data-copy-email]').forEach((el) => {
    el.addEventListener('click', copyEmail);
  });

  /* ------------------------------------------------------------------------
     6. Theme Toggle (Dark Obsidian / Warm Paper Light)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('cb-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }
  function updateThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.innerHTML = isLight
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }
  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('cb-theme', next);
    updateThemeIcon();
  }
  themeBtn?.addEventListener('click', toggleTheme);
  updateThemeIcon();

  /* ------------------------------------------------------------------------
     7. Command Palette (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const COMMANDS = [
    { label: 'Jump to Overview', hint: '#top', run: () => (location.hash = '#top') },
    { label: 'Jump to IIT Roorkee AI Credential', hint: '#credential', run: () => (location.hash = '#credential') },
    { label: 'Jump to AI in Magnit Direct Sourcing', hint: '#ai-work', run: () => (location.hash = '#ai-work') },
    { label: 'Jump to Experience', hint: '#experience', run: () => (location.hash = '#experience') },
    { label: 'Jump to Selected Systems', hint: '#work', run: () => (location.hash = '#work') },
    { label: 'Jump to Technical Matrix', hint: '#skills', run: () => (location.hash = '#skills') },
    { label: 'Jump to Education & Achievements', hint: '#education', run: () => (location.hash = '#education') },
    { label: 'Jump to Contact', hint: '#contact', run: () => (location.hash = '#contact') },
    { label: 'Copy Email Address', hint: PROFILE.email, run: copyEmail },
    { label: 'Open LinkedIn Profile', hint: 'external', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
    { label: 'Open GitHub Profile', hint: 'external', run: () => window.open(PROFILE.github, '_blank', 'noopener') },
    { label: 'Toggle Light / Dark Theme', hint: 'UI', run: toggleTheme },
  ];

  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const cmdBtn = document.getElementById('cmdOpen');

  function renderCmds(query = '') {
    const q = query.trim().toLowerCase();
    const matches = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdList.innerHTML = matches.length
      ? matches.map((c, i) => `<button type="button" class="cmd-item ${i === 0 ? 'selected' : ''}" data-idx="${COMMANDS.indexOf(c)}"><span>${c.label}</span><small>${c.hint}</small></button>`).join('')
      : '<div style="padding:14px 12px;color:var(--text-muted);font-size:.86rem">No matching actions</div>';
  }
  function openCmd() {
    cmdBackdrop?.classList.add('open');
    cmdBackdrop?.setAttribute('aria-hidden', 'false');
    cmdInput.value = '';
    renderCmds();
    setTimeout(() => cmdInput?.focus(), 20);
  }
  function closeCmd() {
    cmdBackdrop?.classList.remove('open');
    cmdBackdrop?.setAttribute('aria-hidden', 'true');
  }
  cmdBtn?.addEventListener('click', openCmd);
  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });
  cmdInput?.addEventListener('input', () => renderCmds(cmdInput.value));
  cmdList?.addEventListener('click', (e) => {
    const item = e.target.closest('.cmd-item');
    if (!item) return;
    closeCmd();
    COMMANDS[Number(item.dataset.idx)]?.run();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdBackdrop?.classList.contains('open') ? closeCmd() : openCmd();
    } else if (e.key === 'Escape') {
      closeCmd();
      closeDrawer();
      mobileMenu?.classList.remove('open');
    }
  });

  /* ------------------------------------------------------------------------
     8. Mobile menu, Spotlight hover, Scroll-spy & Reveal observer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileToggle?.addEventListener('click', () => mobileMenu?.classList.toggle('open'));
  mobileMenu?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // Mouse-following card spotlight
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, { passive: true });

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Scroll-spy nav highlight
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((s) => spy.observe(s));
})();
