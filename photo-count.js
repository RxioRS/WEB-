(() => {
    const countElement = document.getElementById("photo-count");
    const archiveGrid = document.querySelector(".archive-grid");
    const jumpArchiveButton = document.getElementById("jump-archive");
    const archiveSection = document.getElementById("archive");

    if (!countElement || !archiveGrid) {
        return;
    }

    const imageCount = archiveGrid.querySelectorAll(".archive-card img").length;
    countElement.textContent = `${imageCount}点`;

    if (jumpArchiveButton && archiveSection) {
        jumpArchiveButton.addEventListener("click", () => {
            archiveSection.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }
})();
