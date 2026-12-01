const phases = [
  {
    title: "Plan the product",
    tasks: [
      "Confirm the MVP: landing page, account access, dashboard, career selection, skill assessment, gap analysis and roadmap.",
      "Choose the first target careers and define the skills required for each one.",
      "Write the main user journey and decide what each screen must do."
    ]
  },
  {
    title: "Prepare the development environment",
    tasks: [
      "Install the Node.js LTS version and verify node -v and npm -v in the VS Code terminal.",
      "Create a React project with Vite, install dependencies and run the local development server.",
      "Install Python and prepare a virtual environment before starting backend development."
    ]
  },
  {
    title: "Design the user experience",
    tasks: [
      "Choose a visual system: light background, navy text, blue/indigo accents and consistent spacing.",
      "Plan the landing page, login, dashboard, assessment, skill-gap and roadmap layouts.",
      "Plan navigation, responsive layouts, loading states, empty states and form validation."
    ]
  },
  {
    title: "Build the frontend",
    tasks: [
      "Create reusable components such as Navbar, Sidebar, Button, Card, ProgressBar and SkillSelector.",
      "Build the landing page, authentication screens, dashboard, career selection, assessment and roadmap.",
      "Use React Router for navigation and controlled forms for user input.",
      "Use sample data first so the interface can be tested before backend integration."
    ]
  },
  {
    title: "Build the backend and database",
    tasks: [
      "Create a Flask backend with separate routes, models and services.",
      "Design database tables for users, careers, skills, career requirements, assessments and progress.",
      "Create REST API endpoints for accounts, careers, assessments, analysis and roadmap progress.",
      "Validate input, hash passwords, configure CORS and keep secrets in environment variables."
    ]
  },
  {
    title: "Connect frontend and backend",
    tasks: [
      "Connect React pages to Flask APIs and handle loading, success and error responses.",
      "Test the full journey: sign up, select career, submit skills, view gaps and open the roadmap.",
      "Confirm that user data is saved and remains available after refreshing the page."
    ]
  },
  {
    title: "Add skill-gap logic and AI",
    tasks: [
      "Compare the student's self-rated skill levels with the target career's required levels.",
      "Show missing skills, gap size and priority in a clear visual report.",
      "Add AI-generated explanations and learning suggestions after the rules-based analysis works.",
      "Call AI services from the backend; never expose API keys in frontend code."
    ]
  },
  {
    title: "Test, polish and deploy",
    tasks: [
      "Test forms, navigation, authentication, calculations, API errors and mobile layouts.",
      "Fix bugs, improve accessibility and remove unused code.",
      "Deploy the frontend and backend with production environment variables and persistent data storage."
    ]
  },
  {
    title: "Publish on GitHub",
    tasks: [
      "Create a public repository with a clear name, description and useful README.",
      "Add screenshots, features, technology stack, setup instructions and the live demo link.",
      "Add a .gitignore and never commit passwords, API keys or private user data."
    ]
  }
];

const phaseList = document.getElementById("phaseList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const taskCount = document.getElementById("taskCount");
const totalTasks = phases.reduce((total, phase) => total + phase.tasks.length, 0);

function renderPhases() {
  phaseList.innerHTML = "";

  phases.forEach((phase, phaseIndex) => {
    const details = document.createElement("details");
    details.className = "phase";
    if (phaseIndex === 0) details.open = true;

    const summary = document.createElement("summary");
    const number = String(phaseIndex + 1).padStart(2, "0");
    summary.innerHTML = `
      <span class="phase-number">${number}</span>
      <span class="phase-title">${phase.title}</span>
      <span class="phase-meta" data-phase-meta="${phaseIndex}">0 / ${phase.tasks.length} complete</span>
      <span class="chevron">›</span>
    `;

    const taskContainer = document.createElement("div");
    taskContainer.className = "phase-tasks";

    phase.tasks.forEach((task, taskIndex) => {
      const label = document.createElement("label");
      label.className = "task";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.phase = phaseIndex;
      checkbox.dataset.task = taskIndex;
      checkbox.addEventListener("change", updateProgress);

      const text = document.createElement("span");
      text.textContent = task;

      label.append(checkbox, text);
      taskContainer.appendChild(label);
    });

    details.append(summary, taskContainer);
    phaseList.appendChild(details);
  });

  updateProgress();
}

function updateProgress() {
  const checkboxes = [...document.querySelectorAll(".task input")];
  const completed = checkboxes.filter((checkbox) => checkbox.checked).length;
  const percent = Math.round((completed / totalTasks) * 100);

  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
  taskCount.textContent = `${completed} / ${totalTasks} tasks`;

  checkboxes.forEach((checkbox) => {
    checkbox.closest(".task").classList.toggle("completed", checkbox.checked);
  });

  phases.forEach((phase, index) => {
    const phaseChecks = checkboxes.filter((checkbox) => Number(checkbox.dataset.phase) === index);
    const phaseCompleted = phaseChecks.filter((checkbox) => checkbox.checked).length;
    const meta = document.querySelector(`[data-phase-meta="${index}"]`);
    meta.textContent = `${phaseCompleted} / ${phase.tasks.length} complete`;
  });
}

renderPhases();
