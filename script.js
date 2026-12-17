/* =========================
   1. スマホメニュー
========================= */
const menuButton = document.getElementById("menu-button");
const nav = document.getElementById("nav");

if (menuButton && nav) {
    const closeMenu = () => {
        nav.classList.remove("active");
        menuButton.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "メニューを開く");
    };

    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");
        menuButton.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
}


/* =========================
   2. 見出し説明文を一文字ずつ表示
========================= */
document.querySelectorAll(".heading-description").forEach((paragraph) => {
    paragraph.setAttribute("aria-label", paragraph.textContent.trim().replace(/\s+/g, " "));
    let delay = 0;

    const wrapCharacters = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const fragment = document.createDocumentFragment();
            [...node.textContent].forEach((character) => {
                if (character === "\n" || character === "\r") {
                    fragment.appendChild(document.createTextNode(character));
                    return;
                }
                const span = document.createElement("span");
                span.className = "char";
                span.textContent = character;
                span.setAttribute("aria-hidden", "true");
                span.style.animationDelay = `${delay}s`;
                delay += 0.025;
                fragment.appendChild(span);
            });
            node.replaceWith(fragment);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            [...node.childNodes].forEach(wrapCharacters);
        }
    };

    [...paragraph.childNodes].forEach(wrapCharacters);
});


/* =========================
   3. WORKS 固定表示（スライダーなし）
========================= */


/* =========================
   4. スクロール時の表示
========================= */
const revealElements = Array.from(document.querySelectorAll(".reveal"));
const revealTargets = revealElements.filter((element) => !element.closest(".profile"));

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: "0px 0px -30px 0px" });

    revealTargets.forEach((element, index) => {
        if (!element.classList.contains("heading-description")) {
            element.style.transitionDelay = `${(index % 3) * 0.12}s`;
        }
        observer.observe(element);
    });
} else {
    revealTargets.forEach((element) => element.classList.add("show"));
}


/* =========================
   5. お問い合わせフォーム（見本）
========================= */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("こちらはデザイン見本のフォームです。送信機能はまだ設定されていません。");
    });
}


/* =========================
   6. PAGE TOP BUTTON
========================= */
const pageTopButton = document.getElementById("page-top");
if (pageTopButton) {
    const updatePageTop = () => pageTopButton.classList.toggle("show", window.scrollY > 300);
    window.addEventListener("scroll", updatePageTop, { passive: true });
    updatePageTop();
    pageTopButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
