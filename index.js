const video = document.getElementById("video");
const languageBtn = document.getElementById("languageBtn");
const dropdown = document.getElementById("dropdown");

window.addEventListener("DOMContentLoaded", () => {
    changeVideo("x.mov", "Türkçe");
});

function changeVideo(src, lang) {
    video.style.visibility = "hidden";
    video.pause();

    video.src = src;
    video.load();

    video.onloadeddata = () => {
        video.loop = true;
        video.muted = false;
        video.play();
        video.style.visibility = "visible";
    };

    languageBtn.innerHTML = lang + ' <span class="arrow">▼</span>';
    dropdown.style.display = "none";

    // ⬅️ LİSTE KAPANINCA: tekrar 4 köşe yuvarlak
    languageBtn.parentElement.classList.remove("open");
}

languageBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    const isOpen = dropdown.style.display === "block";

    dropdown.style.display = isOpen ? "none" : "block";
    languageBtn.parentElement.classList.toggle("open", !isOpen);
});

document.body.addEventListener("click", () => {
    dropdown.style.display = "none";
    languageBtn.parentElement.classList.remove("open");
});

dropdown.querySelectorAll("div").forEach(option => {
    option.addEventListener("click", (e) => {
        e.stopPropagation();
        changeVideo(
            option.getAttribute("data-src"),
            option.getAttribute("data-lang")
        );
    });
});
