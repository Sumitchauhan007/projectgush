const header = document.getElementById("siteHeader");
const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");

let lastScrollY = window.scrollY;

function handleHeaderOnScroll() {
    const currentY = window.scrollY;

    if (currentY <= 12) {
        header.classList.remove("sticky");
        header.classList.remove("is-hidden");
        header.classList.add("is-visible");
        lastScrollY = currentY;
        return;
    }

    // Scroll down => sticky + visible, scroll up => remove sticky + hide.
    if (currentY > lastScrollY) {
        header.classList.add("sticky");
        header.classList.remove("is-hidden");
        header.classList.add("is-visible");
    } else {
        header.classList.remove("sticky");
        header.classList.remove("is-visible");
        header.classList.add("is-hidden");
    }

    lastScrollY = currentY;
}

window.addEventListener("scroll", handleHeaderOnScroll, { passive: true });
handleHeaderOnScroll();

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (event) => {
    if (!navMenu.classList.contains("is-open")) {
        return;
    }

    const clickedInsideNav = navMenu.contains(event.target) || menuToggle.contains(event.target);

    if (!clickedInsideNav) {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbs = Array.from(document.querySelectorAll(".thumb"));

let currentIndex = 0;

function getMaxIndex() {
    return Math.max(0, track.children.length - 1);
}

function updateGallery() {
    const offset = currentIndex * 100;
    track.style.transform = `translateX(-${offset}%)`;

    Array.from(track.children).forEach((slideImage, index) => {
        slideImage.classList.toggle("is-current", index === currentIndex);
    });

    thumbs.forEach((thumb, index) => {
        thumb.classList.toggle("is-active", index === currentIndex);
    });

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= getMaxIndex();
}

nextBtn.addEventListener("click", () => {
    currentIndex = Math.min(currentIndex + 1, getMaxIndex());
    updateGallery();
});

prevBtn.addEventListener("click", () => {
    currentIndex = Math.max(currentIndex - 1, 0);
    updateGallery();
});

thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
        currentIndex = Number(thumb.dataset.index);
        updateGallery();
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

updateGallery();

const faqItems = Array.from(document.querySelectorAll(".faq-item"));

faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-question");

    if (!trigger) {
        return;
    }

    trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");

        faqItems.forEach((otherItem) => {
            const otherTrigger = otherItem.querySelector(".faq-question");
            otherItem.classList.remove("is-open");

            if (otherTrigger) {
                otherTrigger.setAttribute("aria-expanded", "false");
                const icon = otherTrigger.querySelector(".faq-icon");
                if (icon) {
                    icon.innerHTML = "&#8964;";
                }
            }
        });

        if (willOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
            const icon = trigger.querySelector(".faq-icon");
            if (icon) {
                icon.innerHTML = "&#8963;";
            }
        }
    });
});

const appsTrack = document.getElementById("appsTrack");
const appsPrev = document.getElementById("appsPrev");
const appsNext = document.getElementById("appsNext");

if (appsTrack && appsPrev && appsNext) {
    let appsIndex = 0;

    function getAppsMaxIndex() {
        if (window.innerWidth <= 768) {
            return Math.max(0, appsTrack.children.length - 1);
        }

        return 0;
    }

    function updateApplicationsSlider() {
        const maxIndex = getAppsMaxIndex();
        appsIndex = Math.max(0, Math.min(appsIndex, maxIndex));

        if (window.innerWidth <= 768) {
            appsTrack.style.transform = `translateX(-${appsIndex * 100}%)`;
        } else {
            appsTrack.style.transform = "translateX(0)";
        }

        appsPrev.disabled = appsIndex <= 0;
        appsNext.disabled = appsIndex >= maxIndex;
    }

    appsNext.addEventListener("click", () => {
        appsIndex += 1;
        updateApplicationsSlider();
    });

    appsPrev.addEventListener("click", () => {
        appsIndex -= 1;
        updateApplicationsSlider();
    });

    window.addEventListener("resize", updateApplicationsSlider);
    updateApplicationsSlider();
}

const processTabs = Array.from(document.querySelectorAll(".process-tab"));
const processTitle = document.getElementById("processTitle");
const processDescription = document.getElementById("processDescription");
const processBullets = document.getElementById("processBullets");
const processImage = document.getElementById("processImage");
const processPrev = document.getElementById("processPrev");
const processNext = document.getElementById("processNext");

if (processTabs.length && processTitle && processDescription && processBullets && processImage && processPrev && processNext) {
    const processSteps = [
        {
            title: "High-Grade Raw Material Selection",
            description: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
            bullets: ["PE100 grade material", "Optimal molecular weight distribution."],
            image: "https://picsum.photos/seed/process-raw/780/460",
            alt: "Raw material stage"
        },
        {
            title: "Precision Extrusion and Melting",
            description: "Controlled heating zones and high-torque screw systems produce a stable melt flow for uniform pipe formation.",
            bullets: ["Automated temperature profile control", "Consistent melt pressure across production runs"],
            image: "https://picsum.photos/seed/process-extrusion/780/460",
            alt: "Extrusion stage"
        },
        {
            title: "Rapid and Uniform Cooling",
            description: "Optimized cooling channels quickly stabilize pipe dimensions while preserving mechanical integrity.",
            bullets: ["Multi-stage cooling tanks", "Prevents ovality and thermal stress"],
            image: "https://picsum.photos/seed/process-cooling/780/460",
            alt: "Cooling stage"
        },
        {
            title: "Accurate Sizing and Calibration",
            description: "Calibration sleeves and vacuum control ensure precise OD tolerance and smooth surface finish.",
            bullets: ["Tight dimensional tolerance", "Continuous inline diameter monitoring"],
            image: "https://picsum.photos/seed/process-sizing/780/460",
            alt: "Sizing stage"
        },
        {
            title: "Inline Quality Control",
            description: "Each production lot is checked with advanced testing to validate pressure class and structural reliability.",
            bullets: ["Hydrostatic and impact testing", "Real-time defect detection systems"],
            image: "https://picsum.photos/seed/process-quality/780/460",
            alt: "Quality control stage"
        },
        {
            title: "Clear Marking and Traceability",
            description: "Permanent print systems add grade, size, and batch information for complete product traceability.",
            bullets: ["Continuous line coding", "Compliance with certification standards"],
            image: "https://picsum.photos/seed/process-marking/780/460",
            alt: "Marking stage"
        },
        {
            title: "Automated Cutting to Length",
            description: "Synchronized cutting units deliver clean, accurate lengths for field-ready installation.",
            bullets: ["Low-tolerance cut precision", "High-speed synchronized operation"],
            image: "https://picsum.photos/seed/process-cutting/780/460",
            alt: "Cutting stage"
        },
        {
            title: "Secure Packaging and Dispatch",
            description: "Final products are bundled and protected for safe transportation and efficient on-site handling.",
            bullets: ["Damage-resistant packaging", "Batch-wise dispatch documentation"],
            image: "https://picsum.photos/seed/process-packaging/780/460",
            alt: "Packaging stage"
        }
    ];

    let currentProcessIndex = 0;

    function updateProcessSection() {
        const step = processSteps[currentProcessIndex];
        processTitle.textContent = step.title;
        processDescription.textContent = step.description;
        processImage.src = step.image;
        processImage.alt = step.alt;

        processBullets.innerHTML = "";
        step.bullets.forEach((bullet) => {
            const li = document.createElement("li");
            li.textContent = bullet;
            processBullets.appendChild(li);
        });

        processTabs.forEach((tab, index) => {
            const active = index === currentProcessIndex;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });
    }

    processTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            currentProcessIndex = Number(tab.dataset.step);
            updateProcessSection();
        });
    });

    processNext.addEventListener("click", () => {
        currentProcessIndex = (currentProcessIndex + 1) % processSteps.length;
        updateProcessSection();
    });

    processPrev.addEventListener("click", () => {
        currentProcessIndex = (currentProcessIndex - 1 + processSteps.length) % processSteps.length;
        updateProcessSection();
    });

    updateProcessSection();
}

const modalTriggers = Array.from(document.querySelectorAll("[data-open-modal]"));
const modalOverlays = Array.from(document.querySelectorAll(".modal-overlay"));

function closeAllModals() {
    modalOverlays.forEach((overlay) => {
        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
    });
    document.body.classList.remove("modal-open");
}

function openModalByName(name) {
    const overlay = document.getElementById(`${name}Modal`);
    if (!overlay) {
        return;
    }

    closeAllModals();
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
        const modalName = trigger.getAttribute("data-open-modal");
        if (modalName) {
            openModalByName(modalName);
        }
    });
});

modalOverlays.forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
        const clickedBackdrop = event.target === overlay;
        const clickedClose = event.target instanceof Element && event.target.closest("[data-close-modal]");

        if (clickedBackdrop || clickedClose) {
            closeAllModals();
        }
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAllModals();
    }
});

