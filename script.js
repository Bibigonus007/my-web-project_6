
console.log("JS connected!");

// 1. PROJECT DATA

const projects = [
    {
        id: 1,
        title: "Portfolio Website",
        tech: "HTML/CSS",
        year: 2024
    },
    {
        id: 2,
        title: "Educational Game",
        tech: "Python",
        year: 2025
    },
    {
        id: 3,
        title: "Interactive Website",
        tech: "JavaScript",
        year: 2026
    },
    {
        id: 4,
        title: "Student Research",
        tech: "Education",
        year: 2026
    }
];

// 2. CREATE PROJECT CARD

function createProjectCard(project) {
    return `
        <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.tech}</p>
            <p class="project-year">Year: ${project.year}</p>
        </article>
    `;
}

// 3. GET HTML ELEMENTS

const container = document.querySelector('#projects-container');
const searchInput = document.querySelector('#search-input');
const sortButton = document.querySelector('#sort-projects');

let sortDirection = null;

// 4. GET PROJECTS IN THE SELECTED ORDER

function getVisibleProjects() {
    const value = searchInput
        ? searchInput.value.trim().toLowerCase()
        : '';

    let visibleProjects = projects.filter(project =>
        project.title.toLowerCase().includes(value) ||
        project.tech.toLowerCase().includes(value)
    );

    // Sort a copy so the original projects array is not changed.
    if (sortDirection !== null) {
        visibleProjects = [...visibleProjects].sort((a, b) => {
            return sortDirection === 'newest'
                ? b.year - a.year
                : a.year - b.year;
        });
    }

    return visibleProjects;
}

// 5. RENDER PROJECTS

function renderProjects(list = getVisibleProjects()) {
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML =
            '<p class="empty">Nothing found</p>';
        return;
    }

    container.innerHTML = list
        .map(project => createProjectCard(project))
        .join('');
}

renderProjects();

// 6. SEARCH FILTER

if (searchInput) {
    searchInput.addEventListener('input', () => {
        renderProjects();
    });
}

// 7. SORT PROJECTS BY YEAR

if (sortButton) {
    sortButton.addEventListener('click', () => {
        sortDirection = sortDirection === 'newest'
            ? 'oldest'
            : 'newest';

        sortButton.textContent = sortDirection === 'newest'
            ? 'Sort by year: newest first'
            : 'Sort by year: oldest first';

        renderProjects();
    });
}

// 8. THEME TOGGLE

const themeBtn = document.querySelector('#theme-toggle');

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
    });
}

// 9. MODAL WINDOW

const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');
const nameInput = document.querySelector('#user-name');

function closeModal() {
    if (!modal || !openBtn) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    openBtn.focus();
}

if (openBtn && closeBtn && modal) {
    openBtn.addEventListener('click', () => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');

        if (nameInput) {
            nameInput.focus();
        }
    });

    closeBtn.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            modal.classList.contains('is-open')
        ) {
            closeModal();
        }
    });
}

// 10. FORM VALIDATION

const form = document.querySelector('#contact-form');

if (form && nameInput && modal && openBtn) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (nameInput.value.trim().length < 2) {
            alert("Name must contain at least 2 characters");
        } else {
            alert("Form submitted successfully!");

            form.reset();
            
            closeModal();
        }
    });
}
