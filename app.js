(() => {
  const INSTALL_CMDS = {
    qwen4hf: {
      cmd: "hf download Lex4-dev/Qwen4-35B-A3B-LEX4-v3-4.25bpw --local-dir ~/models/Qwen4-35B-A3B-LEX4-v3-4.25bpw",
      hint: "Apache-2.0 · 4.25 bpw"
    },
    qwen4docker: {
      cmd: "git clone https://github.com/lex4-dev/lex4.git && cd lex4 && docker build -f docker/Dockerfile.qwen4 -t lex4:qwen4-spark .",
      hint: "vLLM + SM121a mma_v14"
    },
    glmsh: {
      cmd: "curl -fsSL https://raw.githubusercontent.com/lex4-dev/lex4/main/install.sh | bash && lex4 up --preset balanced",
      hint: "320B GLM-5.3 · 1× Spark"
    },
    webui: {
      cmd: "pipx install lex4 && lex4 up --preset balanced --with-webui",
      hint: "zero-dep CLI + Open WebUI"
    }
  };

  let activeInstallTab = "qwen4hf";
  let activeTelemetry = "qwen4";
  let activePreset = "83";
  let activeDial = "balanced";

  window.setInstallTab = function (key) {
    activeInstallTab = key;
    const item = INSTALL_CMDS[key];
    document.getElementById("qsCmdText").textContent = item.cmd;
    document.getElementById("qsHint").textContent = item.hint;
    ["qwen4hf", "qwen4docker", "glmsh", "webui"].forEach((k) => {
      document.getElementById("qsTab-" + k).classList.toggle("active", k === key);
    });
    document.getElementById("copyCliBtn").textContent = "Copy";
  };

  window.copyCli = function () {
    const text = INSTALL_CMDS[activeInstallTab].cmd;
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

  const TELEMETRY_DATA = {
    qwen4: {
      badge: "v3 · SM121a mma_v14",
      barLbl: "SparkModelBench (Live)",
      barValHtml: '92.2 / 100 <span style="color:var(--green);">(#1 vLLM · #2/26)</span>',
      barPct: 92.2,
      s1Val: "26.93",
      s1Lbl: "mnat KL vs BF16",
      s2Val: "20.61s",
      s2Lbl: "#1 Staggered C4",
      s3Val: "267 t/s",
      s3Lbl: "Structured Decode",
      footLeft: "10/12 Quality · 24/24 Needles",
      footRight: "100% Apache-2.0 · 300K ctx"
    },
    glm: {
      badge: "v0.4.4 · SM121a Pager",
      barLbl: "GB10 DRAM Bandwidth Roofline",
      barValHtml: '232.6 / 234.1 GB/s <span style="color:var(--green);">(99.4%)</span>',
      barPct: 99.4,
      s1Val: "9/10",
      s1Lbl: "Coding (83 GB)",
      s2Val: "262K",
      s2Lbl: "Context · 8 GiB KV",
      s3Val: "20.1s",
      s3Lbl: "O_DIRECT Boot",
      footLeft: "347,255 FP8 KV tokens",
      footRight: "246 RTAQ pins · +0 MiB swap"
    }
  };

  window.setTelemetry = function (key) {
    activeTelemetry = key;
    const t = TELEMETRY_DATA[key];
    document.getElementById("telBadge").textContent = t.badge;
    document.getElementById("telBarLbl").textContent = t.barLbl;
    document.getElementById("telBarVal").innerHTML = t.barValHtml;
    document.getElementById("telBarFill").style.width = t.barPct + "%";
    document.getElementById("telStat1Val").textContent = t.s1Val;
    document.getElementById("telStat1Lbl").textContent = t.s1Lbl;
    document.getElementById("telStat2Val").textContent = t.s2Val;
    document.getElementById("telStat2Lbl").textContent = t.s2Lbl;
    document.getElementById("telStat3Val").textContent = t.s3Val;
    document.getElementById("telStat3Lbl").textContent = t.s3Lbl;
    document.getElementById("telFootLeft").textContent = t.footLeft;
    document.getElementById("telFootRight").textContent = t.footRight;
    ["qwen4", "glm"].forEach((k) => {
      document.getElementById("telBtn-" + k).classList.toggle("active", k === key);
    });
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
    qwen4smb: {
      noteHtml: 'Source: Live merged 7-lane <a href="https://enntity.github.io/sparkmodelbench/?model=Qwen4-35B-A3B" target="_blank" rel="noopener">SparkModelBench</a> standings on 1× NVIDIA DGX Spark (TP=1, 26 active runs, <a href="https://github.com/Enntity/sparkmodelbench/pull/15" target="_blank" rel="noopener">PR #15 merged</a>). Lex4 v3 beats Official FP8 by +7.4 points (higher quality &amp; faster decode/C4/concurrency) and reaches 412.0 tok/s peak at C8.',
      render() {
        return `
          <div class="bench-summary-strip">
            <div class="bench-kpi">
              <div class="bench-kpi-val green mono">92.2 / 100</div>
              <div class="bench-kpi-lbl">#1 vLLM · #2 / 26 Overall</div>
            </div>
            <div class="bench-kpi">
              <div class="bench-kpi-val green mono">20.61 s</div>
              <div class="bench-kpi-lbl">#1 Staggered C4 (20.0/20 · 1.43s gap)</div>
            </div>
            <div class="bench-kpi">
              <div class="bench-kpi-val mono">10/12 · 15/15</div>
              <div class="bench-kpi-lbl">RigMark Quality + All Decode Gates</div>
            </div>
            <div class="bench-kpi">
              <div class="bench-kpi-val mono">267 / 412 t/s</div>
              <div class="bench-kpi-lbl">Structured Decode / C8 Peak</div>
            </div>
          </div>
          <div class="table-wrap">
            <table class="bench-table mono">
              <thead>
                <tr>
                  <th>Rank &amp; Engine (1× Spark · Qwen4-35B-A3B)</th>
                  <th>Precision</th>
                  <th>Index</th>
                  <th>Qual /25</th>
                  <th>Fid /20</th>
                  <th>C4 /20</th>
                  <th>Pref /15</th>
                  <th>Dec /12</th>
                  <th>Conc /8</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#1 · Flux Engine v1.3.0 (Rust/CUDA)</td>
                  <td>NVFP4 / MXFP8</td>
                  <td class="val-strong">92.8</td>
                  <td>23.3</td>
                  <td>20.0</td>
                  <td>19.3</td>
                  <td>15.0</td>
                  <td>8.3</td>
                  <td>6.9</td>
                </tr>
                <tr class="row-highlight">
                  <td class="val-strong">#2 · Lex4 v3 (vLLM · mma_v14) <span class="rank-pill">#1 vLLM</span> <span class="rank-pill blue">#1 C4</span></td>
                  <td class="val-green">4.25b Trellis</td>
                  <td class="val-green">92.2</td>
                  <td class="val-green">21.7</td>
                  <td class="val-green">20.0</td>
                  <td class="val-green">20.0</td>
                  <td>13.4</td>
                  <td class="val-strong">10.1</td>
                  <td class="val-strong">7.0</td>
                </tr>
                <tr>
                  <td>#3 · vLLM + 12-Patch (alssndr0)</td>
                  <td>NVFP4 / INT8</td>
                  <td>91.1</td>
                  <td>20.0</td>
                  <td>20.0</td>
                  <td>19.2</td>
                  <td>13.8</td>
                  <td>10.1</td>
                  <td>8.0</td>
                </tr>
                <tr>
                  <td>#4 · SparkQwen 0.9.1</td>
                  <td>NVFP4 / MXFP8</td>
                  <td>89.2</td>
                  <td>21.3</td>
                  <td>20.0</td>
                  <td>19.0</td>
                  <td>13.0</td>
                  <td>9.2</td>
                  <td>6.7</td>
                </tr>
                <tr>
                  <td>#5 · RAD v0.63.0</td>
                  <td>NVFP4 / Q8_0</td>
                  <td>85.9</td>
                  <td>21.3</td>
                  <td>19.9</td>
                  <td>16.7</td>
                  <td>11.5</td>
                  <td>10.3</td>
                  <td>6.1</td>
                </tr>
                <tr>
                  <td>#6 · Official FP8 + DFlash2 (vLLM)</td>
                  <td>Official FP8</td>
                  <td>84.8</td>
                  <td>21.3</td>
                  <td>20.0</td>
                  <td>18.6</td>
                  <td>13.3</td>
                  <td>6.8</td>
                  <td>4.8</td>
                </tr>
              </tbody>
            </table>
          </div>`;
      }
    },
    qwen4kl: {
      noteHtml: 'Source: Exact 248,320-vocab FP64 KL divergence vs. BF16 gold (<code>Qwen/Qwen4-35B-A3B</code>) over 98,256 strictly held-out tokens (0% overlap with calibration). Active GPU text VRAM is 23.2 GB (21.63 GiB) when PLE is offloaded, or 66.36 GB 100% RAM-resident on 1× DGX Spark. Native 100% Apache-2.0 Qwen4 MTP (<code>k=3</code>) runs 48.5–50.6 tok/s @ 262K ctx.',
      render() {
        return `
          <div class="table-wrap">
            <table class="bench-table mono">
              <thead>
                <tr>
                  <th>Held-Out Eval Domain (248,320-Vocab Exact FP64)</th>
                  <th>Tokens</th>
                  <th>Forward KL (mnat)</th>
                  <th>Reverse KL (mnat)</th>
                  <th>Top-1 Match</th>
                  <th>Top-5 Match</th>
                  <th>ΔPPL vs. BF16</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="val-strong">Code</td>
                  <td>16,376</td>
                  <td class="val-green">10.09</td>
                  <td>9.90</td>
                  <td class="val-strong">97.58%</td>
                  <td>99.96%</td>
                  <td>+0.28%</td>
                </tr>
                <tr>
                  <td class="val-strong">Math</td>
                  <td>16,376</td>
                  <td class="val-green">12.55</td>
                  <td>12.91</td>
                  <td class="val-strong">97.56%</td>
                  <td>99.95%</td>
                  <td class="val-green">-0.30%</td>
                </tr>
                <tr>
                  <td class="val-strong">Prose</td>
                  <td>16,376</td>
                  <td>23.40</td>
                  <td>23.73</td>
                  <td>94.23%</td>
                  <td>99.85%</td>
                  <td>+0.36%</td>
                </tr>
                <tr>
                  <td class="val-strong">Chat / Tools</td>
                  <td>16,376</td>
                  <td>25.89</td>
                  <td>26.09</td>
                  <td>93.78%</td>
                  <td>99.87%</td>
                  <td class="val-green">-0.26%</td>
                </tr>
                <tr>
                  <td class="val-strong">WikiText-2 Test (16×2048 · 100% OOD)</td>
                  <td>32,752</td>
                  <td>44.83</td>
                  <td>44.82</td>
                  <td>91.60%</td>
                  <td>99.73%</td>
                  <td class="val-green">-0.10%</td>
                </tr>
                <tr class="row-highlight">
                  <td class="val-strong">Overall 5-Domain (Lex4 v3 · 4.25 bpw)</td>
                  <td class="val-strong">98,256</td>
                  <td class="val-green">26.93</td>
                  <td class="val-green">27.04</td>
                  <td class="val-green">94.39%</td>
                  <td class="val-green">99.85%</td>
                  <td class="val-green">-0.02%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="bench-chart-wrap">
            <a href="assets/qwen4-lex4-v3-kl-chart.png" target="_blank" rel="noopener">
              <img src="assets/qwen4-lex4-v3-kl-chart.png" alt="Qwen4-35B-A3B Quality vs Memory Footprint: Lex4 v3 4.25 bpw vs EXLR8, TFQ, Unsloth GGUF, Official FP8" class="bench-chart-img" />
            </a>
          </div>`;
      }
    },
    presets: {
      noteHtml: 'Source: Direct cold 40-task held-out runs on GLM-5.3-Flash (320B MoE, 3.50 bpw; chat, tools, coding, hard_math; zero prefix cache reuse) archived in <a href="https://github.com/lex4-dev/lex4/tree/main/benchmarks/results" target="_blank" rel="noopener">lex4-dev/lex4/benchmarks/results</a>.',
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
      noteHtml: "Measured single-box decode throughput on 1× 128 GB DGX Spark (GLM-5.3-Flash-LEX4-3.5bpw + 2-gear DFlash2) vs. 2-Spark NVFP4 baseline and standard CPU/SSD offloading.",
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
      noteHtml: "Held-out perplexity (PPL) surprise delta on 320B GLM-5.3-Flash vs. NVIDIA's 2-Spark NVFP4 reference (lower is better; 0.00% = identical to 2-Spark NVFP4).",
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
      noteHtml: "Street desktop workstation cost to run 320B GLM-5.3-Flash locally at near-NVFP4 quality with 262K context — plus Qwen4-35B-A3B 4.25 bpw (66.36 GB) runs 100% resident on the same single box.",
      render() {
        return renderBars([
          { name: "Lex4 on 1× NVIDIA DGX Spark (128 GB)", sub: "Qwen4 4.25 bpw (92.2 SMB) + GLM-5.3 320B (262K ctx)", val: "~$4.7K – $6K (50% less)", pct: 50, cls: "winner" },
          { name: "Standard 2× NVIDIA DGX Spark Cluster", sub: "Required for 172 GB GLM NVFP4 + 200GbE link", val: "~$9.4K – $12K+", pct: 100, cls: "muted" }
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
    document.getElementById("benchNote").innerHTML = tab.noteHtml;
    ["qwen4smb", "qwen4kl", "presets", "speed", "drift", "cost"].forEach((k) => {
      document.getElementById("benchTab-" + k).classList.toggle("active", k === key);
    });
  };

  // Initial render
  setTelemetry("qwen4");
  setBench("qwen4smb");
  renderDial();
})();
