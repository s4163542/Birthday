// Personalize these values before sharing the surprise.
const GIRLFRIEND_NAME = "my love";
const VIDEO_URL = "video%20for%20her.mp4";
const PAGE_LABELS = ["A little surprise", "Birthday wishes", "A note for you", "Our favorite memories", "Your video"];

const pages = Array.from(document.querySelectorAll(".page"));
const dots = Array.from(document.querySelectorAll(".dot"));
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const backButton = document.querySelector("#back-button");
const forwardButton = document.querySelector("#forward-button");
const video = document.querySelector("#birthday-video");
const volumeSlider = document.querySelector("#video-volume");
const volumeLevel = document.querySelector("#volume-level");
const videoPlaceholder = document.querySelector("#video-placeholder");
const videoStatus = document.querySelector("#video-status");
let currentPage = 0;

document.querySelectorAll("[data-her-name]").forEach((element) => {
  element.textContent = GIRLFRIEND_NAME;
});

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, pageIndex) => {
    const active = pageIndex === currentPage;
    page.hidden = !active;
    page.classList.toggle("is-active", active);
  });
  dots.forEach((dot, dotIndex) => dot.classList.toggle("is-current", dotIndex === currentPage));
  progressFill.style.width = `${((currentPage + 1) / pages.length) * 100}%`;
  progressLabel.textContent = PAGE_LABELS[currentPage];
  backButton.disabled = currentPage === 0;
  forwardButton.disabled = currentPage === pages.length - 1;
}

document.querySelectorAll(".next-button").forEach((button) => {
  button.addEventListener("click", () => showPage(currentPage + 1));
});

backButton.addEventListener("click", () => showPage(currentPage - 1));
forwardButton.addEventListener("click", () => showPage(currentPage + 1));
document.querySelector("#start-over").addEventListener("click", () => showPage(0));

function updateVolumeControl() {
  const volume = video.muted ? 0 : video.volume;
  volumeSlider.value = String(volume);
  volumeLevel.value = `${Math.round(volume * 100)}%`;
}

volumeSlider.addEventListener("input", () => {
  video.volume = Number(volumeSlider.value);
  video.muted = video.volume === 0;
  updateVolumeControl();
});
video.addEventListener("volumechange", updateVolumeControl);

video.addEventListener("error", () => {
  videoStatus.textContent = "The video could not be loaded. Check the file and try again.";
  videoStatus.hidden = false;
});

if (VIDEO_URL) {
  video.src = VIDEO_URL;
  video.hidden = false;
  videoPlaceholder.hidden = true;
}

showPage(0);
