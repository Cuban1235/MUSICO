const tabs = document.querySelectorAll(".tab");
const uploadArea = document.getElementById("uploadArea");
const songOptions = document.getElementById("songOptions");
const promptLabel = document.getElementById("promptLabel");
const prompt = document.getElementById("prompt");
const notice = document.getElementById("notice");
let mode = "song";

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  mode = tab.dataset.mode;
  uploadArea.classList.toggle("hidden", mode !== "vocals");
  songOptions.classList.toggle("hidden", mode === "vocals");
  promptLabel.textContent = mode === "vocals" ? "Describe the vocals you want" : "Describe the " + (mode === "instrumental" ? "instrumental" : "song") + " you want";
  prompt.placeholder = mode === "vocals"
    ? "E.g. Catchy Portuguese female vocals, energetic Brazilian phonk delivery..."
    : mode === "instrumental"
      ? "E.g. Dark Brazilian phonk beat, punchy drums, deep bass..."
      : "E.g. Melodic Brazilian phonk, energetic drums, deep bass, catchy synth melody...";
}));

document.getElementById("audioFile").addEventListener("change", event => {
  const file = event.target.files[0];
  document.getElementById("fileName").textContent = file ? `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)` : "No file selected";
});

document.getElementById("createForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!prompt.value.trim()) {
    notice.textContent = "Please describe the music or vocals you want first.";
    return;
  }
  if (mode === "vocals" && !document.getElementById("audioFile").files.length) {
    notice.textContent = "Please upload an instrumental before requesting vocals.";
    return;
  }
  notice.textContent = "MUSICO demo: your request is ready, but AI generation is not connected yet. No audio has been generated and no payment was taken.";
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
