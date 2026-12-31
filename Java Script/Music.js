
// ==========================================
// ALBUM CAROUSEL SETUP
// ==========================================

// Find all album containers
const albums = document.querySelectorAll(".music-album");

// Find the title and arrow buttons
const albumTitle = document.getElementById("album-title");
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

// Start with the first album (Eternity)
let currentAlbum = 0;


// ==========================================
// UPDATE THE CAROUSEL
// ==========================================

function updateCarousel() {

    albums.forEach((album, index) => {

        // Remove the previous positions
        album.classList.remove("active", "next", "prev");

        // Put the selected album at the front
        if (index === currentAlbum) {
            album.classList.add("active");
        }

        // Put the following album behind and to the right
        else if (index === (currentAlbum + 1) % albums.length) {
            album.classList.add("next");
        }

        // Hide any other albums
        else {
            album.classList.add("prev");
        }

    });

    // Change the heading to match the selected album
    albumTitle.textContent = albums[currentAlbum].dataset.title;
}


// ==========================================
// STOP AND RESET ALL SONGS
// ==========================================

function stopMusic() {

    albums.forEach(album => {

        const audio = album.querySelector("audio");

        // Stop playback
        audio.pause();

        // Return song to the beginning
        audio.currentTime = 0;

        // Stop the vinyl animation
        album.classList.remove("is-playing");

    });

}


// ==========================================
// NEXT ALBUM
// ==========================================

function nextAlbum() {

    stopMusic();

    // Move to the next album
    currentAlbum = (currentAlbum + 1) % albums.length;

    updateCarousel();

}


// ==========================================
// PREVIOUS ALBUM
// ==========================================

function previousAlbum() {

    stopMusic();

    // Move to the previous album
    currentAlbum = (currentAlbum - 1 + albums.length) % albums.length;

    updateCarousel();

}


// ==========================================
// ARROW BUTTONS
// ==========================================

nextButton.addEventListener("click", nextAlbum);

prevButton.addEventListener("click", previousAlbum);


// ==========================================
// MUSIC PLAYBACK
// ==========================================

albums.forEach(album => {

    // Find this album's individual audio file
    const audio = album.querySelector("audio");


    // Play when hovering over the front album
    album.addEventListener("mouseenter", () => {

        // Don't play albums sitting behind the active one
        if (!album.classList.contains("active")) {
            return;
        }

        // Play this album's song
        audio.play()
            .then(() => {

                // Start spinning the vinyl
                album.classList.add("is-playing");

            })
            .catch(error => {

                console.log("Unable to play audio:", error);

            });

    });


    // Pause when moving the mouse away
    album.addEventListener("mouseleave", () => {

        audio.pause();

        // Stop the vinyl spinning
        album.classList.remove("is-playing");

    });

});


// ==========================================
// INITIALIZE THE PAGE
// ==========================================

// Check whether a featured release was passed from Home
const urlParams = new URLSearchParams(window.location.search);
const selectedRelease = urlParams.get("release");

// Open the matching album
if (selectedRelease === "run-for-your-life") {
    currentAlbum = 1;
} else {
    currentAlbum = 0;
}

// Display the selected album
updateCarousel();