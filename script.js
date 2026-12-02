const link = document.querySelector("#palette");
const button = document.querySelector("#theme");
const typeLink = document.querySelector("#type");
const readModeButton = document.querySelector("#readingmode");

button.addEventListener("click", function () {
  const isDark = link.getAttribute("href") === "dark.css";
  //link.setAttribute("href", dark ? "light.css" : "dark.css");
  if (isDark) {
    link.setAttribute("href", "light.css");
    button.textContent = "Dark Mode";
  } else {
    link.setAttribute("href", "dark.css");
    button.textContent = "Light Mode";
  }
});

readModeButton.addEventListener("click", function () {
  const mode = typeLink.getAttribute("href") === "readmode.css";

  if (mode) {
    typeLink.setAttribute("href", "type.css");
    readModeButton.textContent = "Reading mode";
  } else {
    typeLink.setAttribute("href", "readmode.css");
    readModeButton.textContent = "Normal mode";
  }
});

// -----------filter--------------
const buttons = document.querySelectorAll(".project-filter button");
const projects = document.querySelectorAll(".project");
const status = document.querySelector(".filter-status");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visible = 0;

    // Mark only the clicked button as active
    buttons.forEach((b) => b.setAttribute("aria-pressed", b === button));

    // Show projects that match; a project can have several categories separated by spaces
    projects.forEach((project) => {
      const categories = project.dataset.category.split(" ");
      const match = filter === "all" || categories.includes(filter);
      project.hidden = !match;
      if (match) visible++;
    });

    status.textContent = `Showing ${visible} ${visible === 1 ? "project" : "projects"}`;
  });
});
