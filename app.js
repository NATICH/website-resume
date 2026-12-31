/* ==========================================================================
   Nati Chaitas — Minimal SRE Resume
   Edit RESUME_DATA below to update highlights, roles, skills, or contact.
   ========================================================================== */

const RESUME_DATA = {
  location: "Tel Aviv, IL",
  timezone: "Asia/Jerusalem",
  email: "nati@natich.net",

  highlights: [
    {
      stat: "23+ sites",
      tone: "green",
      title: "Hybrid K8s Production",
      text: "On-prem and cloud Kubernetes running across 23+ sites with near-100% uptime."
    },
    {
      stat: "-40% cost",
      tone: "cyan",
      title: "SaaS → Open Source",
      text: "Replaced third-party SaaS tools with in-house & OSS production stacks."
    },
    {
      stat: "ai / mcp",
      tone: "cyan",
      title: "Self-Service Diagnostics",
      text: "Built MCPs & Skills linked to Confluence KBs for Tier 1/2 k8s clusters."
    },
    {
      stat: "iac + ci/cd",
      tone: "green",
      title: "Full-Lifecycle Automation",
      text: "Ansible k8s playbooks plus Python/Bash Jenkins self-service workflows."
    },
    {
      stat: "100+ hosts",
      tone: "green",
      title: "Data Center & GPU Ops",
      text: "Linux servers, 60+ network devices, Palo Alto NGFW & NVIDIA GPUs."
    },
    {
      stat: "on-call",
      tone: "cyan",
      title: "Incident Escalation Lead",
      text: "Fast SLAs and root-cause fixes across multiple R&D teams."
    }
  ],

  experience: [
    {
      role: "Site Reliability Engineer",
      company: "Paragon",
      location: "Tel Aviv, IL",
      period: "2025 – current",
      status: "Running",
      current: true,
      domains: ["kubernetes", "observability", "automation", "linux", "networking"],
      tags: ["Kubernetes", "Ansible", "Jenkins", "Prometheus", "Grafana", "Elasticsearch", "MCPs"],
      bullets: [
        "Key on-call escalation point resolving production incidents across R&D teams.",
        "Managed on-prem k8s clusters and full-lifecycle Ansible playbooks.",
        "Built Python/Bash Jenkins tools, observability dashboards, and Confluence-backed MCP diagnostics."
      ]
    },
    {
      role: "Site Reliability Engineer",
      company: "Trigo",
      location: "Tel Aviv, IL",
      period: "2023 – 2025",
      status: "Completed",
      current: false,
      domains: ["kubernetes", "observability", "automation", "linux", "networking"],
      tags: ["Kubernetes", "Helm", "Ansible", "Linux", "CI/CD", "OSS Migration"],
      bullets: [
        "Operated hybrid on-prem and cloud Kubernetes across 23+ sites with near-100% uptime.",
        "Cut SaaS spend by 40% replacing third-party tools with open-source solutions.",
        "Troubleshoot complex hardware/software issues in high-pressure environments, delivering fast SLAs and workarounds using advanced observability tools.",
        "Built operational automation and unit-test scripts for Tier 2/3 reliability."
      ]
    },
    {
      role: "Linux SysAdmin Tech Lead",
      company: "Trigo",
      location: "Tel Aviv, IL",
      period: "2021 – 2023",
      status: "Completed",
      current: false,
      domains: ["linux", "networking", "observability"],
      tags: ["Linux", "NVIDIA GPU", "Aruba/HPE", "S3", "Palo Alto NGFW", "vSphere", "GCP"],
      bullets: [
        "Managed 100+ Linux servers, 60+ network devices, and NVIDIA GPU environments.",
        "Administered S3 object storage, Palo Alto NGFW, vSphere, and corporate GCP."
      ]
    },
    {
      role: "IT Technician",
      company: "STMF LTD",
      location: "Ramat Gan, IL",
      period: "2021",
      status: "Completed",
      current: false,
      domains: ["networking", "linux"],
      tags: ["AWS", "Azure", "VPN", "DNS", "BGP", "OSPF"],
      bullets: [
        "Supported global AWS/Azure infrastructure and core networking (VPN, SSL, DNS, BGP, OSPF)."
      ]
    },
    {
      role: "IT Specialist",
      company: "Flight Sorting — IDF",
      location: "Ramat Gan, IL",
      period: "2018 – 2021",
      status: "Completed",
      current: false,
      domains: ["networking", "linux"],
      tags: ["Incident Response", "Troubleshooting"],
      bullets: [
        "Senior specialist delivering rapid incident response and escalated malfunction resolution."
      ]
    }
  ],

  skills: [
    {
      category: "Orchestration & Cloud",
      items: ["Kubernetes", "Docker", "Helm", "Ansible", "GCP", "AWS", "Azure", "vSphere", "S3"]
    },
    {
      category: "Observability",
      items: ["Prometheus", "Grafana", "Loki", "Datadog", "Elasticsearch", "Alerting", "On-Call"]
    },
    {
      category: "Automation & CI/CD",
      items: ["Python", "Bash", "Jenkins", "CI/CD", "Unit Testing", "MCPs & Skills"]
    },
    {
      category: "Linux & Systems",
      items: ["Linux Admin", "Data Center", "NVIDIA GPUs", "Troubleshooting"]
    },
    {
      category: "Networking & Security",
      items: ["TCP/IP", "DNS", "DHCP", "BGP", "OSPF", "VPN", "SSL", "Palo Alto NGFW", "Aruba/HPE"]
    },
    {
      category: "Operations",
      items: ["Incident Mgmt", "SLA Delivery", "RCA", "Cost Optimization"]
    }
  ],

  certifications: [
    { title: "DevOps Engineer", org: "Dev-Ops Expert" },
    { title: "Linux Admin & Management", org: "John-Brace" },
    { title: "IT Technician 1205", org: "IDF" },
    { title: "CCNA & MCSA Equivalent", org: "IDF" }
  ]
};

/* ---------- Utilities ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

let toastTimer;
function showToast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

async function copyEmail(event) {
  const text = RESUME_DATA.email;
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    copied = fallbackCopy(text);
  }

  const btn = event?.currentTarget;
  if (copied) {
    showToast(`Copied ${text}`);
    if (btn) {
      const original = btn.dataset.label || btn.textContent;
      btn.dataset.label = original;
      btn.textContent = "Copied ✓";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    }
  } else {
    showToast(`Email: ${text}`);
  }
}

/* ---------- Theme Toggle ---------- */
function initTheme() {
  const saved = localStorage.getItem("sre-theme");
  const initial = saved === "light" || saved === "dark" ? saved : "dark";
  document.documentElement.setAttribute("data-theme", initial);

  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sre-theme", next);
    showToast(`Theme: ${next}`);
  });
}

/* ---------- Live Clock ---------- */
function initClock() {
  const el = $("#live-clock");
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: RESUME_DATA.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  const tick = () => {
    el.textContent = `IL ${fmt.format(new Date())}`;
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Render Sections ---------- */
function renderHighlights() {
  $("#highlights-grid").innerHTML = RESUME_DATA.highlights
    .map(
      (item) => `
      <article class="highlight-card">
        <span class="highlight-stat ${item.tone === "cyan" ? "cyan" : ""}">${escapeHtml(item.stat)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
      </article>`
    )
    .join("");
}

function renderExperience() {
  $("#experience-list").innerHTML = RESUME_DATA.experience
    .map(
      (exp) => `
      <article
        class="role-card ${exp.current ? "is-current" : ""}"
        data-domains="${escapeHtml(exp.domains.join(" "))}"
      >
        <div class="role-top">
          <div>
            <h3 class="role-title">${escapeHtml(exp.role)}</h3>
            <div class="role-org">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</div>
          </div>
          <div class="role-badges">
            <span class="role-period">${escapeHtml(exp.period)}</span>
            <span class="role-state ${exp.current ? "running" : "completed"}">${escapeHtml(exp.status)}</span>
          </div>
        </div>
        <ul class="role-bullets">
          ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${exp.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  $$("#role-filters .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#role-filters .filter-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;
      $$(".role-card").forEach((card) => {
        const match = filter === "all" || card.dataset.domains.split(" ").includes(filter);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function renderSkillsAndCerts() {
  $("#skills-grid").innerHTML = RESUME_DATA.skills
    .map(
      (group) => `
      <article class="skill-card">
        <h3>${escapeHtml(group.category)}</h3>
        <div class="skill-pills">
          ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  $("#certs-grid").innerHTML = RESUME_DATA.certifications
    .map(
      (cert) => `
      <div class="cert-card">
        <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
        <p class="cert-org">${escapeHtml(cert.org)}</p>
      </div>`
    )
    .join("");
}

/* ---------- Bootstrap ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#footer-year").textContent = String(new Date().getFullYear());
  initTheme();
  initClock();
  renderHighlights();
  renderExperience();
  renderSkillsAndCerts();

  $("#copy-email-hero")?.addEventListener("click", copyEmail);
  $("#copy-email-footer")?.addEventListener("click", copyEmail);
});
