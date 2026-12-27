const modeButtons = document.querySelectorAll(".mode");
const homePanel = document.getElementById("home-panel");
const projectPanel = document.getElementById("project-panel");
const chatLog = document.getElementById("chat-log");
const input = document.getElementById("message-input");
const voiceNote = document.getElementById("voice-note");

modeButtons.forEach(button => button.addEventListener("click", () => {
  const project = button.dataset.mode === "project";
  modeButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  homePanel.classList.toggle("hidden", project);
  projectPanel.classList.toggle("hidden", !project);
}));

function addMessage(text, kind) {
  const bubble = document.createElement("div");
  bubble.className = "bubble " + (kind === "user" ? "user-bubble" : "joker-bubble");
  bubble.textContent = text;
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function demoReply(message) {
  const text = message.toLowerCase();
  if (text.includes("clean") || text.includes("room")) return "Let's start small: 1) Pick up rubbish. 2) Put clothes in one place. 3) Clear your bed. 4) Arrange your floor. This is a saved-in-code demo reply, not the live AI brain.";
  if (text.includes("project") || text.includes("plan") || text.includes("task")) return "Break the work into small steps, choose the next action, and track what is finished. The live project-planning AI connection will be added in a later milestone.";
  if (text.includes("robot") || text.includes("dock")) return "The future robot will need a safe mobile base, sensors, battery monitoring, and a charging dock. We must test movement and charging safely before enabling autonomy.";
  return "I received your message. This first version is only an interface demo. The real Joker AI service is not connected yet, so I cannot research the internet or control a robot from here.";
}

document.getElementById("chat-form").addEventListener("submit", event => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  addMessage(message, "user");
  input.value = "";
  window.setTimeout(() => addMessage(demoReply(message), "joker"), 250);
});

document.querySelectorAll(".quick-card").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt || "";
    input.focus();
    document.getElementById("chat-form").requestSubmit();
  });
});

const voiceButton = document.getElementById("voice-button");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-NG";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  voiceButton.addEventListener("click", () => {
    voiceNote.textContent = "Listening… Please allow microphone access if your browser asks.";
    try { recognition.start(); } catch (_) { voiceNote.textContent = "Voice input is already starting. Try again in a moment."; }
  });
  recognition.onresult = event => {
    input.value = event.results[0][0].transcript;
    voiceNote.textContent = "Voice captured. Press send to talk to the prototype.";
  };
  recognition.onerror = () => { voiceNote.textContent = "Microphone unavailable or permission denied. You can type instead."; };
  recognition.onend = () => { if (voiceNote.textContent === "Listening… Please allow microphone access if your browser asks.") voiceNote.textContent = "Voice input stopped."; };
} else {
  voiceButton.disabled = true;
  voiceButton.title = "Voice input is not supported by this browser";
  voiceNote.textContent = "This browser does not support speech recognition. Typing still works.";
}