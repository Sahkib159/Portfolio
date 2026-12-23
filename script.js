
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

const commands = {
  help: () => [
    "Available commands:",
    "about    - Learn about Sahkib Ahad Chowdhury",
    "skills   - View technical skills",
    "projects - Jump to projects",
    "contact  - Get in touch",
    "clear    - Clear terminal output",
    "help     - Show available commands"
  ],

  about: () => [
    "Name: Sahkib Ahad Chowdhury",
    "Role: CSE Undergraduate",
    "Goal: Become a Full-Stack Developer",
    "Currently learning and building projects."
  ],

  skills: () => [
    "HTML | CSS | JavaScript | React | TypeScript",
    "Python | FastAPI | REST APIs | Java | JavaFX",
    "SQL | Linux | Git | GitHub",
    "Currently expanding my full-stack development skills."
  ],

  projects: () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth"
    });
    return ["Navigating to projects..."];
  },

  contact: () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth"
    });
    return ["Navigating to contact..."];
  }
};

function addLine(text) {
  const line = document.createElement("p");
  line.textContent = text;
  terminalOutput.appendChild(line);
}

terminalForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const command = terminalInput.value.trim().toLowerCase();

  if (!command) return;

  addLine(`visitor@sahkib:~$ ${command}`);

  if (command === "clear") {
    terminalOutput.replaceChildren();
    terminalInput.value = "";
    return;
  }

  if (commands[command]) {
    commands[command]().forEach(addLine);
  } else {
    addLine(`Command not found: ${command}`);
    addLine("Type 'help' to see available commands.");
  }

  terminalInput.value = "";
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});


// Project search: filter the featured, source-linked project cards.
const projectSearch = document.getElementById("project-search");
const projectGrid = document.getElementById("projects-grid");
const projectCount = document.getElementById("project-count");

if (projectSearch && projectGrid && projectCount) {
  const projectCards = Array.from(projectGrid.querySelectorAll(".project-card"));

  function filterProjects() {
    const query = projectSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const matches = card.textContent.toLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    projectCount.textContent = query
      ? `Showing ${visibleCount} of ${projectCards.length} projects`
      : `Showing all ${projectCards.length} projects`;
  }

  projectSearch.addEventListener("input", filterProjects);
  filterProjects();
}
