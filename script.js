
console.log("JS connected!");

// 1. PROJECT DATA

const projects = [
    {
        id: 1,
        title: "Portfolio Website",
        tech: "HTML/CSS"
    },
    {
        id: 2,
        title: "Educational Game",
        tech: "Python"
    },
    {
        id: 3,
        title: "Interactive Website",
        tech: "JavaScript"
    },
    {
        id: 4,
        title: "Student Research",
        tech: "Education"
    }
];

// 2. CREATE PROJECT CARD

function createProjectCard(project) {
    return `
        <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.tech}</p>
        </article>
    `;
}

// 3. GET HTML ELEMENTS

const container = document.querySelector('#projects-container');
const searchInput = document.querySelector('#search-input');

// 4. RENDER PROJECTS

function renderProjects(list) {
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

// Display all projects

renderProjects(projects);

// 5. SEARCH FILTER

if (searchInput) {
    searchInput.addEventListener('input', () => {
        const value = searchInput.value.trim().toLowerCase();

        const filtered = projects.filter(project =>
            project.title.toLowerCase().includes(value) ||
            project.tech.toLowerCase().includes(value)
        );

        renderProjects(filtered);
    });
}

// 6. THEME TOGGLE

const themeBtn = document.querySelector('#theme-toggle');

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
    });
}

// 7. MODAL WINDOW

const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');
const nameInput = document.querySelector('#user-name');

if (openBtn && closeBtn && modal) {

    openBtn.addEventListener('click', () => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');

        if (nameInput) {
            nameInput.focus();
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        openBtn.focus();
    });

    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            modal.classList.contains('is-open')
        ) {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            openBtn.focus();
        }
    });
}

// 8. FORM VALIDATION

const form = document.querySelector('#contact-form');

if (form && nameInput && modal && openBtn) {

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (nameInput.value.trim().length < 2) {
            alert("Name must contain at least 2 characters");
        } else {
            alert("Form submitted successfully!");

            form.reset();

            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');

            openBtn.focus();
        }
    });
}

