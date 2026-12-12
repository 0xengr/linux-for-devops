/* Mermaid diagrams for Linux for DevOps.
   Mermaid bakes colors into the SVG, so every theme change re-renders the diagrams.
   No build step. The library is loaded from a CDN. */

const MERMAID_URL = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

const palettes = {
  light: {
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif",
    text: "#0a0a0a",
    muted: "#666666",
    line: "#666666",
    mainBkg: "#ffffff",
    border: "#0068d6",
    clusterBkg: "#fafafa",
    clusterBorder: "#eaeaea",
    edgeLabelBg: "#ffffff",
    configFill: "#eaf3ff",
    configStroke: "#0068d6",
    configText: "#0a0a0a",
    logsFill: "#fff7e0",
    logsStroke: "#a16207",
    logsText: "#0a0a0a",
    dataFill: "#e9f8ef",
    dataStroke: "#0b6b3a",
    dataText: "#0a0a0a",
    kernelFill: "#f3e8ff",
    kernelStroke: "#7c3aed",
    kernelText: "#0a0a0a",
    peopleFill: "#fce7f3",
    peopleStroke: "#be185d",
    peopleText: "#0a0a0a",
    neutralFill: "#f5f5f5",
    neutralStroke: "#666666",
    neutralText: "#0a0a0a"
  },
  dark: {
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif",
    text: "#ededed",
    muted: "#a1a1a1",
    line: "#a1a1a1",
    mainBkg: "#0d0d0d",
    border: "#3291ff",
    clusterBkg: "#0a0a0a",
    clusterBorder: "#262626",
    edgeLabelBg: "#000000",
    configFill: "#0b1d33",
    configStroke: "#3291ff",
    configText: "#ededed",
    logsFill: "#2a2108",
    logsStroke: "#ffd479",
    logsText: "#ededed",
    dataFill: "#0b2417",
    dataStroke: "#5ce1a0",
    dataText: "#ededed",
    kernelFill: "#1e1233",
    kernelStroke: "#c4a7ff",
    kernelText: "#ededed",
    peopleFill: "#2a0d1a",
    peopleStroke: "#ff8ab5",
    peopleText: "#ededed",
    neutralFill: "#111111",
    neutralStroke: "#3a3a3a",
    neutralText: "#ededed"
  }
};

function classDefs(p) {
  return [
    `classDef config fill:${p.configFill},stroke:${p.configStroke},color:${p.configText},stroke-width:1.5px`,
    `classDef logs fill:${p.logsFill},stroke:${p.logsStroke},color:${p.logsText},stroke-width:1.5px`,
    `classDef data fill:${p.dataFill},stroke:${p.dataStroke},color:${p.dataText},stroke-width:1.5px`,
    `classDef kernel fill:${p.kernelFill},stroke:${p.kernelStroke},color:${p.kernelText},stroke-width:1.5px`,
    `classDef people fill:${p.peopleFill},stroke:${p.peopleStroke},color:${p.peopleText},stroke-width:1.5px`,
    `classDef neutral fill:${p.neutralFill},stroke:${p.neutralStroke},color:${p.neutralText},stroke-width:1.5px`
  ].join("\n  ");
}

const diagrams = {
  "filesystem-tree": (p) => `flowchart LR
  root["/ — root of the tree"]:::config

  subgraph system["System state"]
    etc["/etc<br/>configuration"]:::config
    var["/var<br/>logs and data"]:::logs
    run["/run<br/>runtime state"]:::logs
  end

  subgraph programs["Programs"]
    usr["/usr<br/>programs and libraries"]:::data
    opt["/opt<br/>add-on software"]:::data
  end

  subgraph people["People and temp"]
    home["/home<br/>user files"]:::people
    rootdir["/root<br/>admin home"]:::people
    tmp["/tmp<br/>temporary files"]:::neutral
  end

  subgraph kernel["Kernel views"]
    dev["/dev<br/>devices"]:::kernel
    proc["/proc<br/>process info"]:::kernel
    sys["/sys<br/>hardware info"]:::kernel
  end

  root --> system
  root --> programs
  root --> people
  root --> kernel

  ${classDefs(p)}`,

  "inodes-links": (p) => `flowchart LR
  original["original.txt"]:::neutral
  hard["hard.txt"]:::neutral
  soft["soft.txt"]:::neutral
  inode1["inode 1042<br/>regular file<br/>links: 2"]:::config
  inode2["inode 2087<br/>symbolic link<br/>target: original.txt"]:::logs
  data["data blocks<br/>hello links"]:::data

  original --> inode1
  hard --> inode1
  soft --> inode2
  inode1 --> data
  inode2 -. resolves by name .-> original

  ${classDefs(p)}`,

  "mount-tree": (p) => `flowchart LR
  root["/ — root filesystem"]:::config
  data["/data<br/>separate disk"]:::data

  subgraph virtual["Virtual filesystems"]
    proc["/proc<br/>process info"]:::kernel
    sys["/sys<br/>device info"]:::kernel
    dev["/dev<br/>devices"]:::kernel
    run["/run<br/>runtime state"]:::logs
  end

  root --> data
  root --> virtual

  ${classDefs(p)}`
};

function activeTheme() {
  const root = document.documentElement;
  if (root.dataset.theme === "light" || root.dataset.theme === "dark") {
    return root.dataset.theme;
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function mermaidConfig(p) {
  return {
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    fontFamily: p.fontFamily,
    themeVariables: {
      background: "transparent",
      primaryColor: p.configFill,
      primaryTextColor: p.text,
      primaryBorderColor: p.configStroke,
      secondaryColor: p.neutralFill,
      secondaryTextColor: p.text,
      secondaryBorderColor: p.neutralStroke,
      tertiaryColor: p.logsFill,
      tertiaryTextColor: p.text,
      tertiaryBorderColor: p.logsStroke,
      lineColor: p.line,
      textColor: p.text,
      mainBkg: p.mainBkg,
      nodeBorder: p.border,
      clusterBkg: p.clusterBkg,
      clusterBorder: p.clusterBorder,
      edgeLabelBackground: p.edgeLabelBg,
      titleColor: p.text,
      fontFamily: p.fontFamily,
      fontSize: "18px",
      actorBkg: p.configFill,
      actorBorder: p.configStroke,
      actorTextColor: p.text,
      signalColor: p.line,
      signalTextColor: p.text,
      labelBoxBkgColor: p.neutralFill,
      labelBoxBorderColor: p.neutralStroke,
      labelTextColor: p.text,
      noteBkgColor: p.logsFill,
      noteBorderColor: p.logsStroke,
      noteTextColor: p.text
    },
    flowchart: {
      htmlLabels: true,
      curve: "basis",
      padding: 20,
      nodeSpacing: 50,
      rankSpacing: 60,
      useMaxWidth: true
    },
    sequence: {
      useMaxWidth: true
    }
  };
}

let mermaid = null;
let pendingTheme = activeTheme();
let renderQueue = Promise.resolve();

function showError() {
  document.querySelectorAll("[data-diagram]").forEach((node) => {
    node.innerHTML = '<p class="diagram-error">The diagram could not load. Check your network connection and reload the page.</p>';
  });
}

async function renderAll(theme) {
  if (!mermaid) return;
  const palette = palettes[theme] || palettes.light;
  mermaid.initialize(mermaidConfig(palette));

  const nodes = Array.from(document.querySelectorAll("[data-diagram]"));
  for (const node of nodes) {
    const build = diagrams[node.dataset.diagram];
    if (!build) continue;
    node.removeAttribute("data-processed");
    node.setAttribute("aria-busy", "true");
    node.textContent = build(palette);
  }

  try {
    await mermaid.run({ nodes, suppressErrors: true });
  } catch (error) {
    console.error("Mermaid render failed", error);
  } finally {
    nodes.forEach((node) => node.removeAttribute("aria-busy"));
  }
}

function scheduleRender(theme) {
  renderQueue = renderQueue
    .then(() => renderAll(theme))
    .catch((error) => {
      console.error("Mermaid render failed", error);
    });
}

document.addEventListener("course:themechange", (event) => {
  pendingTheme = event.detail && event.detail.theme ? event.detail.theme : activeTheme();
  scheduleRender(pendingTheme);
});

async function init() {
  if (!document.querySelector("[data-diagram]")) return;

  try {
    const module = await import(MERMAID_URL);
    mermaid = module.default;

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    await renderAll(pendingTheme);
  } catch (error) {
    console.error("Mermaid library failed to load", error);
    showError();
  }
}

init();
