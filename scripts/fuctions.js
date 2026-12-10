(function () {
    /* =========================================================================
       1. CONFIGURACIÓN ESCALABLE DE WHATSAPP
       ========================================================================= */
    const WHATSAPP_CONFIG = {
        phone: "593998267136",
        displayPhone: "+593 99 826 7136",
        messages: {
            general: "Hola Alex, vi tu portafolio y me gustaría conversar contigo.",
            proyecto: "Hola Alex, me gustaría consultarte sobre un proyecto de TI / desarrollo web.",
            freelance: "Hola Alex, quiero cotizar un servicio de desarrollo / IA generativa contigo."
        }
    };

    function buildWhatsAppUrl(topic = "general", customText = "") {
        const text = customText || WHATSAPP_CONFIG.messages[topic] || WHATSAPP_CONFIG.messages.general;
        return `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(text)}`;
    }

    function initWhatsAppLinks() {
        document.querySelectorAll(".wa-link").forEach((link) => {
            const topic = link.getAttribute("data-wa-topic") || "general";
            const customMsg = link.getAttribute("data-wa-msg") || "";
            link.href = buildWhatsAppUrl(topic, customMsg);
        });

        const mainPhoneEl = document.getElementById("displayPhone");
        if (mainPhoneEl) {
            mainPhoneEl.textContent = WHATSAPP_CONFIG.displayPhone;
        }

        document.querySelectorAll(".wa-phone-text").forEach((el) => {
            el.textContent = WHATSAPP_CONFIG.displayPhone;
        });
    }

    /* =========================================================================
       2. DATOS QUEMADOS — TECNOLOGÍAS
       ========================================================================= */
    const TECH_STACK = [
        {
            icon: "fa-solid fa-layer-group",
            name: "Frontend & Web",
            description: "Interfaces responsivas, componentes y portales institucionales.",
            items: ["Angular", "HTML5 / CSS3", "JavaScript / TypeScript", "WordPress", "UX / UI & Accesibilidad"]
        },
        {
            icon: "fa-solid fa-database",
            name: "Backend & Datos",
            description: "APIs, servicios y consultas estructuradas.",
            items: ["Spring Boot", "Node.js", "Python", "PostgreSQL", "SQL"]
        },
        {
            icon: "fa-solid fa-server",
            name: "DevOps & Entorno",
            description: "Contenedores, control de versiones y metodologías ágiles.",
            items: ["Docker", "Git / GitHub", "VS Code", "Scrum / Kanban / Agile"]
        },
        {
            icon: "fa-solid fa-microchip",
            name: "IA Generativa & Diseño",
            description: "Flujos asistidos con OpenCode, prompts, agentes y diseño visual.",
            items: ["IA Generativa", "OpenCode", "Ingeniería de Prompts", "Agentes & Automatización", "Canva"]
        }
    ];

    /* =========================================================================
       3. DATOS QUEMADOS — PORTAFOLIO
       ========================================================================= */
    const PORTFOLIO_ITEMS = [
        // WEBS
        { name: "CGB Ecuador", description: "Sitio web corporativo y presencia institucional.", category: "webs", url: "https://cgbecuador.ec/" },
        { name: "CGB Protect", description: "Portal informativo y de servicios.", category: "webs", url: "https://cgbprotect.ec/" },
        { name: "CGB Analytics", description: "Sitio web enfocado en analítica y datos.", category: "webs", url: "https://cgbanalytics.ec/" },
        { name: "La casa de la humita", description: "Sitio web gastronómico y catálogo.", category: "webs", url: "https://lacasadelahumita.com/" },
        { name: "Bioterra", description: "Portal de centro médico y servicios de salud.", category: "webs", url: "https://www.centromedicobioterra.com/" },
        { name: "Del páramo", description: "Sitio web de productos congelados y agroindustria.", category: "webs", url: "https://agrhicafrozen.com/" },
        { name: "Insumad", description: "Catálogo y presencia web comercial.", category: "webs", url: "https://insumad.com/" },
        { name: "Todomontería", description: "Sitio web comercial y vitrina de productos.", category: "webs", url: "https://todomonteria.com/" },
        { name: "Registro único", description: "Portal institucional de educación superior.", category: "webs", url: "https://www.registrounicoedusup.gob.ec/" },
        { name: "SIAU Servicios", description: "Portal de atención y servicios institucionales.", category: "webs", url: "https://siau.senescyt.gob.ec/" },
        { name: "The sport shop", description: "Sitio web deportivo y de productos.", category: "webs", url: "https://thesportshop.ec/" },
        { name: "Talleres Lothar", description: "Sitio web y portafolio de proyectos.", category: "webs", url: "https://lotharranft.com/" },
        { name: "Restaurante Lua", description: "Sitio web y carta de restaurante.", category: "webs", url: "https://restauranteluaquito.com/" },
        { name: "Separ", description: "Sitio web de soluciones y filtros industriales.", category: "webs", url: "https://separfilterecuador.com/separ-filter/" },
        { name: "Niu Locker", description: "Sitio web corporativo de lockers inteligentes.", category: "webs", url: "https://niulocker.com/" },
        { name: "RAMGAST", description: "Sitio web corporativo y de servicios.", category: "webs", url: "https://ramgast.com/" },
        { name: "Place and Home", description: "Sitio web inmobiliario y de propiedades.", category: "webs", url: "https://placeandhome.com/" },

        // SISTEMAS WEB
        { name: "Niulocker", description: "Plataforma y sistema web de gestión de lockers.", category: "sistemas", url: "https://niulocker.app/#/" },
        { name: "Servirating", description: "Sistema web administrativo y portal de clientes.", category: "sistemas", url: "https://admin.servirating.com/#/loginCliente" },

        // APPS
        { name: "Niulockerapp", description: "Aplicación móvil asociada al ecosistema Niu Locker.", category: "apps", url: "https://niulocker.com/" }
    ];

    /* =========================================================================
       4. DATOS QUEMADOS — CERTIFICADOS / CURSOS CON HORAS
       ========================================================================= */
    const COURSE_CERTS = [
        {
            name: "Gestión de Proyectos y Fundamentos de Metodología Agile (8h)",
            description: "Santander Open Academy",
            category: "proyectos",
            tagLabel: "Proyectos",
            date: "03 Dic 2026",
            hours: 8,
            url: "assets/certs/cursos/agile-santander-2026.pdf"
        },
        {
            name: "AI Agent Fundamentals (AI-AFC™)",
            description: "Certificación Profesional en agentes de IA",
            category: "ia",
            tagLabel: "IA & Datos",
            date: "01 Dic 2026",
            hours: 0,
            url: "assets/certs/cursos/ai-agent-fundamentals-2026.pdf"
        },
        {
            name: "Curso de Ingeniería de Prompts (4h 57m)",
            description: "Código Facilito",
            category: "ia",
            tagLabel: "IA & Datos",
            date: "27 Nov 2026",
            hours: 4.95,
            url: "assets/certs/cursos/codigo-facilito-prompts-2026.pdf"
        },
        {
            name: "Curso de Bases y Conceptos de la Ciencia de Datos (3h 10m)",
            description: "Código Facilito",
            category: "ia",
            tagLabel: "IA & Datos",
            date: "27 Nov 2026",
            hours: 3.17,
            url: "assets/certs/cursos/codigo-facilito-ciencia-datos-2026.pdf"
        },
        {
            name: "Curso a Fondo de GitHub (3h 3m)",
            description: "Código Facilito",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "27 Nov 2026",
            hours: 3.05,
            url: "assets/certs/cursos/codigo-facilito-github-2026.pdf"
        },
        {
            name: "Curso de Introducción a DevOps: Bases y Conceptos (1h 32m)",
            description: "Código Facilito",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "27 Nov 2026",
            hours: 1.53,
            url: "assets/certs/cursos/codigo-facilito-devops-2026.pdf"
        },
        {
            name: "Inmersión Inteligencia Artificial en la Práctica (8h)",
            description: "Daxus Latam",
            category: "ia",
            tagLabel: "IA & Datos",
            date: "16 Jul 2026",
            hours: 8,
            url: "assets/certs/cursos/daxus-ia-practica-2026.pdf"
        },
        {
            name: "Seguridad de la Información (4h)",
            description: "Ministerio de Educación, Deporte y Cultura",
            category: "publico",
            tagLabel: "Sector Público & Seguridad",
            date: "09 Jul 2026",
            hours: 4,
            url: "assets/certs/cursos/mineduc-seguridad-informacion-2026.pdf"
        },
        {
            name: "Asistente Virtual con Python y VS Code (30h)",
            description: "ConQuito",
            category: "ia",
            tagLabel: "IA & Datos",
            date: "24 Jun 2026",
            hours: 30,
            url: "assets/certs/cursos/conquito-asistente-ia-2026.pdf"
        },
        {
            name: "Scrum Master Professional Certification (SMPC®)",
            description: "Certiprof",
            category: "proyectos",
            tagLabel: "Proyectos",
            date: "09 Feb 2026",
            hours: 0,
            url: "assets/certs/cursos/scrum-master-certiprof-2026.pdf"
        },
        {
            name: "Angular: De Cero a Experto – Edición 2025 (33.5h)",
            description: "Udemy",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "21 Oct 2025",
            hours: 33.5,
            url: "assets/certs/cursos/angular-cero-experto-2025.pdf"
        },
        {
            name: "Canva Pro – Diseño Profesional con IA para Maquetación Web",
            description: "Diseño visual y apoyo a maquetación",
            category: "ia",
            tagLabel: "IA & Datos",
            date: "Mar 2025",
            hours: 0,
            url: "assets/certs/cursos/canva-ia-2025.pdf"
        },
        {
            name: "Operador SNCP – Fundamentos de Contratación Pública",
            description: "SERCOP",
            category: "publico",
            tagLabel: "Sector Público & Seguridad",
            date: "08 Feb 2025",
            hours: 0,
            url: "assets/certs/cursos/sercop-sncp-2025.pdf"
        },
        {
            name: "Aprende WordPress de Forma Sencilla (30h)",
            description: "Fundación Telefónica",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "01 Mar 2023",
            hours: 30,
            url: "assets/certs/cursos/wordpress-conecta-empleo-2023.pdf"
        },
        {
            name: "Fundamentos de Scrum Aplicados a Desarrollo de Software (40h)",
            description: "SENESCYT / Yavirac",
            category: "proyectos",
            tagLabel: "Proyectos",
            date: "01 Jul 2022",
            hours: 40,
            url: "assets/certs/cursos/scrum-yavirac-2022.pdf"
        },
        {
            name: "Gestión de Proyectos Utilizando Scrum Framework (40h)",
            description: "Dual Solutions / ANAE",
            category: "proyectos",
            tagLabel: "Proyectos",
            date: "05 Oct 2021",
            hours: 40,
            url: "assets/certs/cursos/scrum-framework-2021.pdf"
        },
        {
            name: "Herramientas de Edición de Video (40h)",
            description: "SENESCYT / Yavirac",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "16 Ago 2021",
            hours: 40,
            url: "assets/certs/cursos/edicion-video-yavirac-2021.pdf"
        },
        {
            name: "Seminario de Diseño Web (2h)",
            description: "EducaciónIT",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "02 Oct 2020",
            hours: 2,
            url: "assets/certs/cursos/seminario-diseno-web-2020.pdf"
        },
        {
            name: "Seminario: UX Usabilidad Web (2h)",
            description: "EducaciónIT",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "02 Oct 2020",
            hours: 2,
            url: "assets/certs/cursos/seminario-ux-2020.pdf"
        },
        {
            name: "Seminario de Programación Web (2h)",
            description: "EducaciónIT",
            category: "desarrollo",
            tagLabel: "Desarrollo & DevOps",
            date: "01 Oct 2020",
            hours: 2,
            url: "assets/certs/cursos/seminario-programacion-web-2020.pdf"
        },
        {
            name: "Seminario de Seguridad Informática (2h)",
            description: "EducaciónIT",
            category: "publico",
            tagLabel: "Sector Público & Seguridad",
            date: "08 Jun 2017",
            hours: 2,
            url: "assets/certs/cursos/seminario-seguridad-2017.pdf"
        }
    ];

    /* =========================================================================
       5. DATOS QUEMADOS — CERTIFICADOS LABORALES
       ========================================================================= */
    const LABOR_CERTS = [
        {
            name: "Ministerio de Educación, Deporte y Cultura",
            description: "Certificado laboral institucional",
            tagLabel: "Sector Público",
            date: "Sep 2025 – Actualidad",
            url: "assets/certs/laborales/certificado-mineduc.pdf"
        },
        {
            name: "SENESCYT",
            description: "Certificado laboral institucional",
            tagLabel: "Sector Público",
            date: "Nov 2022 – Sep 2025",
            url: "assets/certs/laborales/certificado-senescyt.pdf"
        },
        {
            name: "Empresa Turística de Pichincha Mitad del Mundo \"EP\"",
            description: "Certificado laboral de empresa pública",
            tagLabel: "Empresa Pública",
            date: "Oct 2022",
            url: "assets/certs/laborales/certificado-mitad-del-mundo.pdf"
        },
        {
            name: "NIU Smart Locking S.A.S.",
            description: "Certificado laboral del sector privado",
            tagLabel: "Sector Privado",
            date: "Jun 2021 – Ene 2022",
            url: "assets/certs/laborales/certificado-niu.pdf"
        }
    ];

    /* =========================================================================
       6. CONTADOR DE CERTIFICADOS Y HORAS ACUMULADAS
       ========================================================================= */
    function formatHoursTotal(totalHours) {
        if (!totalHours || totalHours <= 0) return "";
        const rounded = Math.round(totalHours * 10) / 10;
        return ` · ${rounded}h acumuladas`;
    }

    function updateCertCounter(certsList) {
        const certCount = document.getElementById("certCount");
        if (!certCount) return;

        const count = certsList.length;
        const totalHours = certsList.reduce((acc, cert) => acc + (Number(cert.hours) || 0), 0);
        const label = `${count} certificado${count === 1 ? "" : "s"}`;
        certCount.textContent = `${label}${formatHoursTotal(totalHours)}`;
    }

    /* =========================================================================
       7. RENDERIZADO DINÁMICO DESDE LOS ARREGLOS
       ========================================================================= */
    function renderTechStack() {
        const container = document.getElementById("techGrid");
        if (!container) return;

        container.innerHTML = TECH_STACK.map((group) => `
            <article class="card-box reveal-item">
                <i class="${group.icon}" style="color: var(--accent); font-size: 1.1rem;"></i>
                <h4>${group.name}</h4>
                <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">${group.description}</p>
                <div class="tech-pills">
                    ${group.items.map((tech) => `<span class="tech-pill">${tech}</span>`).join("")}
                </div>
            </article>
        `).join("");
    }

    function renderPortfolio() {
        const grids = {
            webs: document.getElementById("portfolioWebsGrid"),
            sistemas: document.getElementById("portfolioSystemsGrid"),
            apps: document.getElementById("portfolioAppsGrid")
        };

        Object.keys(grids).forEach((cat) => {
            const target = grids[cat];
            if (!target) return;

            const items = PORTFOLIO_ITEMS.filter((item) => item.category === cat);
            target.innerHTML = items.map((item) => {
                const iconClass = cat === "apps" ? "fa-solid fa-mobile-screen-button" : "fa-solid fa-globe";
                const hasUrl = Boolean(item.url && item.url.trim() !== "");

                if (hasUrl) {
                    return `
                        <a href="${item.url}" target="_blank" rel="noopener" class="card-portfolio reveal-item">
                            <div class="portfolio-meta">
                                <span class="portfolio-title"><i class="${iconClass}" style="color: var(--accent);"></i> ${item.name}</span>
                                <span class="portfolio-desc">${item.description}</span>
                            </div>
                            <span class="mono"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                        </a>
                    `;
                }

                return `
                    <div class="card-portfolio no-url reveal-item">
                        <div class="portfolio-meta">
                            <span class="portfolio-title"><i class="${iconClass}" style="color: var(--accent);"></i> ${item.name}</span>
                            <span class="portfolio-desc">${item.description}</span>
                        </div>
                        <span class="mono" style="color: var(--text-muted);">PRIVADO</span>
                    </div>
                `;
            }).join("");
        });
    }

    function renderCourseCerts() {
        const container = document.getElementById("certsGrid");
        if (!container) return;

        container.innerHTML = COURSE_CERTS.map((cert) => {
            const hasUrl = Boolean(cert.url && cert.url.trim() !== "");
            const metaLine = [cert.description, cert.date].filter(Boolean).join(" · ");

            if (hasUrl) {
                return `
                    <a class="doc-link reveal-item" data-category="${cert.category}" href="${cert.url}" download>
                        <div class="doc-meta">
                            <span class="doc-tag">${cert.tagLabel}</span>
                            <span>${cert.name}</span>
                            <span class="doc-date">${metaLine}</span>
                        </div>
                        <span class="mono">PDF <i class="fa-solid fa-download"></i></span>
                    </a>
                `;
            }

            return `
                <div class="doc-link reveal-item" data-category="${cert.category}">
                    <div class="doc-meta">
                        <span class="doc-tag">${cert.tagLabel}</span>
                        <span>${cert.name}</span>
                        <span class="doc-date">${metaLine}</span>
                    </div>
                    <span class="mono" style="color: var(--text-muted);">REGISTRO</span>
                </div>
            `;
        }).join("");

        updateCertCounter(COURSE_CERTS);
    }

    function renderLaborCerts() {
        const container = document.getElementById("laborCertsGrid");
        if (!container) return;

        container.innerHTML = LABOR_CERTS.map((cert) => {
            const hasUrl = Boolean(cert.url && cert.url.trim() !== "");
            const metaLine = [cert.description, cert.date].filter(Boolean).join(" · ");

            if (hasUrl) {
                return `
                    <a class="doc-link reveal-item" href="${cert.url}" download>
                        <div class="doc-meta">
                            <span class="doc-tag">${cert.tagLabel}</span>
                            <span>${cert.name}</span>
                            <span class="doc-date">${metaLine}</span>
                        </div>
                        <span class="mono">PDF <i class="fa-solid fa-download"></i></span>
                    </a>
                `;
            }

            return `
                <div class="doc-link reveal-item">
                    <div class="doc-meta">
                        <span class="doc-tag">${cert.tagLabel}</span>
                        <span>${cert.name}</span>
                        <span class="doc-date">${metaLine}</span>
                    </div>
                    <span class="mono" style="color: var(--text-muted);">REGISTRO</span>
                </div>
            `;
        }).join("");
    }

    /* =========================================================================
       8. NAVEGACIÓN, SCROLL SPY MÓVIL, ANIMACIÓN, FILTROS Y PESTAÑAS
       ========================================================================= */
    renderTechStack();
    renderPortfolio();
    renderCourseCerts();
    renderLaborCerts();
    initWhatsAppLinks();

    const getAbout = document.getElementById("getAbout");
    const getResume = document.getElementById("getResume");
    const getContact = document.getElementById("getContact");

    const about = document.getElementById("about");
    const resume = document.getElementById("resume");
    const contact = document.getElementById("contact");

    const revealItems = document.querySelectorAll(".reveal-item");
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                }
            });
        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -24px 0px"
        }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    function triggerVisibleCheck(container) {
        if (!container) return;
        const items = container.querySelectorAll(".reveal-item:not(.hidden-cert)");
        items.forEach((item, idx) => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => {
                    item.classList.add("is-visible");
                }, idx * 35);
            }
        });
    }

    function removeClass() {
        getAbout.classList.remove("selected");
        getResume.classList.remove("selected");
        getContact.classList.remove("selected");

        about.classList.remove("view");
        resume.classList.remove("view");
        contact.classList.remove("view");
    }

    getAbout.addEventListener("click", function (e) {
        if (window.innerWidth > 1040) {
            e.preventDefault();
            removeClass();
            about.classList.add("view");
            getAbout.classList.add("selected");
            window.scrollTo({ top: 0, behavior: "smooth" });
            triggerVisibleCheck(about);
        }
    });

    getResume.addEventListener("click", function (e) {
        if (window.innerWidth > 1040) {
            e.preventDefault();
            removeClass();
            resume.classList.add("view");
            getResume.classList.add("selected");
            window.scrollTo({ top: 0, behavior: "smooth" });
            triggerVisibleCheck(resume);
        }
    });

    getContact.addEventListener("click", function (e) {
        if (window.innerWidth > 1040) {
            e.preventDefault();
            removeClass();
            contact.classList.add("view");
            getContact.classList.add("selected");
            window.scrollTo({ top: 0, behavior: "smooth" });
            triggerVisibleCheck(contact);
        }
    });

    document.querySelectorAll('.quick-nav a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href").slice(1);
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            if (window.innerWidth > 1040) {
                if (resume.contains(targetEl)) {
                    e.preventDefault();
                    removeClass();
                    resume.classList.add("view");
                    getResume.classList.add("selected");
                    setTimeout(() => {
                        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                        triggerVisibleCheck(resume);
                    }, 40);
                } else if (contact.contains(targetEl)) {
                    e.preventDefault();
                    removeClass();
                    contact.classList.add("view");
                    getContact.classList.add("selected");
                    setTimeout(() => {
                        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                        triggerVisibleCheck(contact);
                    }, 40);
                } else if (about.contains(targetEl)) {
                    e.preventDefault();
                    removeClass();
                    about.classList.add("view");
                    getAbout.classList.add("selected");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    triggerVisibleCheck(about);
                }
            }
        });
    });

    /* Resaltado automático en la barra fija superior de móvil al hacer scroll */
    const mobileNavLinks = document.querySelectorAll(".mobile-fixed-nav a[data-section-link]");
    const mobileTargets = [
        "about",
        "resume",
        "stack-tecnologico",
        "certificados-cursos",
        "contact"
    ]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    function setActiveMobileLink(targetId) {
        mobileNavLinks.forEach((link) => {
            const isMatch = link.getAttribute("data-section-link") === targetId;
            link.classList.toggle("active", isMatch);
            if (isMatch) {
                link.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
            }
        });
    }

    mobileNavLinks.forEach((link) => {
        link.addEventListener("click", function () {
            const targetId = this.getAttribute("data-section-link");
            setActiveMobileLink(targetId);
        });
    });

    function updateMobileScrollSpy() {
        if (window.innerWidth > 1040 || !mobileTargets.length) return;
        const offset = 95;
        let currentId = mobileTargets[0].id;

        mobileTargets.forEach((el) => {
            const top = el.getBoundingClientRect().top;
            if (top <= offset) {
                currentId = el.id;
            }
        });

        setActiveMobileLink(currentId);
    }

    window.addEventListener("scroll", updateMobileScrollSpy, { passive: true });
    window.addEventListener("resize", updateMobileScrollSpy);

    const filterButtons = document.querySelectorAll(".cert-filters button");
    const certCards = document.querySelectorAll("#certsGrid .doc-link");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
            const filter = this.getAttribute("data-filter");

            filterButtons.forEach((b) => b.classList.remove("active"));
            this.classList.add("active");

            certCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                const matches = filter === "all" || category === filter;

                if (matches) {
                    card.classList.remove("hidden-cert");
                    card.classList.remove("is-visible");
                } else {
                    card.classList.add("hidden-cert");
                }
            });

            const filteredCerts = filter === "all"
                ? COURSE_CERTS
                : COURSE_CERTS.filter((cert) => cert.category === filter);

            updateCertCounter(filteredCerts);
            triggerVisibleCheck(document.getElementById("certificados-cursos"));
        });
    });

    const tabs = document.querySelectorAll(".tabs li");
    const contents = document.querySelectorAll(".tab-content");

    function showTab(tabId) {
        contents.forEach((content) => (content.style.display = "none"));
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.style.display = "block";
            triggerVisibleCheck(activeContent);
        }

        tabs.forEach((tab) => tab.classList.remove("active"));
        const activeTab = document.querySelector(`[data-tab="${tabId}"]`);
        if (activeTab) {
            activeTab.classList.add("active");
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", function () {
            showTab(this.getAttribute("data-tab"));
        });
    });

    showTab("tab1");
})();