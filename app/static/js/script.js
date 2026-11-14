const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const starterPrompts = document.getElementById("starterPrompts");

const sampleAnswers = [
  {
    terms: ["before", "prepare", "preparation", "kit"],
    answer: "Before a flood, take time to prepare:<br><br>1. Prepare an emergency kit with drinking water, ready-to-eat food, a torch, batteries and a first-aid kit.<br>2. Keep identity documents and important items in waterproof bags.<br>3. Know your area's evacuation route and nearest safe location.<br>4. Monitor official weather and flood warnings.<br>5. Charge your phone and keep emergency contacts accessible.<br><br>Follow instructions from local authorities."
  },
  {
    terms: ["during", "safe", "water", "happening"],
    answer: "If flooding is happening:<br><br>1. Move to higher ground or an officially designated evacuation centre.<br>2. Never walk, swim or drive through floodwater.<br>3. Stay away from drains, rivers and electrical wires.<br>4. Switch off electricity only if it is safe to do so.<br>5. Follow evacuation instructions and keep your phone available.<br><br>For immediate emergencies in Malaysia, call <strong>999</strong>."
  },
  {
    terms: ["after", "recede", "recovery", "return"],
    answer: "After a flood:<br><br>1. Return home only when authorities confirm it is safe.<br>2. Avoid standing water, damaged buildings and fallen power lines.<br>3. Do not switch on electrical appliances until they have been checked.<br>4. Use safe drinking water and avoid food contaminated by floodwater.<br>5. Wear protective footwear and gloves during clean-up.<br><br>Seek medical advice if you feel unwell after exposure to floodwater."
  },
  {
    terms: ["warning", "sign", "flash"],
    answer: "Be alert to rapidly rising water, unusually strong currents, heavy or prolonged rainfall, and official flood alerts. Move away from rivers and low-lying areas when conditions become unsafe. Do not wait for water to reach your home before moving to safety."
  }
];

function addMessage(text, sender) {
  const row = document.createElement("div");
  row.className = `message-row ${sender === "user" ? "user-row" : "bot-row"}`;

  if (sender === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "mini-avatar";
    avatar.textContent = "⌁";
    row.appendChild(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";
  const label = document.createElement("span");
  label.className = "sender";
  label.textContent = sender === "user" ? "YOU · JUST NOW" : "FLOODAWARE · JUST NOW";

  const bubble = document.createElement("div");
  bubble.className = `bubble ${sender === "user" ? "user-bubble" : "bot-bubble"}`;
  // User input is always rendered as text to prevent HTML injection.
  if (sender === "user") bubble.textContent = text;
  else bubble.innerHTML = text;

  content.append(label, bubble);
  row.appendChild(content);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function getSampleAnswer(question) {
  const q = question.toLowerCase();
  const match = sampleAnswers.find(item => item.terms.some(term => q.includes(term)));
  return match ? match.answer :
    "I can help with flood preparedness, safety during a flood, emergency kits and post-flood recovery. Could you rephrase your question or choose one of the suggested topics? For urgent situations, contact 999 and follow local authority instructions.";
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "message-row bot-row";
  row.id = "typingIndicator";
  row.innerHTML = '<div class="mini-avatar">⌁</div><div class="message-content"><span class="sender">FLOODAWARE · TYPING</span><div class="bubble bot-bubble typing"><span></span><span></span><span></span></div></div>';
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage(message) {
  const question = message.trim();
  if (!question) {
    input.focus();
    return;
  }

  if (starterPrompts) starterPrompts.remove();
  addMessage(question, "user");
  input.value = "";
  input.focus();
  showTyping();

  window.setTimeout(() => {
    document.getElementById("typingIndicator")?.remove();
    addMessage(getSampleAnswer(question), "bot");
  }, 650);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(input.value);
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.prompt);
    document.getElementById("chat").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.getElementById("clearChat").addEventListener("click", () => {
  messages.innerHTML = `
    <div class="message-row bot-row">
      <div class="mini-avatar">⌁</div>
      <div class="message-content">
        <span class="sender">FLOODAWARE <time>JUST NOW</time></span>
        <div class="bubble bot-bubble">Hello again! 👋 I'm your FloodAware assistant. What would you like to know about flood preparedness, safety or recovery?</div>
      </div>
    </div>
    <div class="starter-prompts" id="starterPrompts">
      <span>Try asking</span>
      <button data-prompt="What should I prepare before a flood?">Prepare for a flood</button>
      <button data-prompt="How can I stay safe during a flood?">Stay safe during a flood</button>
      <button data-prompt="What should I do after flood water recedes?">After a flood</button>
    </div>`;
  messages.querySelectorAll("[data-prompt]").forEach(button =>
    button.addEventListener("click", () => sendMessage(button.dataset.prompt))
  );
});
