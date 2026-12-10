// Module search functionality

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


// Interactive project filtering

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

        // Remove active state from all buttons
        projectButtons.forEach(function (btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        // Highlight the selected button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Show or hide projects based on the category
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

        // Update the number of visible projects
        projectCount.textContent =
            "Showing " + visibleProjects + " of " +
            projectItems.length + " projects";

    });

});
