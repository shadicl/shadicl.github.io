console.log("Portfolio loaded successfully!");

const projects = [
    {
        name: "Difficulty Chart",
        engine: "Roblox",
        language: "Luau"
    },

    {
        name: "Universal Survival",
        engine: "Roblox",
        language: "Luau"
    },

    {
        name: "Skeplete",
        engine: "Unity 2D",
        language: "C#"
    },

    {
        name: "Natural Volcano Survival",
        engine: "Unity 2D",
        language: "C#"
    },

    {
        name: "The Unseen",
        engine: "Unreal Engine",
        language: "Blueprints"
    }
]

function getProjectsByEngine(engine) {
    return projects.filter(project => project.engine === engine);
}

function getProjectsByLanguage(language) {
    return projects.filter(project => project.language === language);
}

function setCardVisibility(card, isVisible) {
    card.classList.toggle("hidden", !isVisible);
}

function filterProjects(engine) {

    projectCards.forEach((card) => {
        const matchesEngine = engine === "All" || card.dataset.engine === engine;

        setCardVisibility(card, matchesEngine);
    })

    const visibleCards = document.querySelectorAll(".project-card:not(.hidden)");

    projectsHeading.textContent = `Projects (${visibleCards.length})`;
}

const projectCards = document.querySelectorAll(".project-card");

console.log(projectCards.length); // 5

const projectsHeading = document.querySelector("#projects-heading");

projectsHeading.textContent = `Projects (${projects.length})`;

const firstCard = document.querySelector(".project-card");

const filterButtons = document.querySelectorAll(".filter-button");

function setActiveFilter(selectedButton) {

    filterButtons.forEach((button) => {
        button.classList.toggle("active", button === selectedButton);
    })
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterProjects(button.dataset.filter);
        setActiveFilter(button);
    });
});

console.log(firstCard.dataset.engine);
console.log(firstCard.dataset.language);

projectCards.forEach((card) => {
    
    console.log(card.dataset.engine);

    if (card.dataset.engine == "Roblox") {
        console.log(card.dataset.engine);
    }
});

const root = document.documentElement;
const themeButton = document.querySelector("#theme-button");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    root.classList.add("light-theme");
    themeButton.textContent = "Dark Mode";
}

themeButton.addEventListener("click", () => {
    const isLightTheme = root.classList.toggle("light-theme");

    themeButton.textContent = isLightTheme ? "Dark Mode" : "Light Mode";

    localStorage.setItem("theme", isLightTheme ? "light" : "dark");
});