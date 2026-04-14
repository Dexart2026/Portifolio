const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const trigger = window.innerHeight * 0.88;

    reveals.forEach((element) => {
        const top = element.getBoundingClientRect().top;
        if (top < trigger) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const projectData = {
    dexflix: {
        title: "Dexflix",
        cover: "./imagens/Dexflix-capa.png",
        coverAlt: "Capa do projeto Dexflix",
        description:
            "Projeto inspirado em plataformas de streaming para praticar layout moderno, organização de catálogo, área de perfis, cards interativos e responsividade. A proposta foi desenvolver uma interface com identidade própria, inspirada em serviços reais de streaming.",
        techs: ["HTML", "CSS", "JavaScript", "Responsivo"],
        gallery: [
            "./imagens/Print1-dexflix.png",
            "./imagens/Print2-dexflix.png",
            "./imagens/Print3-dexflix.png"
        ],
        links: [
            { label: "Abrir projeto", url: "https://dexart2026.github.io/Dex-Alura/" },
            { label: "GitHub", url: "https://github.com/Dexart2026/Dex-Alura" }
        ],
        video: "https://www.youtube.com/embed/Vg5FPEY0sKE"
    },

    clima: {
        title: "Weather App",
        cover: "./imagens/Climaapp-capa.png",
        coverAlt: "Capa do projeto Weather App",
        description:
            "Aplicação desenvolvida com consumo de API para mostrar informações climáticas em tempo real. O projeto inclui busca por cidade, previsão, máxima e mínima, melhorias visuais, dark mode e foco em experiência do usuário.",
        techs: ["HTML", "CSS", "JavaScript", "API"],
        gallery: [
            "./imagens/Print1-climaapp.png",
            "./imagens/Print2-climaapp.png",
            "./imagens/Print3-climaapp.png"
        ],
        links: [
            { label: "Abrir projeto", url: "https://dexart2026.github.io/Weather-Dex/" },
            { label: "GitHub", url: "https://github.com/Dexart2026/Weather-Dex" }
        ],
        video: "https://www.youtube.com/embed/W4dZeWB68bY"
    },

    barbearia: {
        title: "Barbearia Imperial",
        cover: "./imagens/barber-capa.png",
        coverAlt: "Capa do projeto Barbearia Imperial",
        description:
            "Landing page desenvolvida para uma barbearia, com foco em visual moderno, apresentação de serviços, animações suaves, botão de WhatsApp e experiência responsiva em diferentes telas.",
        techs: ["HTML", "CSS", "JavaScript", "Landing Page"],
        gallery: [
            "./imagens/Print1-barber.png",
            "./imagens/Print2-barber.png",
            "./imagens/Print3-barber.png"
        ],
        links: [
            { label: "Abrir projeto", url: "https://dexart2026.github.io/Dex-land-page/" },
            { label: "GitHub", url: "https://github.com/Dexart2026/Dex-land-page" }
        ],
        video: "https://www.youtube.com/embed/wzVAyFta49g"
    },

    listadex: {
        title: "Listadex",
        cover: "./imagens/Lista-capa.png",
        coverAlt: "Capa do projeto Listadex",
        description:
            "Aplicação de produtividade desenvolvida com HTML, CSS e JavaScript, com recursos como filtros, busca, categorias, prioridade, data limite, drag and drop, dark mode e persistência com localStorage.",
        techs: ["HTML", "lógica de dados", "JavaScript", "localStorage"],
        gallery: [
            "./imagens/Print1-lista.png",
            "./imagens/Print2-lista.png",
            "./imagens/Print3-lista.png"
        ],
        links: [
            { label: "Abrir projeto", url: "https://dexart2026.github.io/Listadex/" },
            { label: "GitHub", url: "https://github.com/Dexart2026/Listadex" }
        ],
        video: "https://www.youtube.com/embed/kUvhN1mq9Vo"
    }
};

const modal = document.getElementById("projectModal");
const modalBackdrop = document.getElementById("projectModalBackdrop");
const modalClose = document.getElementById("projectModalClose");
const modalCover = document.getElementById("modalCover");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTechs = document.getElementById("modalTechs");
const modalGallery = document.getElementById("modalGallery");
const modalLinks = document.getElementById("modalLinks");
const modalVideo = document.getElementById("modalVideo");

function openProjectModal(projectKey) {
    const project = projectData[projectKey];
    if (!project || !modal) return;

    modalCover.src = project.cover;
    modalCover.alt = project.coverAlt;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalTechs.innerHTML = "";
    project.techs.forEach((tech) => {
        const span = document.createElement("span");
        span.textContent = tech;
        modalTechs.appendChild(span);
    });

    modalGallery.innerHTML = "";
    project.gallery.forEach((image, index) => {
        const img = document.createElement("img");
        img.src = image;
        img.alt = `${project.title} - mídia ${index + 1}`;
        img.loading = "lazy";
        modalGallery.appendChild(img);
    });

    modalLinks.innerHTML = "";
    project.links.forEach((link) => {
        const a = document.createElement("a");
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = link.label;
        modalLinks.appendChild(a);
    });

    modalVideo.innerHTML = "";
    if (project.video) {
        const iframe = document.createElement("iframe");
        iframe.src = project.video;
        iframe.title = `Vídeo do projeto ${project.title}`;
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        modalVideo.appendChild(iframe);
    } else {
        modalVideo.innerHTML = "<p>Vídeo em breve.</p>";
    }

    modal.classList.add("active");
    document.body.classList.add("modal-open");
    modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
    modal.setAttribute("aria-hidden", "true");
    modalVideo.innerHTML = "";
}

document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
        const projectKey = button.dataset.project;
        openProjectModal(projectKey);
    });
});

if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
}

if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeProjectModal);
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("active")) {
        closeProjectModal();
    }
});

const techCarousel = document.getElementById("techCarousel");
const techPrev = document.getElementById("techPrev");
const techNext = document.getElementById("techNext");
const techItems = document.querySelectorAll(".tech-class");

function updateActiveTech() {
    if (!techCarousel || !techItems.length) return;

    const carouselCenter = techCarousel.scrollLeft + techCarousel.offsetWidth / 2;

    let closestItem = null;
    let closestDistance = Infinity;

    techItems.forEach((item) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const distance = Math.abs(carouselCenter - itemCenter);

        item.classList.remove("active");

        if (distance < closestDistance) {
            closestDistance = distance;
            closestItem = item;
        }
    });

    if (closestItem) {
        closestItem.classList.add("active");
    }
}

function scrollTech(direction) {
    if (!techCarousel) return;

    const activeItem = techCarousel.querySelector(".tech-class.active");
    const items = Array.from(techItems);

    let currentIndex = items.indexOf(activeItem);
    if (currentIndex === -1) currentIndex = 0;

    let nextIndex = currentIndex + direction;
    nextIndex = Math.max(0, Math.min(nextIndex, items.length - 1));

    const target = items[nextIndex];
    if (!target) return;

    const scrollPosition =
        target.offsetLeft - techCarousel.offsetWidth / 2 + target.offsetWidth / 2;

    techCarousel.scrollTo({
        left: scrollPosition,
        behavior: "smooth"
    });
}

if (techCarousel && techPrev && techNext) {
    techPrev.addEventListener("click", () => scrollTech(-1));
    techNext.addEventListener("click", () => scrollTech(1));

    techCarousel.addEventListener("scroll", () => {
        window.requestAnimationFrame(updateActiveTech);
    });

    window.addEventListener("load", () => {
        updateActiveTech();

        const firstItem = techItems[0];
        if (firstItem) {
            const initialScroll =
                firstItem.offsetLeft - techCarousel.offsetWidth / 2 + firstItem.offsetWidth / 2;

            techCarousel.scrollTo({
                left: Math.max(0, initialScroll),
                behavior: "auto"
            });

            updateActiveTech();
        }
    });

    window.addEventListener("resize", updateActiveTech);
}