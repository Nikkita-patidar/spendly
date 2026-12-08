// "See how it works" video modal (landing page)
(function () {
    var openBtn = document.getElementById("video-modal-open");
    var modal = document.getElementById("video-modal");
    var closeBtn = document.getElementById("video-modal-close");
    var iframe = document.getElementById("video-modal-iframe");

    if (!openBtn || !modal || !closeBtn || !iframe) return;

    function openModal() {
        // Load the video only when the modal opens
        iframe.src = "https://www.youtube.com/embed/" + iframe.dataset.videoId + "?autoplay=1&rel=0";
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeModal() {
        // Removing the src unloads the player, so the video fully stops
        iframe.src = "";
        modal.hidden = true;
        document.body.style.overflow = "";
        openBtn.focus();
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    // Clicking the dark overlay (outside the video box) closes the modal
    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
    });

    // Escape key also closes it
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !modal.hidden) closeModal();
    });
})();
