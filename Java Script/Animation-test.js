document.addEventListener("DOMContentLoaded", () => {

    const playButton = document.getElementById("play-animation");
    const animation = document.getElementById("music-animation");

    playButton.addEventListener("click", () => {

        animation.style.display = "block";

        // Restart every note's animation
        const notes = animation.querySelectorAll("span");

        notes.forEach(note => {
            note.style.animation = "none";
            void note.offsetWidth;
            note.style.animation = "";
        });

    });

});