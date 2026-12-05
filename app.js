(() => {
  const INSTALL_CMDS = {
    sh: "curl -fsSL https://raw.githubusercontent.com/lex4-dev/lex4/main/install.sh | bash && lex4 up --preset balanced",
    pypi: "pipx install lex4 && lex4 up --preset balanced",
    webui: "pipx install lex4 && lex4 up --preset balanced --with-webui"
  };

  let activeInstallTab = "sh";
  let activePreset = "83";
  let activeDial = "balanced";

  window.setInstallTab = function (key) {
    activeInstallTab = key;
    document.getElementById("qsCmdText").textContent = INSTALL_CMDS[key];
    ["sh", "pypi", "webui"].forEach((k) => {
      document.getElementById("qsTab-" + k).classList.toggle("active", k === key);
    });
    const btn = document.getElementById("copyCliBtn");
    btn.textContent = "Copy";
  };

  window.copyCli = function () {
    const text = INSTALL_CMDS[activeInstallTab];
    const btn = document.getElementById("copyCliBtn");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = "Copy"; }, 1800);
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = "Copy"; }, 1800);
    }
  };

  const PRESET_DATA = {
    "83": {
      name: "balanced (83 GB / 262K)",
      ramPct: 62.7,
      nvmePct: 37.3,
      splitLabel: "83.5 GB RAM (62.7%) · 49.7 GB NVMe (37.3%)",
      freeRam: "9.9 GiB",
      modes: {
        auto: {
          title: "balanced (83 GB / 262K) · Smart Auto-Routing (Default)",
          sub: "Routes quick logs, greetings & compressions to fast (0 GB NVMe); keeps coding, math & tools on balanced",
          header: "X-Lex4-Mode: auto (fast | balanced)",
          speed: "26–37 tok/s",
          ttft: "0.41–0.76s · 9.9 GiB",
          qual: "32/40 (80%) · 9/10 code",
          usage: "Zero prefixes needed — /fast, /balanced & /exact always override",
          nvme: "Low adaptive NVMe"
        },
        fast: {
          title: "balanced (83 GB / 262K) · Fast Mode",
          sub: "Resident-only rerouting, full Blackwell CUDA graphs, zero SSD reads during prefill or decode",
          header: "X-Lex4-Mode: fast",
          speed: "25.6 tok/s",
          ttft: "0.54s · 9.9 GiB",
          qual: "26/40 · 16/16 chat+tools",
          usage: "Prompt prefix: /fast log my weight 185.2 lbs",
          nvme: "0.0 GB NVMe read"
        },
        balanced: {
          title: "balanced (83 GB / 262K) · Balanced Mode",
          sub: "Warm adaptive background O_DIRECT paging + full CUDA graphs + 246 RTAQ pins",
          header: "X-Lex4-Mode: balanced",
          speed: "28.3 tok/s",
          ttft: "0.76s · 9.9 GiB",
          qual: "32/40 (80.0%) · 9/10 code",
          usage: "Prompt prefix: /balanced write a thread-safe LRU cache in Python",
          nvme: "438 GB / 40 cold tasks"
        },
        exact: {
          title: "balanced (83 GB / 262K) · Exact (Ultra) Mode",
          sub: "Synchronous 12-slot O_DIRECT QD=4 exact miss-fetch waves — 100% full-checkpoint parity, 0 truncations",
          header: "X-Lex4-Mode: exact",
          speed: "8.6 tok/s",
          ttft: "3.47s · 9.9 GiB",
          qual: "12/14 (85.7%) cold math",
          usage: "Prompt prefix: /exact prove infinitely many primes ≡ 3 (mod 4)",
          nvme: "5.2 TB / 14 math tasks · 0 swap"
        }
      }
    },
    "64": {
      name: "low-ram (64 GB / 262K)",
      ramPct: 48.0,
      nvmePct: 52.0,
      splitLabel: "64.0 GB RAM (48.0%) · 69.2 GB NVMe (52.0%)",
      freeRam: "31.5 GiB",
      modes: {
        auto: {
          title: "low-ram (64 GB / 262K) · Smart Auto-Routing",
          sub: "~31.5 GiB free OS RAM for IDEs, browsers & containers while keeping 262K context live",
          header: "X-Lex4-Mode: auto (fast | balanced)",
          speed: "28–30 tok/s",
          ttft: "0.50–0.75s · 31.5 GiB",
          qual: "28/40 (70%) · 16/16 chat+tools",
          usage: "Launch with: lex4 up --preset low-ram",
          nvme: "Adaptive NVMe · 0 swap"
        },
        fast: {
          title: "low-ram (64 GB / 262K) · Fast Mode",
          sub: "Zero NVMe traffic with 31.5 GiB free system RAM and 100% chat + tool-calling accuracy",
          header: "X-Lex4-Mode: fast",
          speed: "29.6 tok/s",
          ttft: "0.50s · 31.5 GiB",
          qual: "24/40 · 16/16 chat+tools",
          usage: "Prompt prefix: /fast summarize this meeting note",
          nvme: "0.0 GB NVMe read"
        },
        balanced: {
          title: "low-ram (64 GB / 262K) · Balanced Mode",
          sub: "Background O_DIRECT warming keeps coding at 7/10 and chat+tools at 16/16 with 31.5 GiB free",
          header: "X-Lex4-Mode: balanced",
          speed: "28.7 tok/s",
          ttft: "0.75s · 31.5 GiB",
          qual: "28/40 (70.0%) · 7/10 code",
          usage: "Prompt prefix: /balanced refactor this async worker",
          nvme: "658 GB / 40 cold tasks"
        },
        exact: {
          title: "low-ram (64 GB / 262K) · Exact (Ultra) Mode",
          sub: "On-demand 100% checkpoint fidelity jumps cold hard math by +42.9% even at 64 GB RAM!",
          header: "X-Lex4-Mode: exact",
          speed: "5.2 tok/s",
          ttft: "6.11s · 31.5 GiB",
          qual: "11/14 (78.6%) cold math",
          usage: "Prompt prefix: /exact solve this recurrence relation",
          nvme: "8.6 TB / 14 math tasks · 0 swap"
        }
      }
    },
    "86": {
      name: "max-quality (86 GB / 102K)",
      ramPct: 64.9,
      nvmePct: 35.1,
      splitLabel: "86.4 GB RAM (64.9%) · 46.8 GB NVMe (35.1%)",
      freeRam: "11.4 GiB",
      modes: {
        auto: {
          title: "max-quality (86 GB / 102K) · Smart Auto-Routing",
          sub: "Peak warm-cache hit rate (64.9% resident) with 4.0 GiB FP8 KV (~171K KV tokens) and 11.4 GiB free",
          header: "X-Lex4-Mode: auto (fast | balanced)",
          speed: "26–35 tok/s",
          ttft: "0.57–0.80s · 11.4 GiB",
          qual: "33/40 (82.5%) overall",
          usage: "Launch with: lex4 up --preset max-quality",
          nvme: "Minimal NVMe · 0 swap"
        },
        fast: {
          title: "max-quality (86 GB / 102K) · Fast Mode",
          sub: "Zero SSD traffic with highest resident coverage across 42 MoE layers",
          header: "X-Lex4-Mode: fast",
          speed: "26.2 tok/s",
          ttft: "0.57s · 11.3 GiB",
          qual: "27/40 (67.5%) · 16/16 chat+tools",
          usage: "Prompt prefix: /fast quick factual answer",
          nvme: "0.0 GB NVMe read"
        },
        balanced: {
          title: "max-quality (86 GB / 102K) · Balanced Mode",
          sub: "Peak balanced score (33/40 overall, 9/14 cold hard math) at 30.0 tok/s average decode",
          header: "X-Lex4-Mode: balanced",
          speed: "30.0 tok/s",
          ttft: "0.80s · 11.4 GiB",
          qual: "33/40 (82.5%) · 9/14 math",
          usage: "Prompt prefix: /balanced debug this CUDA kernel",
          nvme: "559 GB / 40 cold tasks"
        },
        exact: {
          title: "max-quality (86 GB / 102K) · Exact (Ultra) Mode",
          sub: "Exact 100% checkpoint execution at 8.6 tok/s with 0 truncations on cold hard math",
          header: "X-Lex4-Mode: exact",
          speed: "8.6 tok/s",
          ttft: "3.92s · 11.4 GiB",
          qual: "12/14 (85.7%) cold math",
          usage: "Prompt prefix: /exact verify this competition proof",
          nvme: "5.9 TB / 14 math tasks · 0 swap"
        }
      }
    }
  };

  function renderDial() {
    const p = PRESET_DATA[activePreset];
    const m = p.modes[activeDial];
    document.getElementById("dialTitle").textContent = m.title;
    document.getElementById("dialSub").textContent = m.sub;
    document.getElementById("dialHeader").textContent = m.header;
    document.getElementById("dialSplitLabel").textContent = p.splitLabel;
    document.getElementById("dialRamBar").style.width = p.ramPct + "%";
    document.getElementById("dialNvmeBar").style.width = p.nvmePct + "%";
    document.getElementById("dialSpeed").textContent = m.speed;
    document.getElementById("dialTtft").textContent = m.ttft;
    document.getElementById("dialQual").textContent = m.qual;
    document.getElementById("dialUsage").textContent = m.usage;
    document.getElementById("dialNvmeStat").textContent = m.nvme;

    ["83", "64", "86"].forEach((k) => {
      document.getElementById("presetBtn-" + k).classList.toggle("active", k === activePreset);
    });
    ["auto", "fast", "balanced", "exact"].forEach((k) => {
      document.getElementById("dialBtn-" + k).classList.toggle("active", k === activeDial);
    });
  }

  window.setPreset = function (k) {
    activePreset = k;
    renderDial();
  };

  window.setDial = function (k) {
    activeDial = k;
    renderDial();
  };

  const BENCH_TABS = {
    presets: {
      note: "Source: Direct cold 40-task held-out runs (chat, tools, coding, hard_math; zero prefix cache reuse between modes) archived in github.com/lex4-dev/lex4/tree/main/benchmarks/results. Flagship 83 GB/262K run tested with official HF incoai/GLM-5.3-Flash-DFlash2 (BF16).",
      render() {
        return `
          <div class="table-wrap">
            <table class="bench-table mono">
              <thead>
                <tr>
                  <th>Preset (RAM / Context)</th>
                  <th>Mode (Effort)</th>
                  <th>Chat</th>
                  <th>Tools</th>
                  <th>Coding</th>
                  <th>Cold Math</th>
                  <th>Overall</th>
                  <th>Decode</th>
                  <th>Avg TTFT</th>
                  <th>NVMe Read</th>
                  <th>Free RAM</th>
                </tr>
              </thead>
              <tbody>
                <tr class="row-highlight">
                  <td class="val-strong">balanced (83 GB / 262K)</td>
                  <td>fast (low)</td>
                  <td>8/8</td>
                  <td>8/8</td>
                  <td>6/10</td>
                  <td>4/14</td>
                  <td>26/40 (65.0%)</td>
                  <td>25.6 t/s</td>
                  <td>0.54s</td>
                  <td>0.0 GB</td>
                  <td>9.9 GiB</td>
                </tr>
                <tr class="row-highlight">
                  <td class="val-strong">balanced (83 GB / 262K)</td>
                  <td class="val-green">balanced (high)</td>
                  <td>8/8</td>
                  <td>8/8</td>
                  <td class="val-green">9/10 (90%)</td>
                  <td>7/14</td>
                  <td class="val-green">32/40 (80.0%)</td>
                  <td class="val-strong">28.3 t/s</td>
                  <td>0.76s</td>
                  <td>438 GB</td>
                  <td>9.9 GiB</td>
                </tr>
                <tr class="row-highlight">
                  <td class="val-strong">balanced (83 GB / 262K)</td>
                  <td class="val-green">exact (high)</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td class="val-green">12/14 (85.7%)</td>
                  <td>0 trunc</td>
                  <td class="val-strong">8.6 t/s</td>
                  <td>3.47s</td>
                  <td>5.2 TB</td>
                  <td>9.9 GiB</td>
                </tr>
                <tr>
                  <td>low-ram (64 GB / 262K)</td>
                  <td>balanced (high)</td>
                  <td>8/8</td>
                  <td>8/8</td>
                  <td>7/10</td>
                  <td>5/14</td>
                  <td>28/40 (70.0%)</td>
                  <td>28.7 t/s</td>
                  <td>0.75s</td>
                  <td>658 GB</td>
                  <td class="val-strong">31.5 GiB</td>
                </tr>
                <tr>
                  <td>low-ram (64 GB / 262K)</td>
                  <td>exact (high)</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td class="val-green">11/14 (78.6%)</td>
                  <td>0 trunc</td>
                  <td>5.2 t/s</td>
                  <td>6.11s</td>
                  <td>8.6 TB</td>
                  <td class="val-strong">31.5 GiB</td>
                </tr>
                <tr>
                  <td>max-quality (86 GB / 102K)</td>
                  <td>balanced (high)</td>
                  <td>8/8</td>
                  <td>8/8</td>
                  <td>8/10</td>
                  <td>9/14</td>
                  <td class="val-strong">33/40 (82.5%)</td>
                  <td class="val-strong">30.0 t/s</td>
                  <td>0.80s</td>
                  <td>559 GB</td>
                  <td>11.4 GiB</td>
                </tr>
                <tr>
                  <td>max-quality (86 GB / 102K)</td>
                  <td>exact (high)</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td class="val-green">12/14 (85.7%)</td>
                  <td>0 trunc</td>
                  <td>8.6 t/s</td>
                  <td>3.92s</td>
                  <td>5.9 TB</td>
                  <td>11.4 GiB</td>
                </tr>
              </tbody>
            </table>
          </div>`;
      }
    },
    speed: {
      note: "Measured single-box decode throughput on 1× 128 GB DGX Spark (GLM-5.3-Flash-LEX4-3.5bpw + 2-gear DFlash2) vs. 2-Spark NVFP4 baseline and standard CPU/SSD offloading.",
      render() {
        return renderBars([
          { name: "Lex4 1× Spark · Tools & Live Coding", sub: "3.50 bpw + O_DIRECT + 2-Gear DFlash2", val: "30.6 – 45.0 tok/s", pct: 95, cls: "winner" },
          { name: "Lex4 1× Spark · 40-Task Aggregate (83–86 GB)", sub: "balanced (high), cold held-out suite", val: "28.3 – 30.0 tok/s", pct: 68, cls: "winner" },
          { name: "NVIDIA Official NVFP4 · 2× DGX Spark", sub: "4.27 bpw (~172 GB), 200GbE cluster", val: "15.0 – 26.0 tok/s", pct: 56, cls: "muted" },
          { name: "Lex4 1× Spark · Exact Zero-Miss Waves", sub: "100% full-checkpoint fidelity on cold math", val: "8.6 – 10.5 tok/s", pct: 24, cls: "winner" },
          { name: "Naive CPU / SSD Offloading · 1× Spark", sub: "breaks CUDA graphs, stalls on disk", val: "1.0 – 4.0 tok/s", pct: 9, cls: "danger" }
        ]);
      }
    },
    drift: {
      note: "Held-out perplexity (PPL) surprise delta vs. NVIDIA's 2-Spark NVFP4 reference (lower is better; 0.00% = identical to 2-Spark NVFP4).",
      render() {
        return renderBars([
          { name: "Lex4 3.50 bpw · Full Residency / Exact (Code)", sub: "Trellis-L14 on 1× Spark", val: "+0.27% PPL Δ", pct: 3, cls: "winner" },
          { name: "Lex4 3.50 bpw · Full Residency / Exact (Prose)", sub: "Trellis-L14 on 1× Spark", val: "+0.91% PPL Δ", pct: 5, cls: "winner" },
          { name: "Lex4 3.50 bpw · Balanced Paged (Prose · Les Mis)", sub: "1× Spark w/ ~10 GiB free RAM", val: "+2.91% PPL Δ", pct: 9, cls: "winner" },
          { name: "1-Spark Ultra-Low-Bit 2.01 bpw (Code)", sub: "all-in-RAM crushed weights", val: "+26.6% worse", pct: 35, cls: "danger" },
          { name: "1-Spark Ultra-Low-Bit 2.01 bpw (Prose)", sub: "severe prose & reasoning degradation", val: "+142.3% worse", pct: 100, cls: "danger" }
        ]);
      }
    },
    cost: {
      note: "Street desktop workstation cost to run 320B GLM-5.3-Flash locally at near-NVFP4 quality with 262K context.",
      render() {
        return renderBars([
          { name: "Lex4 on 1× NVIDIA DGX Spark (128 GB)", sub: "262K context · 20–45 tok/s · zero swap", val: "~$4.7K – $6K (50% less)", pct: 50, cls: "winner" },
          { name: "Standard 2× NVIDIA DGX Spark Cluster", sub: "Required for 172 GB NVFP4 + 200GbE link", val: "~$9.4K – $12K+", pct: 100, cls: "muted" }
        ]);
      }
    }
  };

  function renderBars(items) {
    return `<div class="bench-bars">` + items.map((it) => `
      <div class="bench-bar-row">
        <div class="bench-bar-top">
          <div><span class="bench-bar-name">${it.name}</span><span class="bench-bar-sub mono">${it.sub}</span></div>
          <span class="bench-bar-val mono ${it.cls === "winner" ? "winner" : ""}">${it.val}</span>
        </div>
        <div class="bench-bar-track">
          <div class="bench-bar-fill ${it.cls}" style="width:${it.pct}%;"></div>
        </div>
      </div>`).join("") + `</div>`;
  }

  window.setBench = function (key) {
    const tab = BENCH_TABS[key];
    document.getElementById("benchContainer").innerHTML = tab.render();
    document.getElementById("benchNote").textContent = tab.note;
    ["presets", "speed", "drift", "cost"].forEach((k) => {
      document.getElementById("benchTab-" + k).classList.toggle("active", k === key);
    });
  };

  // Initial render
  setBench("presets");
  renderDial();
})();
