/* ============================================================
   ManthanVerse — Complete Application Logic (script.js)
   Structured with simple beginner-friendly Vanilla JavaScript:
   document.getElementById(), addEventListener(), arrays, and
   localStorage (easy to swap for a MySQL REST API later).
   ============================================================ */

// ============================================================
// 1. STATIC PLATFORM DATA (Replaceable by MySQL SELECT queries)
// ============================================================

const INNOVATION_STAGES = [
  "Idea Generation",
  "AI Assistance",
  "Team Formation",
  "Project Development",
  "Prototype Creation",
  "Challenges & Collaboration",
  "Showcase & Growth",
];

const MODULE_TITLES = {
  dashboard: "Dashboard",
  ideaspark: "IdeaSpark AI",
  prototype: "Prototype Studio",
  skillmatch: "SkillMatch AI",
  projectpilot: "ProjectPilot AI",
  reviewer: "AI Project Reviewer & Showcase AI",
  connect: "Innovation Connect",
  challenges: "Challenges & Community",
};

const COLLABORATORS_DIRECTORY = [
  {
    id: "col-1",
    name: "Riya Verma",
    role: "UI/UX Product Designer",
    category: "Design",
    location: "Bengaluru",
    bio: "Specializes in clean mobile interfaces, interactive prototypes, and user testing workflows.",
    skills: ["UI/UX Design", "Wireframing", "Product Strategy", "Design Systems", "User Research"],
  },
  {
    id: "col-2",
    name: "Kabir Nair",
    role: "Full-Stack Web Developer",
    category: "Engineering",
    location: "Mumbai",
    bio: "Builds fast web apps, REST APIs, and scalable MySQL database backends.",
    skills: ["Web Development", "Frontend Engineering", "Database Design", "API Integration", "Security"],
  },
  {
    id: "col-3",
    name: "Meera Kulkarni",
    role: "Embedded Systems & IoT Engineer",
    category: "Hardware",
    location: "Pune",
    bio: "Designs low-power GPS trackers, sensor arrays, and microcontroller firmware.",
    skills: ["Embedded Systems", "IoT Sensors", "Hardware Prototyping", "GPS Telemetry", "Battery Optimization"],
  },
  {
    id: "col-4",
    name: "Devansh Patel",
    role: "Industrial & Product Designer",
    category: "Hardware",
    location: "Ahmedabad",
    bio: "Turns early hardware sketches into safe, ergonomic enclosures ready for manufacturing.",
    skills: ["Industrial Design", "3D Modeling", "CAD", "Safety Testing", "Hardware Prototyping"],
  },
  {
    id: "col-5",
    name: "Ananya Iyer",
    role: "Data & Applied AI Specialist",
    category: "Engineering",
    location: "Hyderabad",
    bio: "Develops recommendation logic, forecasting models, and analytics dashboards.",
    skills: ["Data Analysis", "AI Modeling", "Python", "Product Strategy", "Evaluation"],
  },
  {
    id: "col-6",
    name: "Siddharth Menon",
    role: "Growth & Go-To-Market Lead",
    category: "Strategy",
    location: "Delhi NCR",
    bio: "Helps early-stage teams validate pricing, craft clear pitches, and reach pilot users.",
    skills: ["Market Research", "Go-To-Market", "Pitching", "Community Building", "Product Strategy"],
  },
  {
    id: "col-7",
    name: "Neha Joshi",
    role: "Mobile App Engineer",
    category: "Engineering",
    location: "Chennai",
    bio: "Builds responsive cross-platform apps with real-time alerts and offline syncing.",
    skills: ["Mobile Apps", "Web Development", "Notifications", "UI/UX Design", "Testing"],
  },
  {
    id: "col-8",
    name: "Rohan Das",
    role: "Sustainability & Energy Architect",
    category: "Strategy",
    location: "Kolkata",
    bio: "Advises clean-tech and architectural concepts on solar yield and material efficiency.",
    skills: ["Sustainability", "Solar Systems", "Architecture", "Visual Direction", "Research"],
  },
  {
    id: "col-9",
    name: "Tara Kapoor",
    role: "Brand & Visual Concept Artist",
    category: "Design",
    location: "Jaipur",
    bio: "Creates atmospheric concept visuals, product storyboards, and pitch deck artwork.",
    skills: ["Visual Direction", "Concept Art", "Brand Design", "Storyboarding", "UI/UX Design"],
  },
];

const CONNECT_DIRECTORY = [
  {
    id: "org-1",
    name: "Aarohan Seed Fund",
    category: "Investors",
    region: "India & Global",
    support: "$25K – $250K Pre-Seed",
    description: "Backs first-time builders creating software, consumer hardware, and education tools.",
  },
  {
    id: "org-2",
    name: "Catalyst Venture Collective",
    category: "Investors",
    region: "Singapore & South Asia",
    support: "$100K – $1M Seed",
    description: "Invests in climate tech, connected devices, and high-trust digital platforms.",
  },
  {
    id: "org-3",
    name: "National Innovation University Hub",
    category: "Universities",
    region: "Bengaluru",
    support: "Faculty Mentorship & Pilot Campus",
    description: "Pairs student and independent teams with campus testbeds and academic reviewers.",
  },
  {
    id: "org-4",
    name: "Deccan Design & Engineering Institute",
    category: "Universities",
    region: "Pune",
    support: "Maker Space & CAD Labs",
    description: "Provides 3D printing, electronics benches, and student testing cohorts.",
  },
  {
    id: "org-5",
    name: "Clean Future Public Grant",
    category: "Government Grants",
    region: "National Program",
    support: "Up to $40K Non-Dilutive",
    description: "Funds solar infrastructure, waste reduction, and civic resilience prototypes.",
  },
  {
    id: "org-6",
    name: "Digital Builders Impact Grant",
    category: "Government Grants",
    region: "National Program",
    support: "Up to $20K Prototype Fund",
    description: "Supports accessible education, child safety, and community health initiatives.",
  },
  {
    id: "org-7",
    name: "Orbit Launch Incubator",
    category: "Incubators",
    region: "Mumbai",
    support: "12-Week Cohort",
    description: "Structured weekly sprints taking working prototypes through first paying pilots.",
  },
  {
    id: "org-8",
    name: "Foundry Studio Accelerator",
    category: "Incubators",
    region: "Remote & Hybrid",
    support: "Mentor Office Hours",
    description: "Connects multidisciplinary teams with product, legal, and fundraising advisors.",
  },
  {
    id: "org-9",
    name: "Applied Robotics & Sensors Lab",
    category: "Research Labs",
    region: "Hyderabad",
    support: "Safety & Firmware Validation",
    description: "Testing lab for wearable trackers, smart toys, and low-energy wireless hardware.",
  },
  {
    id: "org-10",
    name: "Helios Renewable Systems Lab",
    category: "Research Labs",
    region: "Ahmedabad",
    support: "Simulation & Material Testing",
    description: "Specialized research group for solar towers, thermal storage, and urban energy design.",
  },
];

const CHALLENGES_DATA = [
  {
    id: "ch-1",
    title: "Next-Gen Safe & Smart Living",
    host: "ManthanVerse Global",
    deadline: "18 days remaining",
    prize: "$15,000 Prototype Pool",
    description: "Design everyday hardware, safety companions, or home apps that protect families and simplify routines.",
  },
  {
    id: "ch-2",
    title: "Clean Energy & Future Cities",
    host: "Helios Collective",
    deadline: "26 days remaining",
    prize: "$25,000 Pilot Grant",
    description: "Create visual concepts, architectural systems, or trackers that accelerate renewable adoption.",
  },
  {
    id: "ch-3",
    title: "Learning & Productivity Sprint",
    host: "Open Education Alliance",
    deadline: "9 days remaining",
    prize: "$10,000 Creator Award",
    description: "Build working planners, habit companions, or study tools that help learners stay consistent.",
  },
];

const COPILOT_CHECKLIST = [
  { id: "cp-1", label: "Define a clear 1-sentence problem statement in IdeaSpark AI" },
  { id: "cp-2", label: "Build an interactive prototype or concept visual in Prototype Studio" },
  { id: "cp-3", label: "Invite at least one complementary collaborator via SkillMatch AI" },
  { id: "cp-4", label: "Complete your first milestone task inside ProjectPilot AI" },
  { id: "cp-5", label: "Generate and polish your 1-minute showcase pitch" },
  { id: "cp-6", label: "Submit your application to a grant, lab, or incubator" },
];

const BASE_LEADERBOARD = [
  { name: "Ishaan Deshmukh", focus: "Clean Energy", points: 1420 },
  { name: "Zoya Khan", focus: "EdTech Apps", points: 1290 },
  { name: "Arjun Rao", focus: "Hardware & IoT", points: 1185 },
  { name: "Priya Sen", focus: "Health & Wellness", points: 1040 },
  { name: "Vikram Malhotra", focus: "Urban Design", points: 960 },
];

// ============================================================
// 2. LOCAL STORAGE HELPERS (Mirror of future backend API calls)
// ============================================================

const STORAGE_USERS_KEY = "mv_users_v1";
const STORAGE_SESSION_KEY = "mv_session_email_v1";
const STORAGE_DATA_PREFIX = "mv_workspace_v1_";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadUsers() {
  return readJson(STORAGE_USERS_KEY, []);
}

function saveUsers(users) {
  writeJson(STORAGE_USERS_KEY, users);
}

function getEmptyWorkspace() {
  // Fresh users start with 0 projects and clean empty counters
  return {
    projects: [],
    activeProjectId: null,
    invitedIds: [],
    appliedOrgIds: [],
    registeredChallengeIds: [],
    copilotDoneIds: [],
    applications: [],
  };
}

function loadWorkspace(email) {
  return readJson(STORAGE_DATA_PREFIX + email.toLowerCase(), getEmptyWorkspace());
}

function saveWorkspace() {
  if (!appState.currentUser) return;
  writeJson(STORAGE_DATA_PREFIX + appState.currentUser.email.toLowerCase(), appState.workspace);
}

// ============================================================
// 3. GLOBAL APPLICATION STATE
// ============================================================

const appState = {
  currentUser: null,
  workspace: getEmptyWorkspace(),
  activeModule: "dashboard",
  // SkillMatch filters
  skillSearch: "",
  skillCategory: "all",
  skillRanked: false,
  // Innovation Connect filters
  connectSearch: "",
  connectCategory: "all",
  pendingApplyOrg: null,
  // Prototype Studio state
  protoModeOverride: "auto",
  protoFrame: "desktop",
  protoVisualTheme: "cosmic",
  protoCurrentPrompt: "",
  protoCurrentMode: "app",
  protoAppItems: { promptKey: "", rows: [] },
  protoAppFilter: "all",
  protoSimState: {
    zoneSafe: true,
    battery: 94,
    batterySaver: false,
    signal: "Strong (98%)",
    location: "Park Entrance · 12m North",
    pingPulse: 0,
    logs: ["Device connected and monitoring safely."],
  },
  // Reviewer pitch state
  latestPitch: "",
};

// ============================================================
// 4. UTILITY FUNCTIONS
// ============================================================

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

function getActiveProject() {
  if (!appState.workspace.projects.length) return null;
  const found = appState.workspace.projects.find((p) => p.id === appState.workspace.activeProjectId);
  return found || appState.workspace.projects[0];
}

function titleCase(str) {
  const smallWords = new Set(["a", "an", "the", "of", "for", "and", "to", "in", "on", "with", "that", "by"]);
  return str
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index > 0 && smallWords.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function extractCleanTitle(rawPrompt) {
  // Remove common filler prefixes so proposals get crisp, authentic titles
  let cleaned = rawPrompt
    .trim()
    .replace(/^(build|create|make|design|generate|develop|invent|draw|paint|render|show)\s+(me\s+)?(an?\s+)?(image\s+of\s+|picture\s+of\s+|photo\s+of\s+|app\s+for\s+|tool\s+for\s+|concept\s+of\s+)?/i, "")
    .replace(/[.!?]+$/, "");

  const words = cleaned.split(/\s+/).filter(Boolean).slice(0, 7);
  if (!words.length) return "Untitled Innovation Concept";
  return titleCase(words.join(" "));
}

function detectPrototypeMode(prompt) {
  const text = (prompt || "").toLowerCase();

  // Check explicit visual/image/architecture keywords first
  const visualRegex =
    /\b(image|photo|picture|draw|drawing|paint|render|illustration|poster|logo|artwork|scene|concept art|solar tower|tower|building|skyscraper|architecture|skyline|city|park|garden|bridge|pavilion|house|interior|landscape|museum|stadium|station|spacecraft|lighthouse)\b/;
  if (visualRegex.test(text)) {
    return "visual";
  }

  // Check physical product / toy / hardware / gadget keywords
  const hardwareRegex =
    /\b(toy|track|tracker|tracking|gps|kid|kids|child|children|wearable|watch|smartwatch|band|bracelet|collar|device|gadget|sensor|robot|drone|helmet|glasses|bottle|shoe|hardware|lock|camera|alarm|monitor|cane|bike|lamp|pod|box|machine|speaker|purifier|beacon|kit|physical)\b/;
  if (hardwareRegex.test(text)) {
    return "hardware";
  }

  return "app";
}

function getProjectCompletionPct(project) {
  if (!project || !project.tasks || project.tasks.length === 0) return 0;
  const doneCount = project.tasks.filter((t) => t.status === "done").length;
  return Math.round((doneCount / project.tasks.length) * 100);
}

function syncProjectCompletionStatus(project) {
  if (!project) return;
  const pct = getProjectCompletionPct(project);
  if (project.tasks && project.tasks.length > 0 && pct === 100) {
    project.status = "completed";
    project.stage = Math.max(project.stage, 6);
  } else {
    project.status = "in_progress";
  }
}

// ============================================================
// 5. AMBIENT STARFIELD BACKGROUND
// ============================================================

function initStarfield() {
  const canvas = document.getElementById("starfieldCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const stars = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 85; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 0.14 + 0.03,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${s.alpha})`;
      ctx.fill();
      if (!reducedMotion) {
        s.y -= s.speed;
        if (s.y < -4) {
          s.y = canvas.height + 4;
          s.x = Math.random() * canvas.width;
        }
      }
    }
    if (!reducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  draw();
}

// ============================================================
// 6. VIEW SWITCHING (Landing Page <-> Workspace <-> Modules)
// ============================================================

function showLandingView() {
  document.getElementById("landingView").hidden = false;
  document.getElementById("workspaceView").hidden = true;
}

function showWorkspaceView() {
  document.getElementById("landingView").hidden = true;
  document.getElementById("workspaceView").hidden = false;
  updateSidebarUserUI();
  switchModule("dashboard");
}

function updateSidebarUserUI() {
  if (!appState.currentUser) return;
  const name = appState.currentUser.name || "Creator";
  document.getElementById("sidebarUserName").textContent = name;
  document.getElementById("sidebarUserInterest").textContent = appState.currentUser.interest || "Innovation";
  document.getElementById("sidebarUserAvatar").textContent = name.charAt(0).toUpperCase();
  document.getElementById("dashboardGreeting").textContent = `Welcome back, ${name.split(" ")[0]}`;
}

function renderActiveProjectSelector() {
  const wrap = document.getElementById("activeProjectWrap");
  const select = document.getElementById("activeProjectSelect");
  const projects = appState.workspace.projects;

  if (!projects.length) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  select.innerHTML = projects
    .map(
      (p) =>
        `<option value="${escapeHtml(p.id)}" ${p.id === getActiveProject().id ? "selected" : ""}>${escapeHtml(
          p.title
        )}</option>`
    )
    .join("");
}

function switchModule(moduleName) {
  appState.activeModule = moduleName;

  // Update sidebar active highlight
  document.querySelectorAll(".sidebar-link[data-module]").forEach((btn) => {
    const isRevival = btn.id === "sidebarRevivalBtn";
    btn.classList.toggle("active", !isRevival && btn.dataset.module === moduleName);
  });

  // Show active panel
  document.querySelectorAll(".module-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `module-${moduleName}`);
  });

  document.getElementById("activeModuleTitle").textContent = MODULE_TITLES[moduleName] || "Dashboard";
  renderActiveProjectSelector();

  // Close mobile sidebar drawer after selecting
  closeMobileSidebar();

  // Re-render module content fresh every time it opens
  if (moduleName === "dashboard") renderDashboard();
  if (moduleName === "prototype") openPrototypeModule();
  if (moduleName === "skillmatch") renderSkillMatch();
  if (moduleName === "projectpilot") renderProjectPilot();
  if (moduleName === "reviewer") renderReviewer();
  if (moduleName === "connect") renderConnectDirectory();
  if (moduleName === "challenges") renderChallengesModule();
}

function openMobileSidebar() {
  document.getElementById("workspaceSidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").hidden = false;
}

function closeMobileSidebar() {
  document.getElementById("workspaceSidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").hidden = true;
}

// ============================================================
// 7. AUTHENTICATION MODAL (Log In / Sign Up)
// ============================================================

function openAuthModal(defaultTab = "login") {
  document.getElementById("authModal").hidden = false;
  switchAuthTab(defaultTab);
}

function closeAuthModal() {
  document.getElementById("authModal").hidden = true;
  document.getElementById("loginError").hidden = true;
  document.getElementById("signupError").hidden = true;
}

function switchAuthTab(tab) {
  const isLogin = tab === "login";
  document.getElementById("tabLoginBtn").classList.toggle("active", isLogin);
  document.getElementById("tabSignupBtn").classList.toggle("active", !isLogin);
  document.getElementById("tabLoginBtn").setAttribute("aria-selected", String(isLogin));
  document.getElementById("tabSignupBtn").setAttribute("aria-selected", String(!isLogin));
  document.getElementById("loginForm").hidden = !isLogin;
  document.getElementById("signupForm").hidden = isLogin;
  document.getElementById("authModalTitle").textContent = isLogin
    ? "Access Your Workspace"
    : "Create Your Workspace";
}

function handleSignup(event) {
  event.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const interest = document.getElementById("signupInterest").value;
  const errEl = document.getElementById("signupError");

  if (!name || !email || password.length < 6) {
    errEl.textContent = "Please complete all fields (password must be at least 6 characters).";
    errEl.hidden = false;
    return;
  }

  const users = loadUsers();
  if (users.some((u) => u.email.toLowerCase() === email)) {
    errEl.textContent = "An account with this email already exists. Please log in instead.";
    errEl.hidden = false;
    return;
  }

  const newUser = { name, email, password, interest, createdAt: Date.now() };
  users.push(newUser);
  saveUsers(users);

  // Save clean empty personal workspace for new user
  appState.currentUser = newUser;
  appState.workspace = getEmptyWorkspace();
  localStorage.setItem(STORAGE_SESSION_KEY, email);
  saveWorkspace();

  closeAuthModal();
  event.target.reset();
  showWorkspaceView();
  showToast(`Welcome to ManthanVerse, ${name.split(" ")[0]}.`);
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginError");

  const users = loadUsers();
  const found = users.find((u) => u.email.toLowerCase() === email && u.password === password);

  if (!found) {
    errEl.textContent = "We could not find an account matching that email and password.";
    errEl.hidden = false;
    return;
  }

  appState.currentUser = found;
  appState.workspace = loadWorkspace(found.email);
  localStorage.setItem(STORAGE_SESSION_KEY, found.email);

  closeAuthModal();
  event.target.reset();
  showWorkspaceView();
  showToast(`Signed in as ${found.name}.`);
}

function handleLogout() {
  localStorage.removeItem(STORAGE_SESSION_KEY);
  appState.currentUser = null;
  appState.workspace = getEmptyWorkspace();
  showLandingView();
  showToast("You have been logged out.");
}

// ============================================================
// 8. MODULE 1: DASHBOARD & CONDITIONAL PROJECT REVIVAL AI
// ============================================================

function renderDashboard() {
  const projects = appState.workspace.projects;
  const activeProject = getActiveProject();

  // Compute live counters strictly from real user state
  let completedCount = 0;
  let inProgressCount = 0;
  let totalTasksDone = 0;

  for (const p of projects) {
    syncProjectCompletionStatus(p);
    if (p.status === "completed") completedCount++;
    else inProgressCount++;
    totalTasksDone += (p.tasks || []).filter((t) => t.status === "done").length;
  }

  document.getElementById("statCompleted").textContent = completedCount;
  document.getElementById("statInProgress").textContent = inProgressCount;
  document.getElementById("statTasksDone").textContent = totalTasksDone;
  document.getElementById("statInvites").textContent = appState.workspace.invitedIds.length;
  document.getElementById("projectsCountLabel").textContent =
    projects.length === 1 ? "1 saved project" : `${projects.length} saved projects`;

  // Render 7-stage progress tracker
  const stageList = document.getElementById("stageTrackerList");
  const advanceBtn = document.getElementById("advanceStageBtn");
  const currentStage = activeProject ? activeProject.stage || 0 : -1;

  if (activeProject) {
    document.getElementById("stageTrackerSubtitle").textContent = `Tracking: ${activeProject.title} — Stage ${
      currentStage + 1
    } of 7 (${INNOVATION_STAGES[currentStage]})`;
    advanceBtn.hidden = currentStage >= 6;
  } else {
    document.getElementById("stageTrackerSubtitle").textContent =
      "Create your first idea to activate the live 7-stage innovation journey.";
    advanceBtn.hidden = true;
  }

  stageList.innerHTML = INNOVATION_STAGES.map((label, idx) => {
    let cls = "stage-step";
    if (activeProject && idx < currentStage) cls += " done";
    else if (activeProject && idx === currentStage) cls += " current";
    return `
      <div class="${cls}">
        <span class="step-num">0${idx + 1}</span>
        <strong>${escapeHtml(label)}</strong>
      </div>
    `;
  }).join("");

  // Conditional Project Revival AI: ONLY visible once user has 2 or more projects
  const revivalCard = document.getElementById("projectRevivalCard");
  const revivalSidebarBtn = document.getElementById("sidebarRevivalBtn");
  const unfinishedProjects = projects.filter((p) => p.status !== "completed");
  const showRevival = projects.length >= 2 && unfinishedProjects.length > 0;

  revivalCard.hidden = !showRevival;
  revivalSidebarBtn.hidden = projects.length < 2;

  if (showRevival) {
    const revivalList = document.getElementById("revivalSuggestionsList");
    revivalList.innerHTML = unfinishedProjects
      .slice(0, 3)
      .map((p) => {
        const pct = getProjectCompletionPct(p);
        const suggestion = !p.hasPrototype
          ? "Generate a working concept inside Prototype Studio to test core flow quickly."
          : (p.tasks || []).length === 0
          ? "Generate a focused milestone roadmap in ProjectPilot AI to break this into quick wins."
          : `You are ${pct}% through milestones — complete the next open task to keep momentum.`;
        return `
          <div class="revival-item">
            <div>
              <h4>${escapeHtml(p.title)}</h4>
              <p>${escapeHtml(suggestion)}</p>
            </div>
            <div class="revival-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-revive-proto="${escapeHtml(p.id)}">
                Open Prototype
              </button>
              <button type="button" class="btn btn-primary btn-sm" data-revive-pilot="${escapeHtml(p.id)}">
                Resume Tasks
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    revivalList.querySelectorAll("[data-revive-proto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.workspace.activeProjectId = btn.dataset.reviveProto;
        saveWorkspace();
        switchModule("prototype");
      });
    });

    revivalList.querySelectorAll("[data-revive-pilot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.workspace.activeProjectId = btn.dataset.revivePilot;
        saveWorkspace();
        switchModule("projectpilot");
      });
    });
  }

  // Projects list or clean empty state
  const container = document.getElementById("dashboardProjectsContainer");
  if (!projects.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>Your workspace is ready for its first idea</h4>
        <p>Start with any plain-English thought in IdeaSpark AI. Your proposal, prototype, collaborators, and milestones will all sync right here.</p>
        <button type="button" class="btn btn-primary btn-lg" id="emptyCreateIdeaBtn">Create Your First Idea</button>
      </div>
    `;
    document.getElementById("emptyCreateIdeaBtn").addEventListener("click", () => switchModule("ideaspark"));
    return;
  }

  container.innerHTML = `
    <div class="project-list-grid">
      ${projects
        .map((p) => {
          const pct = getProjectCompletionPct(p);
          const isCurrent = activeProject && p.id === activeProject.id;
          const statusLabel = p.status === "completed" ? "Completed" : `In Progress (${pct}%)`;
          return `
            <article class="project-row-card ${isCurrent ? "is-active" : ""}">
              <div class="project-meta-line">
                <span>${escapeHtml(p.categoryLabel)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(statusLabel)}</span>
                <span aria-hidden="true">·</span>
                <span>Stage ${p.stage + 1}/7</span>
              </div>
              <h4>${escapeHtml(p.title)}</h4>
              <p>${escapeHtml(p.problemStatement)}</p>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${pct}%"></div>
              </div>
              <div class="project-row-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-open-proto="${escapeHtml(p.id)}">
                  Prototype
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-open-pilot="${escapeHtml(p.id)}">
                  Tasks
                </button>
                <button type="button" class="btn btn-danger-ghost btn-sm" data-delete-project="${escapeHtml(p.id)}">
                  Remove
                </button>
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;

  container.querySelectorAll("[data-open-proto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.workspace.activeProjectId = btn.dataset.openProto;
      saveWorkspace();
      switchModule("prototype");
    });
  });

  container.querySelectorAll("[data-open-pilot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.workspace.activeProjectId = btn.dataset.openPilot;
      saveWorkspace();
      switchModule("projectpilot");
    });
  });

  container.querySelectorAll("[data-delete-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.deleteProject;
      appState.workspace.projects = appState.workspace.projects.filter((p) => p.id !== id);
      if (appState.workspace.activeProjectId === id) {
        appState.workspace.activeProjectId = appState.workspace.projects[0]?.id || null;
      }
      saveWorkspace();
      renderActiveProjectSelector();
      renderDashboard();
      showToast("Project removed from workspace.");
    });
  });
}

// ============================================================
// 9. MODULE 2: IDEASPARK AI (Open-Ended Proposal Builder)
// ============================================================

function buildSmartProposal(rawPrompt) {
  const title = extractCleanTitle(rawPrompt);
  const mode = detectPrototypeMode(rawPrompt);
  const lower = rawPrompt.toLowerCase();

  let categoryLabel = "Digital Product";
  let problemStatement = `People working around "${title}" often rely on scattered notes and disconnected manual steps, making it slow to stay consistent or test outcomes early.`;
  let proposedSolution = `${title} brings planning, tracking, and clear visual feedback into a single intuitive experience tailored to everyday users.`;
  let features = [
    `Guided workspace centered directly on ${title.toLowerCase()} priorities`,
    "Real-time progress tracking with clear status indicators and reminders",
    "Shareable overview export so collaborators and mentors stay aligned",
  ];
  let requiredSkills = ["UI/UX Design", "Web Development", "Product Strategy", "User Research"];
  let roadmap = [
    "Validate the core user problem with 5 quick interviews",
    "Build a clickable prototype inside Prototype Studio",
    "Invite matched collaborators to complete the initial release",
    "Review readiness and share a 1-minute showcase pitch",
  ];

  if (mode === "hardware") {
    categoryLabel = "Hardware & Smart Product";
    problemStatement = `Existing physical solutions for "${title}" are frequently bulky, hard to monitor remotely, or lack real-time alerts when users need reassurance most.`;
    proposedSolution = `A compact, durable connected product concept for ${title} pairing intuitive physical cues with live telemetry, safe-zone alerts, and efficient battery management.`;
    features = [
      "Compact ergonomic enclosure with clear status lighting and safe materials",
      "Real-time sensor monitoring with instant mobile alert pings",
      "Power-saving mode designed for reliable multi-day field use",
    ];
    requiredSkills = ["Embedded Systems", "IoT Sensors", "Hardware Prototyping", "Industrial Design", "Mobile Apps"];
    roadmap = [
      "Sketch enclosure dimensions and select core sensor modules",
      "Simulate live alerts and controls inside Prototype Studio",
      "Assemble an initial benchtop breadboard prototype",
      "Test battery runtime, durability, and user safety checklist",
    ];
  } else if (mode === "visual") {
    categoryLabel = "Visual & Concept Design";
    problemStatement = `Communicating the scale, atmosphere, and intent of "${title}" through plain text alone makes it difficult for stakeholders and teams to share the same vision.`;
    proposedSolution = `A structured visual design concept for ${title} uniting lighting studies, spatial composition, and themed concept renderings (Cosmic, Daylight, and Blueprint).`;
    features = [
      "Multi-theme concept artboard comparing Cosmic, Daylight, and Blueprint styles",
      "High-contrast silhouette and layout framing ready for presentations",
      "Exportable PNG concept asset for decks, reviews, and partner outreach",
    ];
    requiredSkills = ["Visual Direction", "Concept Art", "Architecture", "Brand Design", "Sustainability"];
    roadmap = [
      "Define core mood, setting, and functional design constraints",
      "Generate multi-theme visuals inside Prototype Studio",
      "Gather feedback from design mentors and domain specialists",
      "Package final visual boards into a 1-minute showcase pitch",
    ];
  } else if (/\b(study|student|exam|course|learn|homework|revision)\b/.test(lower)) {
    categoryLabel = "Education & Productivity";
    problemStatement = `Learners trying to manage "${title}" struggle to balance urgent deadlines, active practice, and consistent daily review without burning out.`;
    proposedSolution = `${title} structures each day into prioritized, bite-sized sessions with live progress tracking and gentle review checkpoints.`;
    features = [
      "Priority-ranked daily schedule separating core revision from light review",
      "Interactive completion tracker that visualizes daily momentum",
      "Quick custom session builder to adapt plans before exams",
    ];
    requiredSkills = ["UI/UX Design", "Web Development", "Product Strategy", "Community Building"];
  } else if (/\b(book|booking|appointment|reserve|salon|clinic|doctor|hotel|table|slot|schedule)\b/.test(lower)) {
    categoryLabel = "Booking & Scheduling App";
    problemStatement = `Coordinating availability for "${title}" through messages and calls creates double bookings, missed confirmations, and unnecessary waiting.`;
    proposedSolution = `${title} replaces back-and-forth messaging with live slot selection, instant booking confirmation, and clear schedule tracking.`;
    features = [
      "Real-time availability grid with one-click booking and cancellation",
      "Clear duration, specialist, and status details per time slot",
      "Fast custom slot creation for operators and organizers",
    ];
    requiredSkills = ["Web Development", "Database Design", "UI/UX Design", "Mobile Apps", "API Integration"];
  } else if (/\b(budget|expense|finance|money|save|saving|wallet|invoice|spending|cost)\b/.test(lower)) {
    categoryLabel = "Finance & Tracker";
    problemStatement = `Tracking "${title}" manually across receipts and scattered spreadsheets hides small leaks and makes monthly planning stressful.`;
    proposedSolution = `${title} gives users a clean live ledger with instant category totals, target checks, and effortless entry logging.`;
    features = [
      "Live running total that updates immediately with each logged item",
      "Clear category and status filtering to spot high-cost areas quickly",
      "Simple quick-entry form for daily expense and savings tracking",
    ];
    requiredSkills = ["Web Development", "Data Analysis", "UI/UX Design", "Security", "Database Design"];
  } else if (/\b(workout|fitness|gym|health|diet|meal|nutrition|water|habit|sleep|wellness)\b/.test(lower)) {
    categoryLabel = "Health & Wellness";
    problemStatement = `Maintaining healthy routines around "${title}" often fades after the first week when plans feel rigid or progress is hard to see.`;
    proposedSolution = `${title} delivers an approachable daily checklist with realistic targets, instant check-offs, and visible completion progress.`;
    features = [
      "Focused daily routine rows tailored to intensity and timing",
      "Visual progress bar rewarding consistent completion",
      "Flexible custom item creation so habits grow naturally",
    ];
    requiredSkills = ["UI/UX Design", "Mobile Apps", "Data Analysis", "Product Strategy", "User Research"];
  }

  return {
    id: "proj-" + Date.now(),
    title,
    rawPrompt: rawPrompt.trim(),
    categoryLabel,
    prototypeMode: mode,
    problemStatement,
    proposedSolution,
    features,
    requiredSkills,
    roadmap,
    stage: 1, // Moves into AI Assistance once structured
    status: "in_progress",
    hasPrototype: false,
    tasks: [],
    createdAt: Date.now(),
  };
}

function handleIdeaSparkSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("ideaPromptInput");
  const errorEl = document.getElementById("ideaFormError");
  const raw = input.value.trim();

  if (raw.length < 5) {
    errorEl.textContent = "Please write a short sentence describing your idea so we can build a strong proposal.";
    errorEl.hidden = false;
    return;
  }

  errorEl.hidden = true;
  const project = buildSmartProposal(raw);

  // Save directly to user's workspace and make it active
  appState.workspace.projects.unshift(project);
  appState.workspace.activeProjectId = project.id;
  saveWorkspace();
  renderActiveProjectSelector();

  // Display structured proposal card
  const out = document.getElementById("proposalResultWrap");
  out.hidden = false;
  out.innerHTML = `
    <div class="glass-panel">
      <div class="proposal-header">
        <div>
          <p class="section-kicker">${escapeHtml(project.categoryLabel)} · Saved to Workspace</p>
          <h3 class="panel-heading">${escapeHtml(project.title)}</h3>
        </div>
      </div>

      <div class="proposal-grid">
        <div class="proposal-block">
          <h4>Problem Statement</h4>
          <p>${escapeHtml(project.problemStatement)}</p>
        </div>
        <div class="proposal-block">
          <h4>Proposed Solution</h4>
          <p>${escapeHtml(project.proposedSolution)}</p>
        </div>
        <div class="proposal-block">
          <h4>3 Key Features</h4>
          <ul>
            ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
        </div>
        <div class="proposal-block">
          <h4>Required Skills</h4>
          <p>${project.requiredSkills.map((s) => escapeHtml(s)).join(" · ")}</p>
          <h4 style="margin-top: 14px;">Development Roadmap</h4>
          <ol>
            ${project.roadmap.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
          </ol>
        </div>
      </div>

      <div class="proposal-cta-row">
        <button type="button" class="btn btn-primary" id="proposalOpenProtoBtn">Open in Prototype Studio</button>
        <button type="button" class="btn btn-secondary" id="proposalFindTeamBtn">Find Teammates</button>
        <button type="button" class="btn btn-ghost" id="proposalGenTasksBtn">Open ProjectPilot AI</button>
      </div>
    </div>
  `;

  document.getElementById("proposalOpenProtoBtn").addEventListener("click", () => switchModule("prototype"));
  document.getElementById("proposalFindTeamBtn").addEventListener("click", () => {
    appState.skillRanked = true;
    switchModule("skillmatch");
  });
  document.getElementById("proposalGenTasksBtn").addEventListener("click", () => switchModule("projectpilot"));

  input.value = "";
  showToast(`Proposal created and saved: ${project.title}`);
}

// ============================================================
// 10. MODULE 3: PROTOTYPE STUDIO (Modes A, B, and C)
// ============================================================

function openPrototypeModule() {
  const input = document.getElementById("prototypePromptInput");
  const active = getActiveProject();

  if (active && (!appState.protoCurrentPrompt || appState.protoCurrentPrompt !== active.rawPrompt)) {
    input.value = active.rawPrompt;
    generatePrototypeFromPrompt(active.rawPrompt);
  } else if (!input.value.trim() && !active) {
    renderPrototypeEmptyState();
  } else {
    generatePrototypeFromPrompt(input.value.trim());
  }
}

function renderPrototypeEmptyState() {
  document.getElementById("prototypeFrameTitle").textContent = "Prototype Preview";
  document.getElementById("prototypeModeLabel").textContent = "Ready";
  document.getElementById("prototypeCanvasMount").innerHTML = `
    <div class="empty-state">
      <h4>Enter any idea prompt above to generate a live preview</h4>
      <p>Prototype Studio automatically switches between a physical product simulator, a themed visual concept studio, or an interactive working app matched to your topic.</p>
    </div>
  `;
}

function generatePrototypeFromPrompt(prompt) {
  const cleanPrompt = prompt.trim();
  if (!cleanPrompt) {
    renderPrototypeEmptyState();
    return;
  }

  appState.protoCurrentPrompt = cleanPrompt;
  const detected = detectPrototypeMode(cleanPrompt);
  const mode = appState.protoModeOverride === "auto" ? detected : appState.protoModeOverride;
  appState.protoCurrentMode = mode;

  // Track prototype readiness on active project
  const active = getActiveProject();
  if (active) {
    active.hasPrototype = true;
    active.stage = Math.max(active.stage, 4);
    saveWorkspace();
  }

  const title = extractCleanTitle(cleanPrompt);
  document.getElementById("prototypeFrameTitle").textContent = title;

  if (mode === "hardware") {
    document.getElementById("prototypeModeLabel").textContent = "Product Concept & Simulator";
    renderHardwarePrototype(cleanPrompt, title);
  } else if (mode === "visual") {
    document.getElementById("prototypeModeLabel").textContent = "Concept Visual Studio";
    renderVisualStudioPrototype(cleanPrompt, title);
  } else {
    document.getElementById("prototypeModeLabel").textContent = "Interactive Working App";
    renderAppPrototype(cleanPrompt, title);
  }
}

/* ---------- MODE A: Physical Products, Toys, Hardware & Gadgets ---------- */

function drawHardwareConceptCanvas(canvas, prompt, title, simState) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const lower = prompt.toLowerCase();
  const isToyOrKid = /\b(toy|kid|kids|child|children|plush|buddy|pet)\b/.test(lower);
  const isWatch = /\b(watch|band|bracelet|wrist|wearable)\b/.test(lower);

  ctx.clearRect(0, 0, w, h);

  // Studio cosmic gradient background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0B1021");
  bg.addColorStop(0.55, "#1E1449");
  bg.addColorStop(1, "#4A124E");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle blueprint grid
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const cx = w * 0.46;
  const cy = h * 0.52;

  // Radar / Signal concentric rings
  const ringColor = simState.zoneSafe ? "56, 189, 248" : "251, 113, 133";
  for (let i = 1; i <= 4; i++) {
    const r = 68 + i * 32 + (simState.pingPulse ? (i % 2) * 8 : 0);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${ringColor}, ${0.42 - i * 0.08})`;
    ctx.lineWidth = i === 1 ? 2.2 : 1.4;
    ctx.stroke();
  }

  // Soft floor reflection shadow
  const shadow = ctx.createRadialGradient(cx, cy + 115, 10, cx, cy + 115, 115);
  shadow.addColorStop(0, "rgba(0,0,0,0.55)");
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 115, 115, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw tailored physical enclosure
  if (isWatch) {
    // Strap
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(cx - 34, cy - 135, 68, 270);
    // Bezel
    const bodyGrad = ctx.createLinearGradient(cx - 68, cy - 78, cx + 68, cy + 78);
    bodyGrad.addColorStop(0, "#E2E8F0");
    bodyGrad.addColorStop(0.5, "#94A3B8");
    bodyGrad.addColorStop(1, "#334155");
    ctx.fillStyle = bodyGrad;
    roundRect(ctx, cx - 68, cy - 76, 136, 152, 34);
    ctx.fill();
    // Screen
    ctx.fillStyle = "#0F172A";
    roundRect(ctx, cx - 54, cy - 62, 108, 124, 24);
    ctx.fill();
    // Glow ring
    ctx.beginPath();
    ctx.arc(cx, cy - 4, 28, 0, Math.PI * 2);
    ctx.strokeStyle = simState.zoneSafe ? "#38BDF8" : "#FB7185";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#F8FAFC";
    ctx.font = "600 13px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(simState.zoneSafe ? "SAFE" : "ALERT", cx, cy + 1);
  } else {
    // Friendly companion toy / smart sensor pod body
    // Top antenna beacon
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 82);
    ctx.lineTo(cx, cy - 122);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy - 126, 13, 0, Math.PI * 2);
    ctx.fillStyle = simState.zoneSafe ? "#38BDF8" : "#FB7185";
    ctx.shadowColor = simState.zoneSafe ? "#38BDF8" : "#FB7185";
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Ears / side grip bumpers for toy/companion feel
    if (isToyOrKid) {
      ctx.fillStyle = "#C026D3";
      ctx.beginPath();
      ctx.arc(cx - 64, cy - 60, 26, 0, Math.PI * 2);
      ctx.arc(cx + 64, cy - 60, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main sculpted shell
    const shell = ctx.createRadialGradient(cx - 28, cy - 36, 12, cx, cy, 108);
    shell.addColorStop(0, "#F9A8D4");
    shell.addColorStop(0.45, "#C026D3");
    shell.addColorStop(1, "#4C1D95");
    ctx.fillStyle = shell;
    roundRect(ctx, cx - 84, cy - 84, 168, 168, isToyOrKid ? 64 : 38);
    ctx.fill();

    // Inner glass visor
    ctx.fillStyle = "#0B1021";
    roundRect(ctx, cx - 58, cy - 42, 116, 74, 24);
    ctx.fill();

    // Friendly indicator eyes / sensor core
    ctx.fillStyle = simState.zoneSafe ? "#38BDF8" : "#FB7185";
    ctx.beginPath();
    ctx.arc(cx - 24, cy - 8, 9, 0, Math.PI * 2);
    ctx.arc(cx + 24, cy - 8, 9, 0, Math.PI * 2);
    ctx.fill();

    // Warm LED arc / status smile
    ctx.strokeStyle = simState.zoneSafe ? "#34D399" : "#FB7185";
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (simState.zoneSafe) {
      ctx.arc(cx, cy + 2, 18, 0.2 * Math.PI, 0.8 * Math.PI);
    } else {
      ctx.arc(cx, cy + 20, 18, 1.2 * Math.PI, 1.8 * Math.PI);
    }
    ctx.stroke();

    // Bottom charging dock / speaker grille
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * 12, cy + 56, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Crisp callout annotations
  const annotations = [
    { label: "Beacon Antenna", x1: cx + 10, y1: cy - 122, x2: w - 165, y2: 72 },
    { label: "Sensor Visor", x1: cx + 56, y1: cy - 12, x2: w - 165, y2: 185 },
    { label: simState.batterySaver ? "Eco Power Core" : "Li-Ion Core", x1: cx + 54, y1: cy + 56, x2: w - 165, y2: 300 },
  ];

  ctx.textAlign = "left";
  ctx.font = "600 13px DM Sans, sans-serif";
  for (const note of annotations) {
    ctx.strokeStyle = "rgba(248, 250, 252, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(note.x1, note.y1);
    ctx.lineTo(note.x2 - 8, note.y2);
    ctx.stroke();

    ctx.fillStyle = "#F472B6";
    ctx.beginPath();
    ctx.arc(note.x1, note.y1, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#F8FAFC";
    ctx.fillText(note.label, note.x2, note.y2 + 4);
  }

  // Title caption at top-left
  ctx.fillStyle = "rgba(248, 250, 252, 0.92)";
  ctx.font = "700 17px Plus Jakarta Sans, sans-serif";
  ctx.fillText(title, 24, 34);
  ctx.fillStyle = simState.zoneSafe ? "#34D399" : "#FB7185";
  ctx.font = "600 12px JetBrains Mono, monospace";
  ctx.fillText(simState.zoneSafe ? "STATUS: SAFE ZONE" : "STATUS: ZONE ALERT", 24, 54);
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function renderHardwarePrototype(prompt, title) {
  const s = appState.protoSimState;
  const mount = document.getElementById("prototypeCanvasMount");

  mount.innerHTML = `
    <div class="hardware-split">
      <div class="concept-canvas-box">
        <canvas id="hardwareConceptCanvas" class="concept-canvas" width="640" height="400"></canvas>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <span style="font-size:0.82rem; color:var(--text-muted);">Custom Illustrated Product Concept</span>
          <button type="button" id="downloadConceptBtn" class="btn btn-secondary btn-sm">
            Download Concept Visual
          </button>
        </div>
      </div>

      <div class="simulator-panel">
        <div>
          <h4 class="card-title">Interactive Live Simulator</h4>
          <p class="card-subtitle">Test live responses for ${escapeHtml(title)}.</p>
        </div>

        <div class="sim-metrics-grid">
          <div class="sim-metric">
            <span>Zone Status</span>
            <strong id="simZoneVal" style="color:${s.zoneSafe ? "var(--accent-emerald)" : "var(--accent-rose-alert)"}">
              ${s.zoneSafe ? "Safe" : "Alert"}
            </strong>
          </div>
          <div class="sim-metric">
            <span>Battery Level</span>
            <strong id="simBatteryVal">${s.battery}%</strong>
          </div>
          <div class="sim-metric">
            <span>Signal Link</span>
            <strong id="simSignalVal">${escapeHtml(s.signal)}</strong>
          </div>
          <div class="sim-metric">
            <span>Last Position</span>
            <strong id="simLocVal">${escapeHtml(s.location)}</strong>
          </div>
        </div>

        <div class="sim-actions">
          <button type="button" class="btn btn-primary btn-sm" id="simPingBtn">Ping Live Location</button>
          <button type="button" class="btn btn-secondary btn-sm" id="simAlertBtn">Test Safe-Zone Alert</button>
          <button type="button" class="btn btn-ghost btn-sm" id="simChimeBtn">Sound Locator Chime</button>
          <button type="button" class="btn btn-ghost btn-sm" id="simEcoBtn">
            ${s.batterySaver ? "Disable Battery Saver" : "Toggle Battery Saver"}
          </button>
        </div>

        <div class="sim-log" id="simLogBox">
          ${s.logs.map((entry) => `<div>› ${escapeHtml(entry)}</div>`).join("")}
        </div>
      </div>
    </div>
  `;

  const canvas = document.getElementById("hardwareConceptCanvas");
  drawHardwareConceptCanvas(canvas, prompt, title, s);

  function addLog(msg) {
    const stamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    s.logs.unshift(`[${stamp}] ${msg}`);
    s.logs = s.logs.slice(0, 6);
    renderHardwarePrototype(prompt, title);
  }

  document.getElementById("simPingBtn").addEventListener("click", () => {
    const spots = [
      "Playground East · 8m",
      "Main Gate · 14m",
      "Community Garden · 21m",
      "Library Courtyard · 5m",
    ];
    s.location = spots[Math.floor(Math.random() * spots.length)];
    s.pingPulse = 1 - s.pingPulse;
    s.battery = Math.max(12, s.battery - 1);
    s.signal = "Strong (99%)";
    addLog(`Location ping received: ${s.location}.`);
  });

  document.getElementById("simAlertBtn").addEventListener("click", () => {
    s.zoneSafe = !s.zoneSafe;
    s.pingPulse = 1 - s.pingPulse;
    addLog(
      s.zoneSafe
        ? "Unit returned inside safe boundary. Alert cleared."
        : "Safe-zone boundary crossed. Instant alert dispatched."
    );
  });

  document.getElementById("simChimeBtn").addEventListener("click", () => {
    addLog("Locator chime played for 5 seconds at high clarity.");
    showToast("Locator chime triggered on concept unit.");
  });

  document.getElementById("simEcoBtn").addEventListener("click", () => {
    s.batterySaver = !s.batterySaver;
    s.signal = s.batterySaver ? "Eco Sync (84%)" : "Strong (98%)";
    addLog(s.batterySaver ? "Battery saver enabled (estimated 6 days)." : "Full real-time tracking restored.");
  });

  document.getElementById("downloadConceptBtn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-concept.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Concept visual downloaded as PNG.");
  });
}

/* ---------- MODE B: Visual / Image / Architecture Studio ---------- */

function drawVisualConceptArtboard(canvas, prompt, title, theme) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const lower = prompt.toLowerCase();

  // Select calibrated palette by Theme Filter
  const palettes = {
    cosmic: {
      skyTop: "#090D1F",
      skyMid: "#2E1065",
      skyBot: "#9D174D",
      sun: "#FBCFE8",
      accent: "#38BDF8",
      accent2: "#F472B6",
      ground: "#0F122B",
      structure: "#1E1B4B",
      stroke: "rgba(248,250,252,0.5)",
    },
    daylight: {
      skyTop: "#0369A1",
      skyMid: "#38BDF8",
      skyBot: "#FDE68A",
      sun: "#FFFBEB",
      accent: "#F59E0B",
      accent2: "#0284C7",
      ground: "#C2A878",
      structure: "#E2E8F0",
      stroke: "rgba(15,23,42,0.3)",
    },
    blueprint: {
      skyTop: "#0B2447",
      skyMid: "#133B70",
      skyBot: "#19376D",
      sun: "#BAE6FD",
      accent: "#7DD3FC",
      accent2: "#38BDF8",
      ground: "#0A1E3A",
      structure: "rgba(56,189,248,0.12)",
      stroke: "rgba(186,230,253,0.75)",
    },
  };
  const p = palettes[theme] || palettes.cosmic;

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
  sky.addColorStop(0, p.skyTop);
  sky.addColorStop(0.55, p.skyMid);
  sky.addColorStop(1, p.skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Subtle blueprint grid overlay
  if (theme === "blueprint") {
    ctx.strokeStyle = "rgba(186,230,253,0.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else {
    // Soft stars in Cosmic mode
    if (theme === "cosmic") {
      for (let i = 0; i < 65; i++) {
        const sx = (i * 97) % w;
        const sy = (i * 53) % Math.round(h * 0.5);
        ctx.fillStyle = `rgba(255,255,255,${0.25 + (i % 5) * 0.14})`;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 2) + 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Horizon sun / orb glow
  const sunX = w * 0.5;
  const sunY = h * 0.52;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 210);
  sunGlow.addColorStop(0, p.sun);
  sunGlow.addColorStop(0.3, theme === "blueprint" ? "rgba(125,211,252,0.22)" : "rgba(251,191,36,0.28)");
  sunGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 210, 0, Math.PI * 2);
  ctx.fill();

  // Distant horizon ridges
  ctx.fillStyle = theme === "daylight" ? "rgba(15, 23, 42, 0.16)" : "rgba(11, 16, 33, 0.45)";
  ctx.beginPath();
  ctx.moveTo(0, h * 0.66);
  ctx.quadraticCurveTo(w * 0.25, h * 0.54, w * 0.5, h * 0.64);
  ctx.quadraticCurveTo(w * 0.78, h * 0.52, w, h * 0.65);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Ground plane
  ctx.fillStyle = p.ground;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Branch scene by keyword!
  if (/\b(solar|energy|tower|power|desert)\b/.test(lower)) {
    // Solar Tower with glowing receiver and concentric heliostat mirrors
    for (let ring = 0; ring < 3; ring++) {
      const yBase = h * (0.71 + ring * 0.08);
      const count = 11 + ring * 2;
      for (let i = 0; i < count; i++) {
        const mx = (w / (count + 1)) * (i + 1);
        const mw = 28 + ring * 10;
        const mh = 12 + ring * 4;
        ctx.fillStyle = theme === "blueprint" ? "rgba(125,211,252,0.28)" : theme === "daylight" ? "#F8FAFC" : "#38BDF8";
        ctx.globalAlpha = 0.38 + ring * 0.16;
        ctx.beginPath();
        ctx.moveTo(mx - mw / 2, yBase);
        ctx.lineTo(mx + mw / 2, yBase);
        ctx.lineTo(mx + mw / 2 - 5, yBase - mh);
        ctx.lineTo(mx - mw / 2 + 5, yBase - mh);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = p.stroke;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Subtle energy reflection ray converging on receiver
        if (i % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(mx, yBase - mh / 2);
          ctx.lineTo(w * 0.5, h * 0.24);
          ctx.strokeStyle = theme === "daylight" ? "rgba(255,251,235,0.22)" : "rgba(244,114,182,0.16)";
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;

    // Central Solar Tower shaft
    ctx.fillStyle = p.structure;
    ctx.beginPath();
    ctx.moveTo(w * 0.455, h * 0.72);
    ctx.lineTo(w * 0.478, h * 0.26);
    ctx.lineTo(w * 0.522, h * 0.26);
    ctx.lineTo(w * 0.545, h * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Glowing solar receiver core
    const recGlow = ctx.createRadialGradient(w * 0.5, h * 0.23, 6, w * 0.5, h * 0.23, 66);
    recGlow.addColorStop(0, "#FFFFFF");
    recGlow.addColorStop(0.4, p.accent);
    recGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = recGlow;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.23, 66, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    roundRect(ctx, w * 0.472, h * 0.19, w * 0.056, h * 0.075, 10);
    ctx.fill();
  } else if (/\b(city|skyline|building|skyscraper|urban|metropolis)\b/.test(lower)) {
    const towers = [
      { x: 90, w: 68, h: 170 },
      { x: 170, w: 84, h: 245 },
      { x: 266, w: 64, h: 195 },
      { x: 342, w: 108, h: 295 },
      { x: 462, w: 72, h: 230 },
      { x: 548, w: 92, h: 265 },
      { x: 652, w: 78, h: 185 },
    ];
    for (const t of towers) {
      ctx.fillStyle = p.structure;
      ctx.fillRect(t.x, h * 0.68 - t.h, t.w, t.h);
      ctx.strokeStyle = p.stroke;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(t.x, h * 0.68 - t.h, t.w, t.h);
      // Windows
      ctx.fillStyle = p.accent;
      ctx.globalAlpha = 0.55;
      for (let wy = h * 0.68 - t.h + 16; wy < h * 0.65; wy += 22) {
        ctx.fillRect(t.x + 12, wy, t.w - 24, 5);
      }
      ctx.globalAlpha = 1;
    }
    // Sweeping elevated skybridge
    ctx.strokeStyle = p.accent2;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(100, h * 0.52);
    ctx.quadraticCurveTo(w * 0.5, h * 0.44, 720, h * 0.54);
    ctx.stroke();
  } else if (/\b(bridge|ocean|river|water|coast|island)\b/.test(lower)) {
    // Water shimmer lines
    ctx.strokeStyle = p.accent;
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(80 + i * 25, h * 0.72 + i * 14);
      ctx.lineTo(w - 80 - i * 20, h * 0.72 + i * 14);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Arch bridge deck
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.61);
    ctx.lineTo(w, h * 0.61);
    ctx.stroke();
    // Dual towers
    ctx.fillStyle = p.structure;
    ctx.fillRect(w * 0.28, h * 0.26, 20, h * 0.4);
    ctx.fillRect(w * 0.7, h * 0.26, 20, h * 0.4);
    // Suspension cables
    ctx.strokeStyle = p.accent2;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.6);
    ctx.quadraticCurveTo(w * 0.14, h * 0.54, w * 0.29, h * 0.28);
    ctx.quadraticCurveTo(w * 0.5, h * 0.62, w * 0.71, h * 0.28);
    ctx.quadraticCurveTo(w * 0.86, h * 0.54, w, h * 0.6);
    ctx.stroke();
  } else if (/\b(park|garden|forest|botanical|eco|green|tree)\b/.test(lower)) {
    // Glass conservatory dome + lush layered canopies
    ctx.fillStyle = theme === "blueprint" ? "rgba(56,189,248,0.18)" : "rgba(52,211,153,0.22)";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.66, 145, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Canopy spheres
    const trees = [120, 210, 320, 480, 590, 680];
    trees.forEach((tx, idx) => {
      ctx.fillStyle = theme === "blueprint" ? "rgba(125,211,252,0.3)" : idx % 2 === 0 ? "#10B981" : "#34D399";
      ctx.beginPath();
      ctx.arc(tx, h * 0.64 - (idx % 2) * 14, 42 + (idx % 3) * 8, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Architectural Showcase Pavilion (versatile default for any concept)
    ctx.fillStyle = p.structure;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h * 0.66);
    ctx.lineTo(w * 0.32, h * 0.36);
    ctx.lineTo(w * 0.74, h * 0.3);
    ctx.lineTo(w * 0.82, h * 0.66);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Illuminated arch portal
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.66, 92, Math.PI, 0);
    ctx.fillStyle = theme === "blueprint" ? "rgba(125,211,252,0.2)" : "rgba(244,114,182,0.28)";
    ctx.fill();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Editorial title scrim on bottom edge
  const scrim = ctx.createLinearGradient(0, h - 90, 0, h);
  scrim.addColorStop(0, "rgba(0,0,0,0)");
  scrim.addColorStop(1, "rgba(6,9,20,0.86)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, h - 90, w, 90);

  ctx.fillStyle = "#F8FAFC";
  ctx.textAlign = "left";
  ctx.font = "700 22px Plus Jakarta Sans, sans-serif";
  ctx.fillText(title, 28, h - 42);
  ctx.fillStyle = "rgba(248,250,252,0.72)";
  ctx.font = "500 13px DM Sans, sans-serif";
  ctx.fillText(`Concept Visual Studio · ${titleCase(theme)} Filter`, 28, h - 20);
}

function renderVisualStudioPrototype(prompt, title) {
  const mount = document.getElementById("prototypeCanvasMount");
  mount.innerHTML = `
    <div class="visual-studio-layout">
      <div class="visual-toolbar">
        <div class="segmented-control" role="group" aria-label="Theme Filters">
          <button type="button" class="seg-btn ${appState.protoVisualTheme === "cosmic" ? "active" : ""}" data-theme="cosmic">Cosmic</button>
          <button type="button" class="seg-btn ${appState.protoVisualTheme === "daylight" ? "active" : ""}" data-theme="daylight">Daylight</button>
          <button type="button" class="seg-btn ${appState.protoVisualTheme === "blueprint" ? "active" : ""}" data-theme="blueprint">Blueprint</button>
        </div>
        <button type="button" id="downloadVisualBtn" class="btn btn-primary btn-sm">Download Image (PNG)</button>
      </div>

      <canvas id="visualArtboardCanvas" class="concept-canvas" width="800" height="450"></canvas>
    </div>
  `;

  const canvas = document.getElementById("visualArtboardCanvas");
  drawVisualConceptArtboard(canvas, prompt, title, appState.protoVisualTheme);

  mount.querySelectorAll("[data-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.protoVisualTheme = btn.dataset.theme;
      renderVisualStudioPrototype(prompt, title);
    });
  });

  document.getElementById("downloadVisualBtn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${appState.protoVisualTheme}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Image downloaded as PNG.");
  });
}

/* ---------- MODE C: Interactive Planners, Trackers, Booking & Apps ---------- */

function buildTopicAppItems(prompt) {
  const lower = prompt.toLowerCase();

  if (/\b(study|student|exam|course|revision|homework|learn)\b/.test(lower)) {
    return [
      { id: "ap-1", slot: "09:00 AM", label: "Core Subject Revision", tag: "High", done: false },
      { id: "ap-2", slot: "11:30 AM", label: "Practice Problems", tag: "Medium", done: false },
      { id: "ap-3", slot: "04:00 PM", label: "Daily Summary Review", tag: "Low", done: false },
    ];
  }

  if (/\b(book|booking|appointment|reserve|salon|clinic|doctor|hotel|slot|session)\b/.test(lower)) {
    return [
      { id: "ap-1", slot: "10:00 AM", label: "Morning Consultation Slot", tag: "Available", done: false },
      { id: "ap-2", slot: "01:30 PM", label: "Afternoon Standard Slot", tag: "Available", done: false },
      { id: "ap-3", slot: "05:00 PM", label: "Evening Express Slot", tag: "Available", done: false },
    ];
  }

  if (/\b(workout|fitness|gym|exercise|run|yoga|health)\b/.test(lower)) {
    return [
      { id: "ap-1", slot: "10 min", label: "Mobility Warm-Up Flow", tag: "High", done: false },
      { id: "ap-2", slot: "30 min", label: "Primary Strength or Cardio Set", tag: "High", done: false },
      { id: "ap-3", slot: "10 min", label: "Cooldown & Stretch Log", tag: "Low", done: false },
    ];
  }

  if (/\b(meal|food|diet|nutrition|recipe|cook)\b/.test(lower)) {
    return [
      { id: "ap-1", slot: "08:00 AM", label: "High-Protein Breakfast Prep", tag: "High", done: false },
      { id: "ap-2", slot: "01:00 PM", label: "Balanced Lunch Portion", tag: "Medium", done: false },
      { id: "ap-3", slot: "07:30 PM", label: "Light Evening Meal Plan", tag: "Low", done: false },
    ];
  }

  if (/\b(budget|expense|finance|money|saving|cost|wallet)\b/.test(lower)) {
    return [
      { id: "ap-1", slot: "$250", label: "Core Monthly Essentials", tag: "High", done: false },
      { id: "ap-2", slot: "$120", label: "Dedicated Savings Transfer", tag: "Medium", done: false },
      { id: "ap-3", slot: "$45", label: "Flexible Weekly Allowance", tag: "Low", done: false },
    ];
  }

  // Generic topic-grounded tracker using user's actual clean title
  const subject = extractCleanTitle(prompt);
  return [
    { id: "ap-1", slot: "Phase 1", label: `Define core goals for ${subject}`, tag: "High", done: false },
    { id: "ap-2", slot: "Phase 2", label: `Build primary workflow for ${subject}`, tag: "Medium", done: false },
    { id: "ap-3", slot: "Phase 3", label: `Review feedback & launch ${subject}`, tag: "Low", done: false },
  ];
}

function renderAppPrototype(prompt, title) {
  const isBooking = /\b(book|booking|appointment|reserve|salon|clinic|doctor|hotel|slot|session)\b/.test(
    prompt.toLowerCase()
  );

  // Regenerate rows cleanly when the prompt changes
  if (appState.protoAppItems.promptKey !== prompt) {
    appState.protoAppItems = {
      promptKey: prompt,
      rows: buildTopicAppItems(prompt),
    };
  }

  const rows = appState.protoAppItems.rows;
  const completed = rows.filter((r) => r.done).length;
  const pct = rows.length ? Math.round((completed / rows.length) * 100) : 0;

  const filtered = rows.filter((r) => {
    if (appState.protoAppFilter === "pending") return !r.done;
    if (appState.protoAppFilter === "done") return r.done;
    return true;
  });

  const mount = document.getElementById("prototypeCanvasMount");
  mount.innerHTML = `
    <div class="app-proto-wrap">
      <div class="app-proto-header">
        <div>
          <h4 class="card-title">${escapeHtml(title)}</h4>
          <p class="card-subtitle">Interactive ${isBooking ? "booking schedule" : "working planner"} · ${completed} of ${
    rows.length
  } ${isBooking ? "booked" : "completed"}</p>
        </div>
        <span class="tabular" style="font-family:var(--font-mono); color:var(--accent-emerald); font-weight:600;">
          ${pct}% Complete
        </span>
      </div>

      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="segmented-control" role="group" aria-label="Filter items">
        <button type="button" class="seg-btn ${appState.protoAppFilter === "all" ? "active" : ""}" data-af="all">All</button>
        <button type="button" class="seg-btn ${appState.protoAppFilter === "pending" ? "active" : ""}" data-af="pending">
          ${isBooking ? "Available" : "Pending"}
        </button>
        <button type="button" class="seg-btn ${appState.protoAppFilter === "done" ? "active" : ""}" data-af="done">
          ${isBooking ? "Booked" : "Done"}
        </button>
      </div>

      <div class="app-proto-table-wrap">
        <table class="proto-table">
          <thead>
            <tr>
              <th scope="col">${isBooking ? "Action" : "Done"}</th>
              <th scope="col">${isBooking ? "Time" : "Schedule / Value"}</th>
              <th scope="col">${isBooking ? "Session" : "Activity"}</th>
              <th scope="col">${isBooking ? "Status" : "Priority"}</th>
              <th scope="col"></th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (row) => `
              <tr class="${row.done ? "proto-row-done" : ""}">
                <td class="no-strike">
                  ${
                    isBooking
                      ? `<button type="button" class="btn ${row.done ? "btn-ghost" : "btn-primary"} btn-sm" data-toggle-row="${escapeHtml(
                          row.id
                        )}">${row.done ? "Cancel" : "Book"}</button>`
                      : `<input type="checkbox" class="proto-check" data-toggle-row="${escapeHtml(row.id)}" ${
                          row.done ? "checked" : ""
                        } aria-label="Toggle ${escapeHtml(row.label)}" />`
                  }
                </td>
                <td class="tabular">${escapeHtml(row.slot)}</td>
                <td>${escapeHtml(row.label)}</td>
                <td>${isBooking ? (row.done ? "Booked" : "Available") : escapeHtml(row.tag)}</td>
                <td class="no-strike" style="text-align:right;">
                  <button type="button" class="btn btn-danger-ghost btn-sm" data-del-row="${escapeHtml(row.id)}">Remove</button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <form id="protoAddRowForm" class="proto-add-form">
        <input type="text" id="protoNewLabel" class="form-input" placeholder="Add a new ${
          isBooking ? "time slot description" : "item"
        }..." required />
        <input type="text" id="protoNewSlot" class="form-input" placeholder="${
          isBooking ? "06:30 PM" : "Time / Target"
        }" required />
        <button type="submit" class="btn btn-secondary">${isBooking ? "Add Slot" : "Add Entry"}</button>
      </form>
    </div>
  `;

  mount.querySelectorAll("[data-af]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.protoAppFilter = btn.dataset.af;
      renderAppPrototype(prompt, title);
    });
  });

  mount.querySelectorAll("[data-toggle-row]").forEach((el) => {
    const evt = el.tagName === "INPUT" ? "change" : "click";
    el.addEventListener(evt, () => {
      const target = rows.find((r) => r.id === el.dataset.toggleRow);
      if (target) {
        target.done = !target.done;
        renderAppPrototype(prompt, title);
      }
    });
  });

  mount.querySelectorAll("[data-del-row]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.protoAppItems.rows = rows.filter((r) => r.id !== btn.dataset.delRow);
      renderAppPrototype(prompt, title);
    });
  });

  document.getElementById("protoAddRowForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const label = document.getElementById("protoNewLabel").value.trim();
    const slot = document.getElementById("protoNewSlot").value.trim();
    if (!label || !slot) return;
    rows.push({
      id: "ap-" + Date.now(),
      slot,
      label,
      tag: isBooking ? "Available" : "Medium",
      done: false,
    });
    renderAppPrototype(prompt, title);
  });
}

// ============================================================
// 11. MODULE 4: SKILLMATCH AI
// ============================================================

function computeMatchScore(person, project) {
  if (!project || !project.requiredSkills) return 0;
  const needed = project.requiredSkills.map((s) => s.toLowerCase());
  const overlapping = person.skills.filter((s) => needed.includes(s.toLowerCase()));
  if (!overlapping.length) return 62;
  const rawScore = 76 + Math.round((overlapping.length / Math.max(1, needed.length)) * 22);
  return Math.min(98, rawScore);
}

function renderSkillMatch() {
  const project = getActiveProject();
  const contextEl = document.getElementById("skillMatchContext");
  const summaryEl = document.getElementById("skillMatchSummary");

  if (project) {
    contextEl.textContent = `Active project: ${project.title} — Needed skills: ${project.requiredSkills.join(", ")}.`;
  } else {
    contextEl.textContent = "Browse collaborators across design, engineering, hardware, and strategy.";
  }

  let list = COLLABORATORS_DIRECTORY.map((p) => {
    const score = computeMatchScore(p, project);
    return { ...p, score };
  });

  // Search filter
  const q = appState.skillSearch.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  // Category filter
  if (appState.skillCategory !== "all") {
    list = list.filter((p) => p.category === appState.skillCategory);
  }

  // Rank when Find Best Matches clicked
  if (appState.skillRanked && project) {
    list.sort((a, b) => b.score - a.score);
    summaryEl.hidden = false;
    summaryEl.textContent = `Ranked ${list.length} collaborator${list.length === 1 ? "" : "s"} against "${
      project.title
    }" skill requirements.`;
  } else {
    summaryEl.hidden = true;
  }

  const grid = document.getElementById("collaboratorsGrid");
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><h4>No collaborators match your filter</h4><p>Try clearing your search term or switching categories.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const invited = appState.workspace.invitedIds.includes(p.id);
      return `
        <article class="person-card">
          <div class="person-top">
            <div>
              <h3>${escapeHtml(p.name)}</h3>
              <p class="person-role">${escapeHtml(p.role)} · ${escapeHtml(p.location)}</p>
            </div>
            ${project && appState.skillRanked ? `<span class="match-score">${p.score}% Match</span>` : ""}
          </div>
          <p class="person-desc">${escapeHtml(p.bio)}</p>
          <p class="meta-line">${p.skills.map((s) => escapeHtml(s)).join(" · ")}</p>
          <button type="button" class="btn ${invited ? "btn-ghost" : "btn-secondary"} btn-sm" data-invite-id="${escapeHtml(
        p.id
      )}">
            ${invited ? "Invited ✓" : "Send Invite"}
          </button>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-invite-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inviteId;
      const idx = appState.workspace.invitedIds.indexOf(id);
      if (idx === -1) {
        appState.workspace.invitedIds.push(id);
        if (project) project.stage = Math.max(project.stage, 2);
        showToast("Collaboration invite sent.");
      } else {
        appState.workspace.invitedIds.splice(idx, 1);
        showToast("Invite withdrawn.");
      }
      saveWorkspace();
      renderSkillMatch();
    });
  });
}

// ============================================================
// 12. MODULE 5: PROJECTPILOT AI (Kanban Milestone Board)
// ============================================================

function generateTailoredTasks(project) {
  const title = project.title;
  const base =
    project.prototypeMode === "hardware"
      ? [
          { title: `Finalize component list for ${title}`, priority: "High" },
          { title: "Test safe-zone & battery alerts in Prototype Studio", priority: "High" },
          { title: "Review enclosure safety & ergonomics", priority: "Medium" },
          { title: "Prepare pilot demo & feedback checklist", priority: "Low" },
        ]
      : project.prototypeMode === "visual"
      ? [
          { title: `Lock lighting & mood direction for ${title}`, priority: "High" },
          { title: "Export Cosmic, Daylight & Blueprint PNG boards", priority: "High" },
          { title: "Gather critique from design mentors", priority: "Medium" },
          { title: "Write final showcase story deck", priority: "Low" },
        ]
      : [
          { title: `Validate core user flow for ${title}`, priority: "High" },
          { title: "Complete interactive prototype check-off test", priority: "High" },
          { title: "Invite 2 collaborators to split build tasks", priority: "Medium" },
          { title: "Draft 1-minute pitch for final showcase", priority: "Low" },
        ];

  return base.map((item, i) => ({
    id: `task-${Date.now()}-${i}`,
    title: item.title,
    priority: item.priority,
    status: "todo",
  }));
}

function renderProjectPilot() {
  const project = getActiveProject();
  const board = document.getElementById("kanbanBoard");
  const progressWrap = document.getElementById("pilotProgressBarWrap");
  const genBtn = document.getElementById("generateRoadmapTasksBtn");

  if (!project) {
    document.getElementById("pilotContext").textContent = "Create an idea in IdeaSpark AI first to track milestones.";
    progressWrap.hidden = true;
    genBtn.disabled = true;
    board.innerHTML = `
      <div class="glass-panel empty-state" style="grid-column: 1 / -1;">
        <h4>No active project yet</h4>
        <p>Start your first idea so ProjectPilot AI can build a tailored milestone board.</p>
        <button type="button" class="btn btn-primary" id="pilotCreateIdeaBtn">Create Your First Idea</button>
      </div>
    `;
    document.getElementById("pilotCreateIdeaBtn").addEventListener("click", () => switchModule("ideaspark"));
    return;
  }

  genBtn.disabled = false;
  document.getElementById("pilotContext").textContent = `Managing roadmap tasks for: ${project.title}`;
  project.tasks = project.tasks || [];
  syncProjectCompletionStatus(project);

  const pct = getProjectCompletionPct(project);
  progressWrap.hidden = false;
  document.getElementById("pilotProgressText").textContent = `${pct}%`;
  document.getElementById("pilotProgressFill").style.width = `${pct}%`;

  const columns = [
    { key: "todo", label: "To Do" },
    { key: "in_progress", label: "In Progress" },
    { key: "done", label: "Done" },
  ];

  board.innerHTML = columns
    .map((col) => {
      const tasks = project.tasks.filter((t) => t.status === col.key);
      return `
        <div class="kanban-col">
          <div class="kanban-col-head">
            <h3>${col.label}</h3>
            <span class="kanban-count">${tasks.length}</span>
          </div>
          ${
            tasks.length
              ? tasks
                  .map(
                    (t) => `
              <article class="task-card">
                <h4>${escapeHtml(t.title)}</h4>
                <span class="task-meta">${escapeHtml(t.priority)} Priority</span>
                <div class="task-actions">
                  ${
                    col.key !== "todo"
                      ? `<button type="button" class="btn btn-ghost btn-sm" data-move="${escapeHtml(t.id)}" data-to="todo">To Do</button>`
                      : ""
                  }
                  ${
                    col.key !== "in_progress"
                      ? `<button type="button" class="btn btn-secondary btn-sm" data-move="${escapeHtml(t.id)}" data-to="in_progress">Start</button>`
                      : ""
                  }
                  ${
                    col.key !== "done"
                      ? `<button type="button" class="btn btn-primary btn-sm" data-move="${escapeHtml(t.id)}" data-to="done">Done</button>`
                      : ""
                  }
                  <button type="button" class="btn btn-danger-ghost btn-sm" data-del-task="${escapeHtml(t.id)}">✕</button>
                </div>
              </article>
            `
                  )
                  .join("")
              : `<p style="font-size:0.84rem; color:var(--text-muted);">No tasks here yet.</p>`
          }
        </div>
      `;
    })
    .join("");

  board.querySelectorAll("[data-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const task = project.tasks.find((t) => t.id === btn.dataset.move);
      if (task) {
        task.status = btn.dataset.to;
        if (task.status === "in_progress") project.stage = Math.max(project.stage, 3);
        syncProjectCompletionStatus(project);
        saveWorkspace();
        renderProjectPilot();
      }
    });
  });

  board.querySelectorAll("[data-del-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      project.tasks = project.tasks.filter((t) => t.id !== btn.dataset.delTask);
      syncProjectCompletionStatus(project);
      saveWorkspace();
      renderProjectPilot();
    });
  });
}

// ============================================================
// 13. MODULE 6: AI PROJECT REVIEWER & SHOWCASE AI
// ============================================================

function renderReviewer() {
  const project = getActiveProject();
  const container = document.getElementById("reviewerContent");
  const pitchBtn = document.getElementById("generatePitchBtn");

  if (!project) {
    pitchBtn.disabled = true;
    document.getElementById("reviewerContext").textContent =
      "Create an idea first to unlock dynamic readiness scoring and pitch generation.";
    container.innerHTML = `
      <div class="glass-panel empty-state">
        <h4>No active project to review yet</h4>
        <p>Add an idea in IdeaSpark AI and we will compute its readiness scorecard automatically.</p>
        <button type="button" class="btn btn-primary" id="revCreateIdeaBtn">Create Your First Idea</button>
      </div>
    `;
    document.getElementById("revCreateIdeaBtn").addEventListener("click", () => switchModule("ideaspark"));
    return;
  }

  pitchBtn.disabled = false;
  document.getElementById("reviewerContext").textContent = `Live readiness evaluation for: ${project.title}`;

  const pct = getProjectCompletionPct(project);
  const invites = appState.workspace.invitedIds.length;
  const scores = [
    { label: "Problem Clarity", val: Math.min(96, 78 + (project.problemStatement.length > 60 ? 14 : 6)) },
    { label: "Prototype Readiness", val: project.hasPrototype ? 90 : 52 },
    { label: "Execution Progress", val: Math.min(95, 42 + Math.round(pct * 0.52)) },
    { label: "Team Coverage", val: Math.min(94, 48 + invites * 16) },
    { label: "Showcase & Pitch Fit", val: appState.latestPitch ? 92 : 64 },
  ];

  const avg = Math.round(scores.reduce((sum, s) => sum + s.val, 0) / scores.length);
  const suggestions = [];
  if (!project.hasPrototype) suggestions.push("Open Prototype Studio to turn this proposal into an interactive preview.");
  if (invites === 0) suggestions.push("Send at least one invite in SkillMatch AI to strengthen team coverage.");
  if ((project.tasks || []).length === 0) suggestions.push("Generate roadmap tasks in ProjectPilot AI to demonstrate execution clarity.");
  if (!suggestions.length) suggestions.push("Your project is showcase-ready! Submit an application inside Innovation Connect.");

  container.innerHTML = `
    <div class="reviewer-grid">
      <div class="glass-panel">
        <div class="panel-header-inline">
          <div>
            <h3 class="card-title">Readiness Scorecard</h3>
            <p class="card-subtitle">Overall score updates automatically as you build.</p>
          </div>
          <span class="stat-value tabular" style="font-size:1.75rem; color:var(--accent-emerald);">${avg}/100</span>
        </div>

        ${scores
          .map(
            (s) => `
          <div class="score-row">
            <div class="score-row-top">
              <span>${escapeHtml(s.label)}</span>
              <span class="tabular">${s.val}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${s.val}%"></div>
            </div>
          </div>
        `
          )
          .join("")}

        <h4 style="margin-top:20px; font-size:0.95rem; color:var(--accent-sky);">Recommended Next Improvements</h4>
        <ul class="suggestion-list">
          ${suggestions.map((msg) => `<li>${escapeHtml(msg)}</li>`).join("")}
        </ul>
      </div>

      <div class="glass-panel">
        <div class="panel-header-inline">
          <div>
            <h3 class="card-title">1-Minute Showcase Pitch</h3>
            <p class="card-subtitle">Clear narrative built from your active project data.</p>
          </div>
          ${
            appState.latestPitch
              ? `<button type="button" id="copyPitchBtn" class="btn btn-secondary btn-sm">Copy Pitch</button>`
              : ""
          }
        </div>
        ${
          appState.latestPitch
            ? `<div class="pitch-script" id="pitchScriptBox">${escapeHtml(appState.latestPitch)}</div>`
            : `<p style="color:var(--text-muted); font-size:0.92rem; margin-top:8px;">Click <strong>Generate 1-Minute Pitch</strong> at the top right to build a crisp spoken script tailored to ${escapeHtml(
                project.title
              )}.</p>`
        }
      </div>
    </div>
  `;

  const copyBtn = document.getElementById("copyPitchBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(appState.latestPitch);
      showToast("1-minute pitch copied to clipboard.");
    });
  }
}

function buildOneMinutePitch(project) {
  return [
    `[0:00 – Hook]\nMost teams building in ${project.categoryLabel} still struggle with fragmented tools before they can prove their idea works.`,
    `[0:10 – The Problem]\n${project.problemStatement}`,
    `[0:25 – Introducing ${project.title}]\n${project.proposedSolution}`,
    `[0:40 – What Makes It Practical]\nOur blueprint focuses on three clear pillars: ${project.features.join("; ")}.`,
    `[0:52 – The Ask]\nWe are looking to connect with ${project.requiredSkills.slice(0, 2).join(" and ")} partners and early pilot support to launch our next milestone.`,
  ].join("\n\n");
}

// ============================================================
// 14. MODULE 7: INNOVATION CONNECT
// ============================================================

function renderConnectDirectory() {
  let list = [...CONNECT_DIRECTORY];
  const q = appState.connectSearch.trim().toLowerCase();

  if (q) {
    list = list.filter(
      (org) =>
        org.name.toLowerCase().includes(q) ||
        org.category.toLowerCase().includes(q) ||
        org.region.toLowerCase().includes(q) ||
        org.description.toLowerCase().includes(q)
    );
  }

  if (appState.connectCategory !== "all") {
    list = list.filter((org) => org.category === appState.connectCategory);
  }

  const grid = document.getElementById("connectDirectoryGrid");
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><h4>No organizations found</h4><p>Try another search phrase or select All categories.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((org) => {
      const applied = appState.workspace.appliedOrgIds.includes(org.id);
      return `
        <article class="person-card">
          <div class="person-top">
            <div>
              <h3>${escapeHtml(org.name)}</h3>
              <p class="person-role">${escapeHtml(org.category)} · ${escapeHtml(org.region)}</p>
            </div>
          </div>
          <p class="person-desc">${escapeHtml(org.description)}</p>
          <p class="meta-line">${escapeHtml(org.support)}</p>
          <button type="button" class="btn ${applied ? "btn-ghost" : "btn-primary"} btn-sm" data-apply-org="${escapeHtml(
        org.id
      )}">
            ${applied ? "Applied ✓" : "Apply / Pitch"}
          </button>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-apply-org]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const org = CONNECT_DIRECTORY.find((o) => o.id === btn.dataset.applyOrg);
      if (org) openApplyModal(org);
    });
  });
}

function openApplyModal(org) {
  appState.pendingApplyOrg = org;
  const project = getActiveProject();
  document.getElementById("applyOrgCategory").textContent = org.category;
  document.getElementById("applyOrgNameLabel").textContent = `${org.name} · ${org.support}`;
  document.getElementById("applyProjectTitle").value = project ? project.title : "";
  document.getElementById("applyPitchSummary").value = project
    ? `${project.proposedSolution} Core focus: ${project.features[0]}.`
    : "";
  document.getElementById("applyModal").hidden = false;
}

function closeApplyModal() {
  document.getElementById("applyModal").hidden = true;
  appState.pendingApplyOrg = null;
}

// ============================================================
// 15. MODULE 8: CHALLENGES, CO-PILOT CHECKLIST & LEADERBOARD
// ============================================================

function renderChallengesModule() {
  // Challenge cards
  const challengesEl = document.getElementById("challengesList");
  challengesEl.innerHTML = CHALLENGES_DATA.map((ch) => {
    const joined = appState.workspace.registeredChallengeIds.includes(ch.id);
    return `
      <article class="person-card">
        <div>
          <h3>${escapeHtml(ch.title)}</h3>
          <p class="person-role">${escapeHtml(ch.host)} · ${escapeHtml(ch.deadline)}</p>
        </div>
        <p class="person-desc">${escapeHtml(ch.description)}</p>
        <p class="meta-line">${escapeHtml(ch.prize)}</p>
        <button type="button" class="btn ${joined ? "btn-ghost" : "btn-primary"} btn-sm" data-reg-challenge="${escapeHtml(
      ch.id
    )}">
          ${joined ? "Registered ✓" : "Register Now"}
        </button>
      </article>
    `;
  }).join("");

  challengesEl.querySelectorAll("[data-reg-challenge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.regChallenge;
      const idx = appState.workspace.registeredChallengeIds.indexOf(id);
      if (idx === -1) {
        appState.workspace.registeredChallengeIds.push(id);
        const active = getActiveProject();
        if (active) active.stage = Math.max(active.stage, 5);
        showToast("Registered for challenge!");
      } else {
        appState.workspace.registeredChallengeIds.splice(idx, 1);
      }
      saveWorkspace();
      renderChallengesModule();
    });
  });

  // Co-Pilot Checklist
  const doneIds = appState.workspace.copilotDoneIds;
  const pct = Math.round((doneIds.length / COPILOT_CHECKLIST.length) * 100);
  document.getElementById("copilotProgressText").textContent = `${pct}%`;
  document.getElementById("copilotProgressFill").style.width = `${pct}%`;

  const listEl = document.getElementById("copilotChecklist");
  listEl.innerHTML = COPILOT_CHECKLIST.map((item) => {
    const checked = doneIds.includes(item.id);
    return `
      <label class="check-item ${checked ? "checked" : ""}">
        <input type="checkbox" data-copilot-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
        <span>${escapeHtml(item.label)}</span>
      </label>
    `;
  }).join("");

  listEl.querySelectorAll("[data-copilot-id]").forEach((input) => {
    input.addEventListener("change", () => {
      const id = input.dataset.copilotId;
      if (input.checked && !doneIds.includes(id)) doneIds.push(id);
      if (!input.checked) appState.workspace.copilotDoneIds = doneIds.filter((x) => x !== id);
      saveWorkspace();
      renderChallengesModule();
    });
  });

  // Innovation Leaderboard (includes user's earned points cleanly)
  const userPoints =
    appState.workspace.projects.length * 120 +
    appState.workspace.registeredChallengeIds.length * 150 +
    appState.workspace.copilotDoneIds.length * 60 +
    appState.workspace.appliedOrgIds.length * 100;

  const board = [...BASE_LEADERBOARD];
  if (appState.currentUser && userPoints > 0) {
    board.push({
      name: `${appState.currentUser.name} (You)`,
      focus: appState.currentUser.interest || "Innovation",
      points: userPoints,
    });
  }
  board.sort((a, b) => b.points - a.points);

  document.getElementById("leaderboardBody").innerHTML = board
    .map(
      (entry, i) => `
      <tr>
        <td class="tabular">#${i + 1}</td>
        <td>${escapeHtml(entry.name)}</td>
        <td style="color:var(--text-muted);">${escapeHtml(entry.focus)}</td>
        <td class="num-col tabular">${entry.points.toLocaleString()}</td>
      </tr>
    `
    )
    .join("");
}

// ============================================================
// 16. CINEMATIC 36-SECOND INTERACTIVE DEMO PLAYER (6 SCENES)
// ============================================================

const DEMO_DURATION = 36;
const DEMO_TYPED_PROMPT = "Create a smart daily study planner for students";

const demoState = {
  playing: false,
  time: 0,
  lastFrameTs: 0,
  rafId: null,
  lastClickKey: "",
};

function formatDemoTime(sec) {
  const s = Math.max(0, Math.min(DEMO_DURATION, Math.floor(sec)));
  return `00:${String(s).padStart(2, "0")}`;
}

function triggerDemoClick(key) {
  if (demoState.lastClickKey === key) return;
  demoState.lastClickKey = key;
  const ring = document.getElementById("demoClickRing");
  ring.classList.remove("pulse");
  void ring.offsetWidth;
  ring.classList.add("pulse");
}

function setDemoCursor(leftPct, topPct) {
  const cursor = document.getElementById("demoCursor");
  cursor.style.left = `${leftPct}%`;
  cursor.style.top = `${topPct}%`;
  cursor.style.opacity = "1";
}

function setDemoActiveSidebar(id) {
  document.querySelectorAll(".demo-side-item").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
}

function setDemoInnerView(id) {
  document.querySelectorAll(".demo-inner-view").forEach((el) => el.classList.remove("visible"));
  const target = document.getElementById(id);
  if (target) target.classList.add("visible");
}

function syncDemoPlayUI() {
  const viewport = document.getElementById("demoViewport");
  const bottomBtn = document.getElementById("demoPlayPauseBtn");
  const centerBtn = document.getElementById("demoCenterPlayBtn");
  const playIcon = document.getElementById("demoCenterPlayIcon");
  const pauseIcon = document.getElementById("demoCenterPauseIcon");
  const isEnded = demoState.time >= DEMO_DURATION - 0.05;

  viewport.classList.toggle("is-playing", demoState.playing && !isEnded);
  viewport.classList.toggle("is-ended", isEnded);
  bottomBtn.textContent = demoState.playing ? "Pause" : "Play";
  playIcon.hidden = demoState.playing;
  pauseIcon.hidden = !demoState.playing;
  centerBtn.setAttribute("aria-label", demoState.playing ? "Pause walkthrough" : "Play walkthrough");
}

function renderDemoAtTime(t) {
  // Update timeline & time readout
  document.getElementById("demoCurrentTime").textContent = formatDemoTime(t);
  document.getElementById("demoScrubber").value = String(t.toFixed(1));

  // Scene jump highlights (6 scenes)
  const activeJump = t < 6 ? 0 : t < 12 ? 6 : t < 19 ? 12 : t < 25 ? 19 : t < 31 ? 25 : 31;
  document.querySelectorAll(".demo-jump-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.jump) === activeJump);
  });

  const sceneLogin = document.getElementById("demoSceneLogin");
  const sceneApp = document.getElementById("demoSceneApp");
  const endOverlay = document.getElementById("demoEndOverlay");
  const caption = document.getElementById("demoCaptionText");
  const sceneTag = document.getElementById("demoSceneTag");

  endOverlay.hidden = t < DEMO_DURATION - 0.05;

  // Reset reviewer progress bars when outside Scene 5
  if (t < 25) {
    document.querySelectorAll(".demo-rev-bar").forEach((bar) => {
      bar.style.width = "0%";
    });
  }

  // SCENE 1 (0:00 - 0:06): Logging In -> Dashboard
  if (t < 6) {
    sceneTag.textContent = "Scene 1 of 6";
    caption.textContent = "Step 1: Sign in to your personal ManthanVerse workspace.";
    document.getElementById("demoSignInBtn").classList.toggle("clicked", t >= 2.4 && t < 2.8);

    if (t < 3.0) {
      sceneLogin.classList.add("visible");
      sceneApp.classList.remove("visible");
      if (t < 2.1) {
        setDemoCursor(32, 74);
      } else {
        setDemoCursor(50, 71);
        if (t >= 2.4) triggerDemoClick("s1-signin");
      }
    } else {
      sceneLogin.classList.remove("visible");
      sceneApp.classList.add("visible");
      setDemoActiveSidebar("demoNavDashboard");
      setDemoInnerView("demoInnerDashboard");
      setDemoCursor(12, 22);
    }
    syncDemoPlayUI();
    return;
  }

  // All subsequent scenes show the Dashboard shell
  sceneLogin.classList.remove("visible");
  sceneApp.classList.add("visible");

  // SCENE 2 (0:06 - 0:12): IdeaSpark AI
  if (t < 12) {
    sceneTag.textContent = "Scene 2 of 6";
    caption.textContent = "Step 2: Describe any rough thought—IdeaSpark AI turns it into a structured proposal.";
    setDemoActiveSidebar("demoNavIdeaSpark");
    setDemoInnerView("demoInnerIdeaSpark");

    if (t < 6.6) {
      setDemoCursor(10, 30);
    } else if (t < 6.9) {
      setDemoCursor(10, 30);
      triggerDemoClick("s2-nav");
    } else if (t < 9.5) {
      setDemoCursor(44, 29);
    } else {
      setDemoCursor(84, 29);
      if (t >= 9.7) triggerDemoClick("s2-gen");
    }

    const typedProgress = Math.max(0, Math.min(1, (t - 6.8) / 2.6));
    const charCount = Math.floor(typedProgress * DEMO_TYPED_PROMPT.length);
    document.getElementById("demoTypedText").textContent = DEMO_TYPED_PROMPT.slice(0, charCount);
    document.getElementById("demoGenerateBtn").classList.toggle("clicked", t >= 9.7 && t < 10.0);
    document.getElementById("demoBlueprint").classList.toggle("revealed", t >= 10.0);
    syncDemoPlayUI();
    return;
  }

  // SCENE 3 (0:12 - 0:19): Prototype Studio
  if (t < 19) {
    sceneTag.textContent = "Scene 3 of 6";
    caption.textContent = "Step 3: Prototype Studio instantly builds an interactive, working planner you can test.";
    setDemoActiveSidebar("demoNavPrototype");
    setDemoInnerView("demoInnerPrototype");

    document.getElementById("demoRow1").classList.toggle("shown", t >= 13.0);
    document.getElementById("demoRow2").classList.toggle("shown", t >= 13.9);
    document.getElementById("demoRow3").classList.toggle("shown", t >= 14.8);

    const taskChecked = t >= 16.5;
    document.getElementById("demoCheck1").classList.toggle("is-checked", taskChecked);
    document.getElementById("demoRow1").classList.toggle("checked", taskChecked);
    document.getElementById("demoStudyProgress").textContent = taskChecked ? "Progress: 33%" : "Progress: 0%";
    document.getElementById("demoStudyBarFill").style.width = taskChecked ? "33%" : "0%";

    if (t < 12.7) {
      setDemoCursor(10, 39);
      if (t >= 12.3) triggerDemoClick("s3-nav");
    } else if (t < 15.8) {
      setDemoCursor(56, 52);
    } else {
      setDemoCursor(28, 42);
      if (t >= 16.4) triggerDemoClick("s3-check");
    }
    syncDemoPlayUI();
    return;
  }

  // SCENE 4 (0:19 - 0:25): SkillMatch AI & ProjectPilot AI
  if (t < 25) {
    sceneTag.textContent = "Scene 4 of 6";
    caption.textContent = "Step 4: Match with skilled collaborators and generate tasks in ProjectPilot AI.";
    setDemoInnerView("demoInnerTeam");
    if (t < 22.0) {
      setDemoActiveSidebar("demoNavSkillMatch");
      setDemoCursor(10, 48);
      if (t >= 19.3) triggerDemoClick("s4-skill");
    } else {
      setDemoActiveSidebar("demoNavProjectPilot");
      setDemoCursor(10, 56);
      if (t >= 22.2) triggerDemoClick("s4-pilot");
    }
    syncDemoPlayUI();
    return;
  }

  // SCENE 5 (0:25 - 0:31): AI Project Reviewer & Showcase AI
  if (t < 31) {
    sceneTag.textContent = "Scene 5 of 6";
    caption.textContent = "Step 5: AI Project Reviewer scores feasibility and drafts your Showcase AI pitch summary.";
    setDemoActiveSidebar("demoNavReviewer");
    setDemoInnerView("demoInnerReviewer");
    if (t < 25.8) {
      setDemoCursor(10, 65);
      if (t >= 25.3) triggerDemoClick("s5-rev");
    } else {
      setDemoCursor(62, 52);
    }
    if (t >= 25.6) {
      document.querySelectorAll(".demo-rev-bar").forEach((bar) => {
        bar.style.width = bar.dataset.w;
      });
    }
    syncDemoPlayUI();
    return;
  }

  // SCENE 6 (0:31 - 0:36): Innovation Connect & Challenges
  sceneTag.textContent = "Scene 6 of 6";
  caption.textContent = "Step 6: Connect with mentors, incubators, and live challenges—then build your own idea.";
  setDemoInnerView("demoInnerConnect");
  if (t < 33.4) {
    setDemoActiveSidebar("demoNavConnect");
    setDemoCursor(10, 74);
    if (t >= 31.3) triggerDemoClick("s6-connect");
  } else {
    setDemoActiveSidebar("demoNavChallenges");
    setDemoCursor(10, 82);
    if (t >= 33.6) triggerDemoClick("s6-challenges");
  }
  syncDemoPlayUI();
}

function demoLoop(timestamp) {
  if (!demoState.playing) return;
  if (!demoState.lastFrameTs) demoState.lastFrameTs = timestamp;
  const deltaSec = (timestamp - demoState.lastFrameTs) / 1000;
  demoState.lastFrameTs = timestamp;

  demoState.time += deltaSec;
  if (demoState.time >= DEMO_DURATION) {
    demoState.time = DEMO_DURATION;
    demoState.playing = false;
  }

  renderDemoAtTime(demoState.time);
  if (demoState.playing) {
    demoState.rafId = requestAnimationFrame(demoLoop);
  }
}

function openDemoModal() {
  document.getElementById("demoModal").hidden = false;
  replayDemo();
}

function closeDemoModal() {
  demoState.playing = false;
  if (demoState.rafId) cancelAnimationFrame(demoState.rafId);
  document.getElementById("demoModal").hidden = true;
}

function toggleDemoPlay() {
  if (demoState.time >= DEMO_DURATION) {
    replayDemo();
    return;
  }
  demoState.playing = !demoState.playing;
  syncDemoPlayUI();
  if (demoState.playing) {
    demoState.lastFrameTs = 0;
    demoState.rafId = requestAnimationFrame(demoLoop);
  }
}

function replayDemo() {
  if (demoState.rafId) cancelAnimationFrame(demoState.rafId);
  demoState.time = 0;
  demoState.lastClickKey = "";
  demoState.playing = true;
  demoState.lastFrameTs = 0;
  renderDemoAtTime(0);
  demoState.rafId = requestAnimationFrame(demoLoop);
}

// ============================================================
// 17. EVENT LISTENERS & INITIALIZATION
// ============================================================

function wireEvents() {
  // Landing page mobile menu
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileNavDrawer");
  mobileToggle.addEventListener("click", () => {
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileToggle.setAttribute("aria-expanded", String(isHidden));
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Buttons that launch Auth Modal
  [
    "navAuthBtn",
    "mobileAuthBtn",
    "heroGetStartedBtn",
    "ctaGetStartedBtn",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openAuthModal(id === "ctaGetStartedBtn" ? "signup" : "login"));
  });

  // Buttons that launch 24s Interactive Demo Player
  [
    "navWatchDemoBtn",
    "mobileWatchDemoBtn",
    "heroWatchDemoBtn",
    "ctaWatchDemoBtn",
    "workspaceWatchDemoBtn",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openDemoModal);
  });

  // Auth modal controls
  document.getElementById("closeAuthModalBtn").addEventListener("click", closeAuthModal);
  document.getElementById("tabLoginBtn").addEventListener("click", () => switchAuthTab("login"));
  document.getElementById("tabSignupBtn").addEventListener("click", () => switchAuthTab("signup"));
  document.getElementById("loginForm").addEventListener("submit", handleLogin);
  document.getElementById("signupForm").addEventListener("submit", handleSignup);
  document.getElementById("logoutBtn").addEventListener("click", handleLogout);

  // Demo player controls
  document.getElementById("closeDemoModalBtn").addEventListener("click", closeDemoModal);
  document.getElementById("demoPlayPauseBtn").addEventListener("click", toggleDemoPlay);
  document.getElementById("demoCenterPlayBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDemoPlay();
  });
  document.getElementById("demoViewport").addEventListener("click", (e) => {
    if (e.target.closest("#demoEndOverlay")) return;
    toggleDemoPlay();
  });
  document.getElementById("demoReplayBtn").addEventListener("click", replayDemo);
  document.getElementById("demoEndReplayBtn").addEventListener("click", replayDemo);
  document.getElementById("demoEndLoginBtn").addEventListener("click", () => {
    closeDemoModal();
    openAuthModal("login");
  });

  document.getElementById("demoScrubber").addEventListener("input", (e) => {
    demoState.time = Number(e.target.value);
    demoState.lastClickKey = "";
    renderDemoAtTime(demoState.time);
  });

  document.querySelectorAll(".demo-jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      demoState.time = Number(btn.dataset.jump);
      demoState.lastClickKey = "";
      renderDemoAtTime(demoState.time);
    });
  });

  // Escape key closes open modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("demoModal").hidden) closeDemoModal();
      if (!document.getElementById("authModal").hidden) closeAuthModal();
      if (!document.getElementById("applyModal").hidden) closeApplyModal();
    }
  });

  // Workspace sidebar & mobile drawer
  document.querySelectorAll(".sidebar-link[data-module]").forEach((btn) => {
    btn.addEventListener("click", () => switchModule(btn.dataset.module));
  });
  document.getElementById("sidebarBrandBtn").addEventListener("click", () => switchModule("dashboard"));
  document.getElementById("sidebarOpenBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("sidebarCloseBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  // Active project switcher
  document.getElementById("activeProjectSelect").addEventListener("change", (e) => {
    appState.workspace.activeProjectId = e.target.value;
    saveWorkspace();
    switchModule(appState.activeModule);
  });

  // Dashboard actions
  document.getElementById("dashNewIdeaBtn").addEventListener("click", () => switchModule("ideaspark"));
  document.getElementById("advanceStageBtn").addEventListener("click", () => {
    const active = getActiveProject();
    if (!active) return;
    active.stage = Math.min(6, active.stage + 1);
    saveWorkspace();
    renderDashboard();
    showToast(`Moved to Stage ${active.stage + 1}: ${INNOVATION_STAGES[active.stage]}`);
  });

  // IdeaSpark AI form
  document.getElementById("ideaSparkForm").addEventListener("submit", handleIdeaSparkSubmit);

  // Prototype Studio form & toolbar controls
  document.getElementById("prototypeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const prompt = document.getElementById("prototypePromptInput").value.trim();
    if (!prompt) return;
    generatePrototypeFromPrompt(prompt);
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.protoModeOverride = btn.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      const prompt = document.getElementById("prototypePromptInput").value.trim() || appState.protoCurrentPrompt;
      if (prompt) generatePrototypeFromPrompt(prompt);
    });
  });

  document.querySelectorAll("[data-frame]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.protoFrame = btn.dataset.frame;
      document.querySelectorAll("[data-frame]").forEach((b) => b.classList.toggle("active", b === btn));
      const frame = document.getElementById("prototypeFrame");
      frame.classList.toggle("mode-desktop", appState.protoFrame === "desktop");
      frame.classList.toggle("mode-mobile", appState.protoFrame === "mobile");
    });
  });

  // SkillMatch AI controls
  document.getElementById("findBestMatchesBtn").addEventListener("click", () => {
    const active = getActiveProject();
    if (!active) {
      showToast("Create an idea first so we can score teammates against its skills.");
      return;
    }
    appState.skillRanked = true;
    renderSkillMatch();
    showToast("Collaborators ranked by skill overlap.");
  });
  document.getElementById("skillSearchInput").addEventListener("input", (e) => {
    appState.skillSearch = e.target.value;
    renderSkillMatch();
  });
  document.querySelectorAll("[data-skill-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.skillCategory = btn.dataset.skillFilter;
      document.querySelectorAll("[data-skill-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      renderSkillMatch();
    });
  });

  // ProjectPilot AI controls
  document.getElementById("generateRoadmapTasksBtn").addEventListener("click", () => {
    const active = getActiveProject();
    if (!active) return;
    const generated = generateTailoredTasks(active);
    active.tasks = [...(active.tasks || []), ...generated];
    active.stage = Math.max(active.stage, 3);
    syncProjectCompletionStatus(active);
    saveWorkspace();
    renderProjectPilot();
    showToast(`Added ${generated.length} tailored roadmap tasks.`);
  });

  document.getElementById("addTaskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const active = getActiveProject();
    if (!active) {
      showToast("Create an idea first before adding tasks.");
      return;
    }
    const title = document.getElementById("newTaskTitleInput").value.trim();
    const priority = document.getElementById("newTaskPrioritySelect").value;
    if (!title) return;
    active.tasks = active.tasks || [];
    active.tasks.push({ id: `task-${Date.now()}`, title, priority, status: "todo" });
    syncProjectCompletionStatus(active);
    saveWorkspace();
    e.target.reset();
    renderProjectPilot();
  });

  // Reviewer pitch generator
  document.getElementById("generatePitchBtn").addEventListener("click", () => {
    const active = getActiveProject();
    if (!active) return;
    appState.latestPitch = buildOneMinutePitch(active);
    active.stage = Math.max(active.stage, 6);
    saveWorkspace();
    renderReviewer();
    showToast("1-minute showcase pitch generated.");
  });

  // Innovation Connect controls
  document.getElementById("connectSearchInput").addEventListener("input", (e) => {
    appState.connectSearch = e.target.value;
    renderConnectDirectory();
  });
  document.querySelectorAll("[data-connect-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.connectCategory = btn.dataset.connectFilter;
      document.querySelectorAll("[data-connect-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      renderConnectDirectory();
    });
  });

  // Apply modal controls
  document.getElementById("closeApplyModalBtn").addEventListener("click", closeApplyModal);
  document.getElementById("applyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const org = appState.pendingApplyOrg;
    if (!org) return;
    if (!appState.workspace.appliedOrgIds.includes(org.id)) {
      appState.workspace.appliedOrgIds.push(org.id);
    }
    appState.workspace.applications.push({
      orgId: org.id,
      orgName: org.name,
      projectTitle: document.getElementById("applyProjectTitle").value.trim(),
      supportNeeded: document.getElementById("applyFundingGoal").value,
      summary: document.getElementById("applyPitchSummary").value.trim(),
      submittedAt: Date.now(),
    });
    const active = getActiveProject();
    if (active) active.stage = Math.max(active.stage, 6);
    saveWorkspace();
    closeApplyModal();
    renderConnectDirectory();
    showToast(`Pitch application submitted to ${org.name}.`);
  });
}

function initApp() {
  initStarfield();
  wireEvents();

  // Restore active session if user previously logged in
  const savedEmail = localStorage.getItem(STORAGE_SESSION_KEY);
  if (savedEmail) {
    const users = loadUsers();
    const found = users.find((u) => u.email.toLowerCase() === savedEmail.toLowerCase());
    if (found) {
      appState.currentUser = found;
      appState.workspace = loadWorkspace(found.email);
      showWorkspaceView();
      return;
    }
  }
  showLandingView();
}

document.addEventListener("DOMContentLoaded", initApp);
