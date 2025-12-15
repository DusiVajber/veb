let currentAudio = null;

document.querySelectorAll(".sound-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const src = btn.dataset.audio;

        // ako već svira neki zvuk – zaustavi ga
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        currentAudio = new Audio(src);
        currentAudio.play();
    });
});