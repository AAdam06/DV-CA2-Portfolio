
const moduleSearch = document.getElementById("moduleSearch");
const moduleRows = document.querySelectorAll("#moduleTable tbody tr");
const moduleCount = document.getElementById("moduleCount");

function filterModules() {
    const searchTerm = moduleSearch.value.toLowerCase().trim();
    let visibleModules = 0;

    moduleRows.forEach(function (row) {
        const moduleText = row.textContent.toLowerCase();
        const matches = moduleText.includes(searchTerm);

        row.style.display = matches ? "" : "none";

        if (matches) {
            visibleModules++;
        }
    });

    if (moduleCount) {
        moduleCount.textContent =
            "Showing " + visibleModules + " of " +
            moduleRows.length + " modules";
    }
}

moduleSearch.addEventListener("input", filterModules);

filterModules();

const projectButtons = document.querySelectorAll(
    "#projectFilters button"
);

const projectItems = document.querySelectorAll(
    ".project-item"
);

const projectCount = document.getElementById("projectCount");

projectButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;
        let visibleProjects = 0;

        projectButtons.forEach(function (btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        projectItems.forEach(function (project) {

            const projectCategory = project.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                project.classList.remove("d-none");
                visibleProjects++;
            } else {
                project.classList.add("d-none");
            }

        });

        projectCount.textContent =
            "Showing " + visibleProjects + " of " +
            projectItems.length + " projects";

    });

});
