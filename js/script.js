// Search and filter projects
const search = document.getElementById("projectSearch");
const category = document.getElementById("projectCategory");
const projects = document.getElementsByClassName("project-item");
const count = document.getElementById("projectCount");
const emptyMessage = document.getElementById("noProjects");

function filterProjects() {
    let word = search.value.toLowerCase().trim();
    let visible = 0;

    for (let i = 0; i < projects.length; i++) {
        let project = projects[i];
        let text = project.textContent + " " + project.getAttribute("data-keywords");
        let projectCategory = project.getAttribute("data-category");
        let matchesSearch = text.toLowerCase().includes(word);
        let matchesCategory = category.value === "all" || category.value === projectCategory;

        if (matchesSearch && matchesCategory) {
            project.classList.remove("d-none");
            visible++;
        } else {
            project.classList.add("d-none");
        }
    }

    count.textContent = "Showing " + visible + " of " + projects.length + " projects";

    if (visible === 0) {
        emptyMessage.classList.remove("d-none");
    } else {
        emptyMessage.classList.add("d-none");
    }
}

search.addEventListener("input", filterProjects);
category.addEventListener("change", filterProjects);
filterProjects();


// Copy email address
function copyEmail() {
    let email = "calumgreene59@gmail.com";
    let message = document.getElementById("copyMessage");

    if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function () {
            message.textContent = "Email copied!";
        }).catch(function () {
            message.textContent = "Please select and copy the email address above.";
        });
    } else {
        message.textContent = "Please select and copy the email address above.";
    }
}
