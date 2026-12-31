// =========================
// RANDOM FEATURED RELEASE
// =========================

const featuredReleases = [
    {
        id: "eternity",
        title: "ETERNITY",
        artwork: "../Photos/Eternity Coverart.jpg",
        description: "Explore my musical releases, original compositions, and creative projects."
    },
    {
        id: "run-for-your-life",
        title: "RUN FOR YOUR LIFE",
        artwork: "../Photos/Run For Your Life Cover.jpg",
        description: "Explore my musical releases, original compositions, and creative projects."
    }
];

const randomRelease = featuredReleases[
    Math.floor(Math.random() * featuredReleases.length)
];

document.getElementById("featuredArtwork").src = randomRelease.artwork;
document.getElementById("featuredArtwork").alt = randomRelease.title + " album artwork";

document.getElementById("featuredTitle").textContent = randomRelease.title;

document.getElementById("featuredDescription").textContent = randomRelease.description;

document.getElementById("featuredMusicLink").href =
    "Music.html?release=" + randomRelease.id;