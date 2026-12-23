document.addEventListener("DOMContentLoaded", () => {
    // Elements
    const enterBtn = document.getElementById("enter-btn");
    const welcomeScreen = document.getElementById("welcome-screen");
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("music-btn");
    const mascots = document.querySelectorAll(".slide-in-mascot");

    // Welcome Screen Logic
    if (enterBtn) {
        enterBtn.addEventListener("click", () => {
            welcomeScreen.style.opacity = "0";
            welcomeScreen.style.pointerEvents = "none";

            setTimeout(() => {
                welcomeScreen.style.display = "none";
            }, 800);

            if (music) {
                music.play().then(() => {
                    if (musicBtn) musicBtn.classList.add("playing");
                }).catch(() => {});
            }

            mascots.forEach(mascot => mascot.classList.add("show"));

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 180,
                    spread: 120,
                    origin: { y: 0.6 }
                });
            }
        });
    }

    // Music Button
    if (musicBtn && music) {
        musicBtn.addEventListener("click", () => {
            if (music.paused) {
                music.play();
                musicBtn.classList.add("playing");
            } else {
                music.pause();
                musicBtn.classList.remove("playing");
            }
        });
    }

    // Video Gift Cover Logic
    const giftCover = document.getElementById("gift-cover");
    const birthdayVideo = document.getElementById("birthday-video");

    if (giftCover && birthdayVideo) {
        giftCover.addEventListener("click", () => {
            giftCover.classList.add("opened");

            if (music && !music.paused) {
                music.pause();
                if (musicBtn) musicBtn.classList.remove("playing");
            }

            birthdayVideo.play();
        });
    }

    // gallery Lightbox Logic (Images & Videos)
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-image");
    const lightboxVid = document.getElementById("lightbox-video");
    const closeBtn = document.getElementById("close-lightbox");
    const prevBtn = document.getElementById("prev-photo");
    const nextBtn = document.getElementById("next-photo");
    const zoomBtn = document.getElementById("zoom-btn");
    const downloadBtn = document.getElementById("download-btn");

    let currentIndex = 0;
    let isZoomed = false;

    function updateLightbox(index) {
        currentIndex = index;
        const item = galleryItems[currentIndex];
        const type = item.getAttribute("data-type") || "image";
        const src = item.getAttribute("data-src") || item.querySelector("img")?.src;

        // Reset zoom state
        lightboxImg.style.transform = "scale(1)";
        isZoomed = false;

        if (type === "video") {
            lightboxImg.style.display = "none";
            if (zoomBtn) zoomBtn.style.display = "none";

            lightboxVid.src = src;
            lightboxVid.style.display = "block";
            downloadBtn.href = src;

            if (music && !music.paused) {
                music.pause();
                if (musicBtn) musicBtn.classList.remove("playing");
            }
            lightboxVid.play();
        } else {
            if (lightboxVid) {
                lightboxVid.pause();
                lightboxVid.style.display = "none";
            }

            lightboxImg.src = src;
            lightboxImg.style.display = "block";
            if (zoomBtn) zoomBtn.style.display = "inline-block";
            downloadBtn.href = src;
        }
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            updateLightbox(index);
            lightbox.style.display = "flex";
        });
    });

    function closeLightboxModal() {
        lightbox.style.display = "none";
        if (lightboxVid) {
            lightboxVid.pause();
            lightboxVid.src = "";
        }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightboxModal);

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            const index = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
            updateLightbox(index);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            const index = (currentIndex + 1) % galleryItems.length;
            updateLightbox(index);
        });
    }

    if (zoomBtn) {
        zoomBtn.addEventListener("click", () => {
            isZoomed = !isZoomed;
            lightboxImg.style.transform = isZoomed ? "scale(1.5)" : "scale(1)";
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeLightboxModal();
            }
        });
    }

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
        if (lightbox && lightbox.style.display === "flex") {
            if (e.key === "Escape") closeLightboxModal();
            if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
            if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
        }
    });

    // Scroll Reveal
    const reveals = document.querySelectorAll(".reveal");
    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        reveals.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add("active");
            }
        });
    }
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    // Floating Snowflakes & Holiday Icons
    const heartsContainer = document.getElementById("floating-hearts");
    const holidayIcons = ["❄️", "🎄", "✨", "🎁"];
    if (heartsContainer) {
        setInterval(() => {
            const heart = document.createElement("div");
            heart.classList.add("heart");
            heart.innerHTML = holidayIcons[Math.floor(Math.random() * holidayIcons.length)];
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.animationDuration = Math.random() * 3 + 4 + "s";
            heartsContainer.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 7000);
        }, 800);
    }
});