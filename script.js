// DOM References

const root = document.documentElement;
const themeButton = document.querySelector("#theme-button");

const projectCards = document.querySelectorAll(".project-card");
const projectsHeading = document.querySelector("#projects-heading");
const filterButtons = document.querySelectorAll(".filter-button");

// Functions

function setCardVisibility(card, isVisible) {
    card.classList.toggle("hidden", !isVisible);
}

function updateProjectCount() {
    const visibleCards = document.querySelectorAll(".project-card:not(.hidden)");

    projectsHeading.textContent = `Projects (${visibleCards.length})`;
}

function filterProjects(engine) {

    projectCards.forEach((card) => {
        const matchesEngine = engine === "All" || card.dataset.engine === engine;

        setCardVisibility(card, matchesEngine);
    })

    updateProjectCount();
}

function applyTheme(theme) {
    const isLightTheme = theme === "light";

    root.classList.toggle("light-theme", isLightTheme);

    themeButton.textContent = isLightTheme ? "Dark Mode" : "Light Mode";
}

function loadTheme() {

    try {
        const savedTheme = localStorage.getItem("theme");

        applyTheme(savedTheme === "light" ? "light" : "dark");
    } catch (error) {
        console.warn("Unable to load theme:", error);

        applyTheme("dark");
    }
}

function saveTheme(theme) {
    
    try {
        localStorage.setItem("theme", theme);
    } catch (error) {
        console.warn("Unable to save theme:", error);
    }
}

function setActiveFilter(selectedButton) {

    filterButtons.forEach((button) => {
        const isActive = button === selectedButton;


        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", String(isActive));
    })
}

function initialize() {
    updateProjectCount();
    loadTheme();
}

// Main Code

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterProjects(button.dataset.filter);
        setActiveFilter(button);
    });
});

themeButton.addEventListener("click", () => {
    const isLightTheme = root.classList.contains("light-theme");

    const nextTheme = isLightTheme ? "dark" : "light";

    applyTheme(nextTheme);
    saveTheme(nextTheme);
});

initialize();