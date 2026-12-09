// 1. CONTADOR DE GRABACIÓN (REC)

let seconds = 0;
const recordingTime = document.getElementById("recordingTime");

function updateRecordingTime() {
    seconds++;
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    recordingTime.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(remainingSeconds).padStart(2, "0")}`;
}

setInterval(updateRecordingTime, 1000);

// 2. SISTEMA DE HABILIDADES (SKILL TREE)

const skillLevels = [
    {
        level: "LEVEL 01",
        category: "PROGRAMMING",
        subtitle: "CORE SYSTEMS // AVAILABLE SKILLS",
        skills: [
            {
                name: "Java",
                icon: "J",
                status: "EN FORMACIÓN",
                description: "Programación orientada a objetos y desarrollo de aplicaciones utilizando Java."
            },
            {
                name: "JavaScript",
                icon: "JS",
                status: "EN PRÁCTICA",
                description: "Lógica de programación, interactividad y manipulación del DOM para aplicaciones web."
            },
            {
                name: "HTML5",
                icon: "5",
                status: "EN PRÁCTICA",
                description: "Estructuración de páginas web mediante HTML semántico."
            },
            {
                name: "CSS3",
                icon: "3",
                status: "EN PRÁCTICA",
                description: "Diseño de interfaces, estilos visuales y adaptación responsive."
            }
        ]
    },
    {
        level: "LEVEL 02",
        category: "DATABASE",
        subtitle: "DATA MANAGEMENT // AVAILABLE SKILLS",
        skills: [
            {
                name: "PostgreSQL",
                icon: "P",
                status: "EN APRENDIZAJE",
                description: "Gestión de bases de datos relacionales utilizando PostgreSQL."
            },
            {
                name: "SQL",
                icon: "DB",
                status: "EN APRENDIZAJE",
                description: "Consultas, manipulación y organización de información en bases de datos."
            }
        ]
    },
    {
        level: "LEVEL 03",
        category: "TOOLS",
        subtitle: "SURVIVAL EQUIPMENT // AVAILABLE SKILLS",
        skills: [
            {
                name: "Git",
                icon: "G",
                status: "EN PRÁCTICA",
                description: "Control de versiones y seguimiento de cambios en proyectos."
            },
            {
                name: "GitHub",
                icon: "GH",
                status: "EN PRÁCTICA",
                description: "Gestión de repositorios y publicación de proyectos."
            },
            {
                name: "VS Code",
                icon: "VS",
                status: "UTILIZANDO",
                description: "Entorno de desarrollo para trabajar en proyectos web."
            },
            {
                name: "IntelliJ IDEA",
                icon: "IJ",
                status: "UTILIZANDO",
                description: "Entorno de desarrollo utilizado para programación Java."
            }
        ]
    }
];

const levelButtons = document.querySelectorAll(".level-button");
const levelSkills = document.getElementById("levelSkills");
const currentLevel = document.getElementById("currentLevel");
const currentCategory = document.getElementById("currentCategory");
const currentSubtitle = document.getElementById("currentSubtitle");
const technologyName = document.getElementById("technologyName");
const technologyDescription = document.getElementById("technologyDescription");

function selectTechnology(skill, button) {
    document.querySelectorAll(".technology").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");
    technologyName.textContent = skill.name;
    technologyDescription.textContent = skill.description;
}

function renderLevelContent(levelIndex) {
    const selectedLevel = skillLevels[levelIndex];

    currentLevel.textContent = selectedLevel.level;
    currentCategory.textContent = selectedLevel.category;
    currentSubtitle.textContent = selectedLevel.subtitle;

    levelSkills.innerHTML = "";

    selectedLevel.skills.forEach(skill => {
        const button = document.createElement("button");
        button.classList.add("technology");

        button.innerHTML = `
            <span class="technology-icon">${skill.icon}</span>
            <span class="technology-name">${skill.name}</span>
            <span class="technology-status">${skill.status}</span>
            <span class="technology-arrow">↗</span>
        `;

        button.addEventListener("click", () => {
            selectTechnology(skill, button);
        });

        levelSkills.appendChild(button);
    });

    const firstSkill = selectedLevel.skills[0];
    const firstButton = levelSkills.querySelector(".technology");
    selectTechnology(firstSkill, firstButton);
}

function showLevel(levelIndex, animate = true) {
    levelButtons.forEach(button => button.classList.remove("active"));
    levelButtons[levelIndex].classList.add("active");

    if (!animate) {
        renderLevelContent(levelIndex);
        return;
    }

    levelSkills.classList.add("fade-out");
    setTimeout(() => {
        renderLevelContent(levelIndex);
        levelSkills.classList.remove("fade-out");
    }, 180);
}

levelButtons.forEach(button => {
    button.addEventListener("click", () => {
        const levelIndex = Number(button.dataset.level);
        showLevel(levelIndex, true);
    });
});

showLevel(0, false);


// 3. EFECTO SCRAMBLE (DECODIFICACIÓN DE TEXTO)

function scrambleText(element, finalText) {
    if (!element || !finalText) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//_#%";
    let iteration = 0;

    clearInterval(element.scrambleInterval);

    element.scrambleInterval = setInterval(() => {
        element.textContent = finalText
            .split("")
            .map((letter, index) => {
                if (letter === " ") return " ";
                if (index < iteration) return finalText[index];
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");

        if (iteration >= finalText.length) {
            clearInterval(element.scrambleInterval);
        }
        iteration += 1 / 2;
    }, 25);
}


// 4. SCROLL REVEAL, NAVEGACIÓN & HUD DE CÁMARA

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#navbar a");
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

const cameraHud = document.getElementById("cameraHud");
const cameraName = document.getElementById("cameraName");
const cameraSector = document.getElementById("cameraSector");
let currentCam = "";

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");

            // 1. Actualizar enlace activo en el menú
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });

            // 2. Actualizar cámara del HUD con efecto scramble
            const newCam = entry.target.dataset.cam;
            const newSector = entry.target.dataset.sector;

            if (newCam && newCam !== currentCam) {
                currentCam = newCam;
                scrambleText(cameraName, newCam);
                scrambleText(cameraSector, newSector);

                cameraHud.classList.remove("cam-switch");
                void cameraHud.offsetWidth;
                cameraHud.classList.add("cam-switch");
            }
        }
    });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(section => navObserver.observe(section));



// 5. ANIMACIONES CON GSAP & SCROLLTRIGGER

if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax en el texto lateral de la portada
    gsap.to(".hero-decoration", {
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: -120,
        opacity: 0
    });

    // Entrada en cascada de las tarjetas de proyectos
    gsap.fromTo(".quest-card", 
        { y: 35, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
                trigger: ".quest-section",
                start: "top 75%",
                once: true
            }
        }
    );

    // Entrada escalonada de las tarjetas de historial
    gsap.fromTo(".record-card", 
        { x: -30, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
                trigger: ".records-section",
                start: "top 75%",
                once: true
            }
        }
    );
}

// 6. COPIAR CORREO AL PORTAPAPELES

const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailLabel = document.getElementById("emailLabel");

if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
        const email = copyEmailBtn.dataset.email;
        navigator.clipboard.writeText(email).then(() => {
            const originalText = emailLabel.textContent;
            emailLabel.textContent = "SIGNAL COPIED TO CLIPBOARD ✓";
            emailLabel.style.color = "#91B59A";

            setTimeout(() => {
                emailLabel.textContent = originalText;
                emailLabel.style.color = "";
            }, 2500);
        });
    });
}
