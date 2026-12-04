window.addEventListener("DOMContentLoaded", function () {
  // ===========================================================================
  // 1. RESUME & PORTFOLIO CONTENT (ANDREW PARK)
  // ===========================================================================
  const PORTFOLIO_DATA = {
  "amazon": {
    "label": "AMAZON",
    "subtitle": "AI & PRODUCT INNOVATION HQ",
    "badge": "PRODUCT MARKETING MANAGER // MAR 2022 – PRESENT // NEW YORK, NY",
    "accent": "#ff9900",
    "description": "Leading global go-to-market strategy for AI-powered advertising technologies, translating emerging capabilities into customer value and commercial adoption.",
    "projects": [
      {
        "title": "01 / Democratizing Creative with Generative AI",
        "period": "",
        "summary": "Commercializing AI-powered creative solutions that help advertisers produce high-quality image and video assets, lowering barriers to creative production.",
        "tags": [
          "Generative AI",
          "Creative Innovation",
          "Product Launches"
        ]
      },
      {
        "title": "02 / The Future of Video & Streaming TV",
        "period": "",
        "summary": "Shaping positioning and commercialization strategies for AI-powered video, interactive advertising and connected TV experiences.",
        "tags": [
          "Streaming TV",
          "Video",
          "Multimodal AI"
        ]
      },
      {
        "title": "03 / Global GTM & Executive Storytelling",
        "period": "",
        "summary": "Developing global product narratives, launch strategies and sales enablement across Amazon and AWS, including flagship industry events such as Cannes Lions, Upfront and unBoxed.",
        "tags": [
          "Global GTM",
          "Product Strategy",
          "Executive Narratives"
        ]
      }
    ]
  },
  "devlab": {
    "label": "DEV LAB",
    "subtitle": "SOFTWARE ENGINEERING & CLOUD CAMPUS",
    "badge": "APPLICATION DEVELOPER // TORONTO & VANCOUVER",
    "accent": "#5ce1e6",
    "description": "Building the technical foundation behind my approach to product marketing through hands-on software development, enterprise applications and cloud integrations.",
    "projects": [
      {
        "title": "01 / Building Enterprise Applications",
        "period": "BURSTING SILVER · 2017–2021",
        "summary": "Developed cross-platform mobile and web applications at Bursting Silver, translating business requirements into functional software solutions.",
        "tags": [
          "C#",
          ".NET",
          "Xamarin",
          "Angular"
        ]
      },
      {
        "title": "02 / From Code to Customer",
        "period": "BSI LABS · 2019–2021",
        "summary": "At BSI Labs, Bursting Silver’s R&D arm, supported the full software development lifecycle, from API integrations and cloud infrastructure to quality assurance, deployment and client enablement.",
        "tags": [
          "Azure",
          "REST APIs",
          "QA",
          "Implementation"
        ]
      },
      {
        "title": "03 / Reinventing My Career",
        "period": "LIGHTHOUSE LABS · 2017",
        "summary": "Transitioned from journalism and marketing into software engineering through immersive full-stack development training at Lighthouse Labs in Vancouver.",
        "tags": [
          "JavaScript",
          "Full-Stack",
          "Lighthouse Labs"
        ]
      }
    ]
  },
  "newsstand": {
    "label": "THE NEWSSTAND",
    "subtitle": "STORYTELLING, MEDIA & AUDIENCE GROWTH",
    "badge": "JOURNALISM & MARKETING // NYC & D.C.",
    "accent": "#ff7eb6",
    "description": "Where my career began: making complex information accessible, understanding audiences and turning compelling stories into measurable business growth.",
    "projects": [
      {
        "title": "01 / Digital Storytelling",
        "period": "CAMPAIGN US · 2016–2017",
        "summary": "Managed digital editorial content, email campaigns, social strategy and data visualization for an advertising industry publication.",
        "tags": [
          "Editorial",
          "Digital Media",
          "Data Visualization"
        ]
      },
      {
        "title": "02 / Building a Growth Engine",
        "period": "PUBKGROUP · 2016",
        "summary": "Built marketing and sales operations for a digital media startup, generating an 800%+ increase in new leads representing approximately $27M in pipeline opportunity.",
        "tags": [
          "Demand Generation",
          "Growth Strategy",
          "B2B Marketing"
        ]
      },
      {
        "title": "03 / Mastering the Craft of Storytelling",
        "period": "LAW360 · 2010–2016",
        "summary": "Edited 15–20 legal and financial news stories daily before transitioning into data-driven marketing and audience acquisition.",
        "tags": [
          "Journalism",
          "Audience Growth",
          "Analytics"
        ]
      }
    ]
  }
};

  // ===========================================================================
  // 2. CANVAS & GAME STATE
  // ===========================================================================
  const canvas = document.getElementById("cityCanvas");
  const ctx = canvas.getContext("2d");
  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  let hoveredKey = null;
  let activePromptKey = null;
  let hasMovedPlayer = false;
  let tick = 0;

  const particles = Array.from({ length: 50 }, function () {
    return {
      x: Math.random() * 960,
      y: Math.random() * 540,
      speedY: 0.5 + Math.random() * 1.2,
      speedX: -0.25 - Math.random() * 0.35,
      size: Math.random() > 0.7 ? 3 : 2,
      alpha: 0.2 + Math.random() * 0.45
    };
  });

  const clouds = [
    { x: 100, y: 60, w: 115, speed: 0.16 },
    { x: 460, y: 42, w: 145, speed: 0.11 },
    { x: 770, y: 82, w: 100, speed: 0.2 }
  ];

  const player = {
    x: 480,
    y: 385,
    targetX: null,
    targetY: null,
    autoOpen: null,
    speed: 3.3,
    frame: 0
  };

  const keys = {};
  window.addEventListener("keydown", function (e) {
    if (document.getElementById("profile")?.open) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target instanceof Element && e.target.closest("button, a, input, textarea, select, summary, [contenteditable]") && e.key !== "Escape") return;
    const key = e.key.toLowerCase();
    const movement = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key);
    if (movement && !isAnyModalOpen() && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();
    keys[key] = true;
    if ((e.key === " " || e.key === "Enter") && activePromptKey) {
      if (!isAnyModalOpen()) {
        e.preventDefault(); // Prevent focused buttons from also activating on entry.
        if (e.repeat) return;
        if (activePromptKey === "subway") openSubwayModal();
        else openModal(activePromptKey);
      }
    }
    if (e.key === "Escape") {
      closeModal();
      closeSubwayModal();
    }
  });

  window.addEventListener("keyup", function (e) {
    keys[e.key.toLowerCase()] = false;
  });

  window.addEventListener("blur", function () {
    Object.keys(keys).forEach(key => { keys[key] = false; });
  });

  document.getElementById("profile")?.addEventListener("close", function () {
    Object.keys(keys).forEach(key => { keys[key] = false; });
  });

  // Left-to-Right Order: Subway -> Amazon -> Dev Lab (Center) -> The Newsstand
  const WALK_ZONES = [
    { key: "subway", label: "SUBWAY", x: 18, y: 200, w: 72, h: 75, doorX: 54, doorY: 295 },
    { key: "amazon", label: "AMAZON", x: 112, y: 95, w: 225, h: 185, doorX: 224, doorY: 295 },
    { key: "devlab", label: "DEV LAB", x: 356, y: 100, w: 252, h: 180, doorX: 482, doorY: 295 },
    { key: "newsstand", label: "THE NEWSSTAND", x: 632, y: 135, w: 215, h: 145, doorX: 739, doorY: 295 }
  ];

  function isAnyModalOpen() {
    return (
      Boolean(document.getElementById("profile")?.open) ||
      document.getElementById("modalBackdrop").classList.contains("open") ||
      document.getElementById("subwayBackdrop").classList.contains("open")
    );
  }

  // ===========================================================================
  // 3. INTERACTION HANDLERS
  // ===========================================================================
  const hint = document.getElementById("controlHint");
  hint.innerHTML = isTouchDevice
    ? "<span><strong>[TAP STREET]</strong> to walk around • <strong>[TAP BUILDING]</strong> to walk &amp; enter</span><span><strong>WALK</strong> MODE</span>"
    : "<span><strong>[WASD / ARROWS]</strong> or <strong>[CLICK STREET]</strong> to walk around • <strong>[SPACE / CLICK]</strong> to enter</span><span><strong>WALK</strong> MODE</span>";

  document.getElementById("btn-subway").addEventListener("click", openSubwayModal);

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  }

  function findZoneAtPoint(pos) {
    for (let i = 0; i < WALK_ZONES.length; i++) {
      const z = WALK_ZONES[i];
      if (pos.x >= z.x && pos.x <= z.x + z.w && pos.y >= z.y && pos.y <= z.y + z.h) {
        return z;
      }
    }
    return null;
  }

  canvas.addEventListener("mousemove", function (e) {
    if (isAnyModalOpen()) return;
    const pos = getCanvasCoords(e);
    const zone = findZoneAtPoint(pos);
    hoveredKey = zone ? zone.key : null;
    canvas.style.cursor = hoveredKey ? "pointer" : "cell";
  });

  canvas.addEventListener("click", function (e) {
    if (isAnyModalOpen()) return;
    const pos = getCanvasCoords(e);
    const clickedZone = findZoneAtPoint(pos);

    if (clickedZone) {
      player.targetX = clickedZone.doorX;
      player.targetY = clickedZone.doorY;
      player.autoOpen = clickedZone.key;
      hasMovedPlayer = true;
    } else {
      player.targetX = Math.max(40, Math.min(920, pos.x));
      player.targetY = Math.max(290, Math.min(480, pos.y));
      player.autoOpen = null;
      hasMovedPlayer = true;
    }
  });

  // ===========================================================================
  // 4. MODAL LOGIC (LANDMARKS & SUBWAY FAST-TRAVEL)
  // ===========================================================================
  function openModal(key) {
    const data = PORTFOLIO_DATA[key];
    if (!data) return;

    document.getElementById("modalCategory").textContent = data.badge;
    document.getElementById("modalCategory").style.background = data.accent;
    document.getElementById("modalTitle").textContent = data.label + " — " + data.subtitle;
    document.getElementById("modalDesc").textContent = data.description;

    const list = document.getElementById("modalProjects");
    list.innerHTML = data.projects
      .map(function (p) {
        const tagsHtml = p.tags
          .map(function (t) {
            return '<span class="tag">#' + t + "</span>";
          })
          .join("");
        return (
          '<div class="project-card">' +
          '<div class="project-card-top">' +
          '<span class="project-name">' +
          p.title +
          "</span>" +
          (p.period ? '<span class="project-period">' + p.period + "</span>" : "") +
          "</div>" +
          '<p class="project-summary">' +
          p.summary +
          "</p>" +
          '<div class="tag-row">' +
          tagsHtml +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    document.getElementById("modalBackdrop").classList.add("open");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
  }

  function openSubwayModal() {
    closeModal();
    document.getElementById("subwayBackdrop").classList.add("open");
  }

  function closeSubwayModal() {
    document.getElementById("subwayBackdrop").classList.remove("open");
  }

  document.getElementById("btnCloseModal").addEventListener("click", closeModal);
  document.getElementById("btnCloseSubway").addEventListener("click", closeSubwayModal);

  document.getElementById("modalBackdrop").addEventListener("click", function (e) {
    if (e.target.id === "modalBackdrop") closeModal();
  });
  document.getElementById("subwayBackdrop").addEventListener("click", function (e) {
    if (e.target.id === "subwayBackdrop") closeSubwayModal();
  });

  document.querySelectorAll(".subway-stop-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-target");
      closeSubwayModal();
      openModal(target);
    });
  });

  // ===========================================================================
  // 5. PIXEL ART SCENE RENDERERS
  // ===========================================================================
  function drawSkyAndBackdrop() {
    const bands = ["#120d24", "#1b1438", "#291d52", "#3d286b", "#5c347a", "#7c4378"];
    const bandH = 310 / bands.length;
    bands.forEach(function (col, i) {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * bandH, 960, bandH + 1);
    });

    // Crescent Pixel Moon
    ctx.fillStyle = "#fff3b0";
    ctx.fillRect(845, 44, 34, 34);
    ctx.fillStyle = "#1b1438";
    ctx.fillRect(858, 40, 22, 22);

    // Twinkling Stars
    ctx.fillStyle = "#ffffff";
    const stars = [
      [85, 42],
      [215, 72],
      [345, 34],
      [455, 78],
      [595, 40],
      [715, 65],
      [915, 92]
    ];
    stars.forEach(function (s, idx) {
      if ((Math.floor(tick / 25) + idx) % 3 !== 0) {
        ctx.fillRect(s[0], s[1], 3, 3);
      }
    });

    // Drifting Clouds
    clouds.forEach(function (c) {
      c.x += c.speed;
      if (c.x > 980) c.x = -140;
      ctx.fillStyle = "rgba(255, 194, 226, 0.14)";
      ctx.fillRect(c.x, c.y, c.w, 14);
      ctx.fillRect(c.x + 16, c.y - 8, c.w - 32, 8);
    });

    // Distant Skyline Silhouette
    ctx.fillStyle = "#16102e";
    const skyline = [
      [0, 190, 70, 130],
      [65, 160, 60, 160],
      [180, 175, 85, 145],
      [330, 150, 75, 170],
      [560, 165, 90, 155],
      [850, 170, 110, 150]
    ];
    skyline.forEach(function (b) {
      ctx.fillRect(b[0], b[1], b[2], b[3]);
    });
  }

  function drawSubwayEntrance(x, y, w, h, isHovered) {
    ctx.fillStyle = "#1f2937";
    ctx.fillRect(x + 8, y + 32, w - 16, h - 32);
    ctx.strokeStyle = isHovered ? "#ffd166" : "#7ae582";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 8, y + 32, w - 16, h - 32);

    ctx.fillStyle = "#4b5563";
    ctx.fillRect(x + w / 2 - 2, y + 10, 4, 24);
    ctx.fillStyle = "#7ae582";
    ctx.fillRect(x + w / 2 - 7, y + 2, 14, 12);

    ctx.fillStyle = "#0b0816";
    ctx.fillRect(x + 4, y + 24, w - 8, 16);
    ctx.fillStyle = "#ffffff";
    ctx.font = 'bold 8px "Press Start 2P", monospace';
    ctx.fillText("SUBWAY", x + 11, y + 36);

    ctx.fillStyle = "#111827";
    for (let s = 0; s < 4; s++) {
      ctx.fillRect(x + 14 + s * 2, y + 44 + s * 8, w - 28 - s * 4, 5);
    }
  }

  function drawAmazonBuilding(x, y, w, h, isHovered) {
    ctx.fillStyle = "#24304a";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#182033";
    ctx.fillRect(x + w - 32, y, 32, h);

    // Roof & Beacon
    ctx.fillStyle = "#3d4f73";
    ctx.fillRect(x - 4, y - 8, w + 8, 10);
    ctx.fillStyle = "#5ce1e6";
    ctx.fillRect(x + 38, y - 34, 4, 26);
    if (Math.floor(tick / 20) % 2 === 0) {
      ctx.fillStyle = "#ff5964";
      ctx.fillRect(x + 37, y - 38, 6, 6);
    }

    // Office Window Grid
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const wx = x + 18 + col * 41;
        const wy = y + 58 + row * 28;
        const lit = (row + col) % 3 !== 0 || isHovered;
        ctx.fillStyle = lit ? "#72efdd" : "#161d2e";
        ctx.fillRect(wx, wy, 25, 16);
      }
    }

    // AMAZON Signboard
    ctx.fillStyle = "#111622";
    ctx.fillRect(x + 12, y + 10, w - 24, 38);
    ctx.strokeStyle = isHovered ? "#ffd166" : "#ff9900";
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 12, y + 10, w - 24, 38);

    ctx.fillStyle = "#ffffff";
    ctx.font = 'bold 16px "Press Start 2P", monospace';
    ctx.fillText("AMAZON", x + 31, y + 34);

    // Signature Smile Accent
    ctx.fillStyle = "#ff9900";
    ctx.fillRect(x + 42, y + 40, 96, 3);
    ctx.fillRect(x + 133, y + 37, 6, 6);

    // Lobby Doors
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(x + w / 2 - 24, y + h - 38, 48, 38);
  }

  function drawDevLabCampus(x, y, w, h, isHovered) {
    const isActive = isHovered || activePromptKey === "devlab";

    // Ground-floor modern concrete & glass base (Larger Center Campus)
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x + 14, y + 95, w - 28, h - 95);

    // Cantilevered upper glass campus wing
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x - 6, y + 20, w + 12, 76);
    ctx.fillStyle = "#090d16";
    ctx.fillRect(x + w - 18, y + 20, 24, 76);

    // Rooftop cornice & cyan accent strip
    ctx.fillStyle = "#334155";
    ctx.fillRect(x - 10, y + 14, w + 20, 7);
    ctx.fillStyle = isActive ? "#ffd166" : "#5ce1e6";
    ctx.fillRect(x - 6, y + 21, w + 12, 2);

    // Rooftop solar pergola & terrace greenery
    ctx.fillStyle = "#475569";
    ctx.fillRect(x + 20, y + 2, 82, 12);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(x + 24, y, 74, 4);

    [138, 178, 214].forEach(function (tx) {
      ctx.fillStyle = "#78350f";
      ctx.fillRect(x + tx + 4, y + 8, 4, 6);
      ctx.fillStyle = "#10b981";
      ctx.fillRect(x + tx, y - 1, 12, 10);
      ctx.fillStyle = "#34d399";
      ctx.fillRect(x + tx + 2, y - 3, 8, 4);
    });

    // Panoramic Curtain-Wall Glass Windows
    ctx.fillStyle = "#162e42";
    ctx.fillRect(x + 8, y + 54, w - 36, 36);

    // Diagonal glass reflection sheen
    ctx.fillStyle = "rgba(92, 225, 236, 0.16)";
    ctx.beginPath();
    ctx.moveTo(x + 22, y + 90);
    ctx.lineTo(x + 52, y + 54);
    ctx.lineTo(x + 78, y + 54);
    ctx.lineTo(x + 48, y + 90);
    ctx.closePath();
    ctx.fill();

    // Steel Mullions & Interior Developer Workstations
    const bayWidth = (w - 42) / 4;
    for (let i = 0; i < 4; i++) {
      const paneX = x + 12 + i * bayWidth;
      if (i % 2 === 0 || isActive) {
        ctx.fillStyle = "rgba(255, 209, 102, 0.22)";
        ctx.fillRect(paneX + 4, y + 66, bayWidth - 10, 20);
        ctx.fillStyle = "#72efdd";
        ctx.fillRect(paneX + 14, y + 74, 14, 7);
      }
      ctx.fillStyle = "#334155";
      ctx.fillRect(paneX + bayWidth - 3, y + 54, 3, 36);
    }

    // Sleek Brushed-Metal DEV LAB Signboard
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(x + 12, y + 25, w - 42, 24);
    ctx.strokeStyle = isActive ? "#ffd166" : "#5ce1e6";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 12, y + 25, w - 42, 24);

    ctx.fillStyle = "#f8fafc";
    ctx.font = 'bold 14px "Press Start 2P", monospace';
    ctx.fillText("DEV LAB", x + 44, y + 43);

    // Ground-Floor Atrium + Animated Screen Effect
    ctx.fillStyle = "#122433";
    ctx.fillRect(x + 28, y + 106, w - 56, h - 106);

    const screenX = x + 44;
    const screenY = y + 114;
    const screenW = w - 88;
    const screenH = 44;

    const pulse = 0.14 + Math.sin(tick * 0.08) * 0.06;
    ctx.fillStyle = isActive
      ? "rgba(92, 225, 236, 0.28)"
      : "rgba(92, 225, 236, " + pulse.toFixed(2) + ")";
    ctx.fillRect(screenX - 6, screenY - 4, screenW + 12, screenH + 8);

    ctx.fillStyle = "#07131d";
    ctx.fillRect(screenX, screenY, screenW, screenH);
    ctx.strokeStyle = isActive ? "#ffd166" : "#5ce1e6";
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX, screenY, screenW, screenH);

    // Animated oscilloscope / equalizer bars across the screen
    const barCount = 18;
    const barSlot = (screenW - 14) / barCount;
    for (let b = 0; b < barCount; b++) {
      const wave = Math.abs(Math.sin(tick * 0.11 + b * 0.55));
      const bh = Math.max(4, Math.round(wave * (screenH - 14)));
      const bx = Math.round(screenX + 7 + b * barSlot);
      const by = Math.round(screenY + screenH - 6 - bh);
      ctx.fillStyle = b % 3 === 0 ? "#ffd166" : b % 2 === 0 ? "#5ce1e6" : "#7ae582";
      ctx.fillRect(bx, by, Math.max(3, Math.floor(barSlot) - 2), bh);
    }

    // Sweeping horizontal scanline effect
    const scanOffset = (tick * 1.4) % (screenH - 4);
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(screenX + 2, screenY + 2 + scanOffset, screenW - 4, 2);

    // Ground-Floor Entrance Doors below screen
    ctx.fillStyle = "#5ce1e6";
    ctx.fillRect(x + w / 2 - 26, y + h - 22, 52, 22);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + w / 2 - 2, y + h - 22, 4, 22);

    // Courtyard Planters
    [x + 24, x + w - 44].forEach(function (px) {
      ctx.fillStyle = "#475569";
      ctx.fillRect(px, y + h - 14, 20, 14);
      ctx.fillStyle = "#10b981";
      ctx.fillRect(px + 2, y + h - 24, 16, 11);
    });
  }

  function drawNewsstand(x, y, w, h, isHovered) {
    // Classic Brick Press Kiosk on Right
    ctx.fillStyle = "#4a2c40";
    ctx.fillRect(x, y + 24, w, h - 24);

    // Striped Awning
    const stripes = 8;
    const sw = (w + 16) / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#ff7eb6" : "#fff3b0";
      ctx.fillRect(x - 8 + i * sw, y + 18, sw, 22);
    }

    // THE NEWSSTAND Signboard
    ctx.fillStyle = "#1b112c";
    ctx.fillRect(x + 2, y - 12, w - 4, 28);
    ctx.strokeStyle = isHovered ? "#fff" : "#ff7eb6";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y - 12, w - 4, 28);

    ctx.fillStyle = "#ff7eb6";
    ctx.font = 'bold 11px "Press Start 2P", monospace';
    ctx.fillText("THE NEWSSTAND", x + 10, y + 8);

    // Warm Counter Window & Shopkeeper Silhouette
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(x + 18, y + 48, w - 36, 52);
    ctx.fillStyle = "#2b193d";
    ctx.fillRect(x + w / 2 - 10, y + 66, 20, 34);
    ctx.fillRect(x + w / 2 - 8, y + 54, 16, 12);

    // Newspaper & Magazine Racks
    const rackColors = ["#5ce1e6", "#ff9900", "#7ae582", "#ff5964"];
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = rackColors[i];
      ctx.fillRect(x + 16 + i * 46, y + 112, 35, 34);
      ctx.fillStyle = "#1b112c";
      ctx.fillRect(x + 20 + i * 46, y + 118, 27, 6);
    }
  }

  function drawWalkDirectionsBanner() {
    if (hasMovedPlayer || activePromptKey) return;

    const text = isTouchDevice
      ? "TAP THE STREET TO WALK AROUND"
      : "USE WASD / ARROWS OR CLICK THE STREET TO WALK AROUND";

    ctx.save();
    ctx.font = '9px "Press Start 2P", monospace';
    const boxW = Math.min(820, ctx.measureText(text).width + 28);
    const boxX = (canvas.width - boxW) / 2;
    const boxY = 304 + Math.sin(tick * 0.08) * 2;

    ctx.fillStyle = "rgba(18, 13, 36, 0.9)";
    ctx.fillRect(boxX, boxY, boxW, 26);
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, 26);

    ctx.fillStyle = "#ffd166";
    ctx.fillText(text, boxX + 14, boxY + 17);
    ctx.restore();
  }

  // ===========================================================================
  // 6. WALK MODE ENGINE
  // ===========================================================================
  function updateWalkMode() {
    let dx = 0;
    let dy = 0;

    if (keys["w"] || keys["arrowup"]) dy -= 1;
    if (keys["s"] || keys["arrowdown"]) dy += 1;
    if (keys["a"] || keys["arrowleft"]) dx -= 1;
    if (keys["d"] || keys["arrowright"]) dx += 1;

    if (dx !== 0 || dy !== 0) {
      player.targetX = null;
      player.autoOpen = null;
      hasMovedPlayer = true;
      const len = Math.hypot(dx, dy);
      player.x += (dx / len) * player.speed;
      player.y += (dy / len) * player.speed;
      player.frame += 0.2;
    } else if (player.targetX !== null) {
      const dist = Math.hypot(player.targetX - player.x, player.targetY - player.y);
      if (dist > 4) {
        player.x += ((player.targetX - player.x) / dist) * player.speed;
        player.y += ((player.targetY - player.y) / dist) * player.speed;
        player.frame += 0.2;
      } else {
        player.targetX = null;
        if (player.autoOpen) {
          const toOpen = player.autoOpen;
          player.autoOpen = null;
          if (toOpen === "subway") openSubwayModal();
          else openModal(toOpen);
        }
      }
    }

    player.x = Math.max(30, Math.min(930, player.x));
    player.y = Math.max(285, Math.min(495, player.y));

    activePromptKey = null;
    for (let i = 0; i < WALK_ZONES.length; i++) {
      const z = WALK_ZONES[i];
      if (Math.hypot(player.x - z.doorX, player.y - z.doorY) < 48) {
        activePromptKey = z.key;
        break;
      }
    }
  }

  function drawPlayerAvatar() {
    const bob = Math.sin(player.frame * 2) * 2;
    const px = Math.round(player.x);
    const py = Math.round(player.y);

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(px - 12, py + 14, 24, 6);

    ctx.fillStyle = "#2b2d42";
    ctx.fillRect(px - 8, py + 4, 6, 12);
    ctx.fillRect(px + 2, py + 4, 6, 12);

    ctx.fillStyle = "#ff7eb6";
    ctx.fillRect(px - 10, py - 10 + bob, 20, 16);

    ctx.fillStyle = "#ffcdb2";
    ctx.fillRect(px - 8, py - 24 + bob, 16, 14);
    ctx.fillStyle = "#1b1438";
    ctx.fillRect(px - 9, py - 27 + bob, 18, 6);
    ctx.fillStyle = "#5ce1e6";
    ctx.fillRect(px - 11, py - 22 + bob, 3, 9);
    ctx.fillRect(px + 8, py - 22 + bob, 3, 9);

    if (player.targetX !== null) {
      ctx.strokeStyle = "#7ae582";
      ctx.lineWidth = 2;
      ctx.strokeRect(player.targetX - 8, player.targetY - 4, 16, 8);
    }

    if (activePromptKey) {
      const zone = WALK_ZONES.find(function (z) {
        return z.key === activePromptKey;
      });
      ctx.font = '8px "Press Start 2P", monospace';
      const promptText = isTouchDevice ? "ENTER " + zone.label : "[SPACE] ENTER " + zone.label;
      const boxW = ctx.measureText(promptText).width + 20;
      const boxX = Math.max(10, Math.min(950 - boxW, px - boxW / 2));

      ctx.fillStyle = "#120d24";
      ctx.fillRect(boxX, py - 62, boxW, 26);
      ctx.strokeStyle = "#7ae582";
      ctx.lineWidth = 2;
      ctx.strokeRect(boxX, py - 62, boxW, 26);
      ctx.fillStyle = "#7ae582";
      ctx.fillText(promptText, boxX + 10, py - 45);
    }
  }

  // ===========================================================================
  // 7. MAIN RENDER LOOP
  // ===========================================================================
  function render() {
    tick++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSkyAndBackdrop();

    // Sidewalk & Street
    ctx.fillStyle = "#282242";
    ctx.fillRect(0, 270, 960, 130);
    ctx.fillStyle = "#1c192b";
    ctx.fillRect(0, 400, 960, 140);
    ctx.fillStyle = "#ffd166";
    for (let sx = 20; sx < 960; sx += 70) ctx.fillRect(sx, 465, 38, 5);

    // Left-to-Right Order: Subway -> Amazon -> Dev Lab -> The Newsstand
    drawSubwayEntrance(18, 200, 72, 75, hoveredKey === "subway");
    drawAmazonBuilding(112, 95, 225, 185, hoveredKey === "amazon");
    drawDevLabCampus(356, 100, 252, 180, hoveredKey === "devlab");
    drawNewsstand(632, 135, 215, 145, hoveredKey === "newsstand");

    // Glowing Doorway Pads
    WALK_ZONES.forEach(function (z) {
      const active = activePromptKey === z.key || hoveredKey === z.key;
      ctx.fillStyle = active ? "#7ae582" : "rgba(92, 225, 236, 0.45)";
      ctx.fillRect(z.doorX - 24, z.doorY - 8, 48, 14);
    });

    updateWalkMode();
    drawWalkDirectionsBanner();
    drawPlayerAvatar();

    // Lofi Ambient Rain / Stardust Particles
    particles.forEach(function (p) {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.y > 540) {
        p.y = 0;
        p.x = Math.random() * 960;
      }
      if (p.x < 0) p.x = 960;
      ctx.fillStyle = "rgba(184, 181, 208, " + p.alpha + ")";
      ctx.fillRect(p.x, p.y, p.size, p.size * 2);
    });

    requestAnimationFrame(render);
  }

  // ===========================================================================
  // 8. WEB AUDIO SYNTHESIZED LOFI LOOP (MOBILE SAFARI / CHROME UNLOCKED)
  // ===========================================================================
  let audioCtx = null;
  let lofiInterval = null;
  let audioOn = false;

  async function toggleLofiAudio() {
    const btn = document.getElementById("btn-audio");

    if (!audioOn) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx || audioCtx.state === "closed") {
        audioCtx = new AudioContextClass();
      }

      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      const unlockBuffer = audioCtx.createBuffer(1, 1, 22050);
      const unlockSource = audioCtx.createBufferSource();
      unlockSource.buffer = unlockBuffer;
      unlockSource.connect(audioCtx.destination);
      unlockSource.start(0);

      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 349.23]
      ];
      let step = 0;

      const playChord = function () {
        if (!audioOn || !audioCtx) return;
        if (audioCtx.state === "suspended") {
          audioCtx.resume();
        }
        const now = audioCtx.currentTime;
        chords[step % chords.length].forEach(function (freq) {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.06, now + 0.35);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 2.7);
        });
        step++;
      };

      audioOn = true;
      playChord();
      lofiInterval = setInterval(playChord, 2800);
      btn.textContent = "LOFI: ON";
      btn.classList.add("active");
    } else {
      audioOn = false;
      clearInterval(lofiInterval);
      if (audioCtx && audioCtx.state !== "closed") {
        await audioCtx.suspend();
      }
      btn.textContent = "LOFI: OFF";
      btn.classList.remove("active");
    }
  }

  document.getElementById("btn-audio").addEventListener("click", toggleLofiAudio);

  render();
});
