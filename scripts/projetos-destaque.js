const FEATURED_PROJECTS_SHOWN = 3;
const FEATURED_PROJECTS_FETCHED = 20;

function createFeaturedProjectCard(project) {
    const card = createElement("div", "card project-card");
    card.append(createElement("h3", null, project.title), createElement("p", null, project.description));
    if (project.technologies.length > 0) {
        card.append(createTechnologyTags(project.technologies, 3));
    }

    const footer = createElement("div", "project-footer");
    const link = createElement("a", "btn btn-outline", "Ver projeto \u2192");
    link.href = projectDetailsUrl(project.id);
    footer.append(createElement("span", "openings", openVacanciesLabel(project.open_vacancies)), link);
    card.append(footer);
    return card;
}

async function loadFeaturedProjects() {
    const grid = document.querySelector("#projetos .projects-grid");
    try {
        const projects = await apiFetch(`/projects?status=OPEN&limit=${FEATURED_PROJECTS_FETCHED}`);
        const featured = projects
            .filter((project) => project.open_vacancies > 0)
            .slice(0, FEATURED_PROJECTS_SHOWN);
        if (featured.length > 0) {
            grid.replaceChildren(...featured.map(createFeaturedProjectCard));
        }
    } catch (error) {
        console.error("Não foi possível carregar os projetos em destaque:", error.message);
    }
}

loadFeaturedProjects();
