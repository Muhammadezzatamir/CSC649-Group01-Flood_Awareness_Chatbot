/**
 * ============================================================================
 * FLOODAWARE CHATBOT - ADVANCED CONTROLLER (chatbot.js)
 * Dedicated Flood Disaster Chatbot Controller (Interactive, Clean & Smart)
 * ============================================================================
 */

(function () {
  "use strict";

  // DOM Elements
  const form = document.getElementById("chatForm");
  const input = document.getElementById("messageInput");
  const messages = document.getElementById("messages");
  const clearBtn = document.getElementById("clearChat");
  const sendButton = form ? form.querySelector(".send-button") : null;

  // API Configuration
  const API_ENDPOINT = "/api/chat";

  // Conversation history (for AI context)
  let chatHistory = [];

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || "").trim();
  }
  const FALLBACK_ENDPOINT = "/chat";
  const SIMULATED_DELAY_MS = 550;

  /**
   * Local Knowledge Base (English Fallback)
   * Provides well-structured safety answers if the backend API is unreachable.
   */
  const floodKnowledge = [
    {
      terms: ["before", "prepare", "preparation", "checklist", "ready", "early"],
      answer: `<strong>Early Preparation Guide Before a Flood:</strong>
<ul>
  <li>🎒 <strong>Prepare an Emergency Kit (Grab Bag):</strong> Pack drinking water, non-perishable food, a flashlight, a whistle, and basic medicines.</li>
  <li>📄 <strong>Protect Important Documents:</strong> Keep your MyKad, birth certificates, land titles, and passport in a waterproof pouch on higher ground.</li>
  <li>📍 <strong>Know Your Nearest PPS:</strong> Identify the nearest Temporary Evacuation Centre (PPS) and safe evacuation routes that are not flood-prone.</li>
  <li>🔌 <strong>Protect Household Items:</strong> Move electrical appliances, furniture, and valuables to upper floors.</li>
  <li>📱 <strong>Monitor Weather Reports:</strong> Follow METMalaysia warnings and river water levels via the official <em>JPS Public InfoBanjir</em> portal.</li>
</ul>`
    },
    {
      terms: ["during", "rising", "trapped", "critical", "happening", "flooding"],
      answer: `<strong>Safety Steps During a Flood:</strong>
<ul>
  <li>🔺 <strong>Move to Higher Ground Immediately:</strong> Do not wait until water reaches your floor before evacuating.</li>
  <li>⚡ <strong>Switch Off Electricity &amp; Gas:</strong> Turn off the main power switch and kitchen gas valve if it is still safe to do so.</li>
  <li>🚫 <strong>DO NOT Cross Fast-Flowing Water:</strong> Never walk or drive through floodwater. Just 15 cm of moving water can knock an adult off their feet.</li>
  <li>⚠️ <strong>Stay Away from Power Lines:</strong> Avoid fallen utility poles or submerged electrical cables to prevent electrocution.</li>
  <li>📞 <strong>Life-Threatening Emergencies:</strong> If trapped and in need of rescue, call <strong>999</strong> immediately or contact APM / Fire Department.</li>
</ul>`
    },
    {
      terms: ["after", "recede", "recovery", "cleanup", "clean", "return"],
      answer: `<strong>Recovery Steps After Floodwater Recedes:</strong>
<ul>
  <li>✅ <strong>Wait for Authorities' Clearance:</strong> Only return home once authorities announce that the area is safe.</li>
  <li>🔌 <strong>Inspect Electrical Wiring:</strong> Do not switch on power or submerged appliances until inspected by a qualified electrician.</li>
  <li>🐍 <strong>Watch Out for Venomous Animals:</strong> Snakes and insects often hide under furniture or in dark spaces after a flood.</li>
  <li>🧤 <strong>Wear Protective Gear:</strong> Wear thick rubber boots and gloves when cleaning up mud and debris.</li>
  <li>💧 <strong>Food &amp; Water Hygiene:</strong> Discard food contaminated by floodwater and boil drinking water to prevent leptospirosis and waterborne illness.</li>
</ul>`
    },
    {
      terms: ["bag", "kit", "grab bag", "pack", "supplies", "emergency kit"],
      answer: `<strong>72-Hour Emergency Kit (Grab Bag) Checklist:</strong>
<ul>
  <li>💧 <strong>Drinking Water:</strong> At least 3 litres per person for 72 hours.</li>
  <li>🥫 <strong>Dry &amp; Canned Food:</strong> Biscuits, canned sardines, bread, and non-perishable food with an easy-open can opener.</li>
  <li>🔦 <strong>Flashlight &amp; Spare Batteries:</strong> Plus an emergency lamp or windproof candles.</li>
  <li>🩹 <strong>First Aid Kit:</strong> Antiseptic, paracetamol, bandages, and daily family prescription medications.</li>
  <li>📢 <strong>Emergency Whistle:</strong> Essential for signalling rescuers if communication is cut off.</li>
  <li>🔋 <strong>Powerbank &amp; Charging Cables:</strong> Fully charged and stored in a sealed ziplock bag.</li>
  <li>📄 <strong>Copies of Important Documents:</strong> Copies of MyKad, insurance policies, and sufficient cash.</li>
</ul>`
    },
    {
      terms: ["number", "phone", "call", "hotline", "contact", "emergency", "999", "fire", "police", "apm", "nadma"],
      answer: `<strong>Malaysia Emergency Hotlines &amp; Rescue Agencies:</strong>
<ul>
  <li>🚨 <strong>National Emergency Line (MERS 999):</strong> <a href="tel:999"><strong>999</strong></a> <em>(Police, Fire Dept, APM, Hospital)</em></li>
  <li>🏛️ <strong>National Disaster Control Centre (NDCC NADMA):</strong> 03-8064 2400</li>
  <li>🚒 <strong>Fire and Rescue Department of Malaysia (JBPM):</strong> 03-8892 7600</li>
  <li>🛡️ <strong>Malaysia Civil Defence Force (APM):</strong> 03-8920 6000</li>
  <li>📦 <strong>Social Welfare Department (JKM - PPS Info):</strong> 03-8323 1000 or Talian Kasih 15999</li>
  <li>🌊 <strong>JPS River Water Levels:</strong> <a href="https://publicinfobanjir.water.gov.my" target="_blank" rel="noopener">publicinfobanjir.water.gov.my</a></li>
</ul>`
    },
    {
      terms: ["sign", "siren", "level", "rain", "warning", "metmalaysia"],
      answer: `<strong>Early Warning Signs of Potential Flooding:</strong>
<ul>
  <li>🌧️ <strong>Continuous Heavy Rain:</strong> Non-stop heavy rainfall for more than 2 hours in low-lying areas.</li>
  <li>🌊 <strong>Rapidly Rising Water Levels:</strong> Main drains overflowing and water turning murky and muddy.</li>
  <li>🔊 <strong>JPS Flood Warning Siren:</strong> Sirens sounding indicate river water levels have exceeded the Danger Level.</li>
  <li>📱 <strong>METMalaysia Weather Alerts:</strong> Severe (Orange) or Danger (Red) weather warning notifications.</li>
</ul>`
    },
    {
      terms: ["pps", "evacuation", "shelter", "evacuate", "centre"],
      answer: `<strong>Guide to Temporary Evacuation Centres (PPS):</strong>
<ul>
  <li>PPS shelters are managed by JKM and are typically opened at designated schools, community halls, or sports complexes.</li>
  <li>Bring your emergency kit and register yourself and all family members at the PPS registration counter.</li>
  <li>Check the latest open PPS status through the official <em>InfoBencana JKM</em> portal or MyIBJKM app.</li>
</ul>`
    },
    {
      terms: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      answer: `Hello! 👋 I am your <strong>FloodAware</strong> safety assistant. I can help you with flood preparation, safety SOPs, emergency hotline 999 info, and post-flood recovery guidance.<br><br>What would you like to know?`
    },
    {
      terms: ["thanks", "thank you", "tq", "ok"],
      answer: `You're welcome! 😊 Always prioritize your safety and your family's safety. Feel free to ask anytime if you need further assistance.`
    }
  ];

  /**
   * Format response text into clean HTML
   */
  function formatResponse(text) {
    if (!text) return "";
    if (/<[a-z][\s\S]*>/i.test(text)) {
      return text;
    }
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n\n/g, "<br><br>")
      .replace(/\n/g, "<br>");
  }

  /**
   * Get current time (e.g. "09:45 AM")
   */
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  /**
   * Append a message to the chat window
   */
  function addMessage(text, sender, time = null) {
    if (!messages) return;

    const row = document.createElement("div");
    row.className = `message-row ${sender === "user" ? "user-row" : "bot-row"}`;

    if (sender === "bot") {
      const avatar = document.createElement("div");
      avatar.className = "mini-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = "⌁";
      row.appendChild(avatar);
    }

    const content = document.createElement("div");
    content.className = "message-content";

    const label = document.createElement("span");
    label.className = "sender";
    const timeDisplay = time || getCurrentTime();
    label.innerHTML = sender === "user"
      ? `YOU · <time>${timeDisplay}</time>`
      : `FLOODAWARE · <time>${timeDisplay}</time>`;

    const bubble = document.createElement("div");
    bubble.className = `bubble ${sender === "user" ? "user-bubble" : "bot-bubble"}`;

    if (sender === "user") {
      bubble.textContent = text;
    } else {
      bubble.innerHTML = formatResponse(text);
    }

    content.appendChild(label);
    content.appendChild(bubble);
    row.appendChild(content);

    messages.appendChild(row);
    scrollToBottom();
  }

  /**
   * Smoothly scroll to the bottom of the messages container
   */
  function scrollToBottom() {
    if (!messages) return;
    messages.scrollTo({
      top: messages.scrollHeight,
      behavior: "smooth"
    });
  }

  /**
   * Show bot typing animation
   */
  function showTypingIndicator() {
    removeTypingIndicator();

    const row = document.createElement("div");
    row.className = "message-row bot-row";
    row.id = "typingIndicator";
    row.innerHTML = `
      <div class="mini-avatar" aria-hidden="true">⌁</div>
      <div class="message-content">
        <span class="sender">FLOODAWARE · TYPING...</span>
        <div class="bubble bot-bubble typing" aria-label="FloodAware is finding an answer...">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    messages.appendChild(row);
    scrollToBottom();
  }

  /**
   * Remove typing animation
   */
  function removeTypingIndicator() {
    const existing = document.getElementById("typingIndicator");
    if (existing) {
      existing.remove();
    }
  }

  /**
   * Find the best matching answer in the local knowledge base
   */
  function matchLocalKnowledge(question) {
    const q = question.toLowerCase();

    for (const item of floodKnowledge) {
      const isMatched = item.terms.some((term) => q.includes(term.toLowerCase()));
      if (isMatched) {
        return item.answer;
      }
    }

    return `Sorry, I don't have specific information on that question yet.<br><br>
Please try choosing one of these topics:
<ul>
  <li><strong>Before flood preparation</strong> (Emergency kit &amp; documents)</li>
  <li><strong>Safety during a flood</strong> (Immediate actions &amp; floodwater dangers)</li>
  <li><strong>Steps after a flood</strong> (Cleanup &amp; electrical safety)</li>
  <li><strong>Emergency hotline 999</strong> or <strong>PPS evacuation centre info</strong></li>
</ul>
For life-threatening emergencies, please call <strong>999</strong> immediately.`;
  }

  /**
   * Get bot response (Backend API or Local Fallback)
   */
  async function getBotResponse(question) {
    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Send brief history so AI understands follow-up questions
        body: JSON.stringify({ message: question, history: chatHistory.slice(-6) })
      });

      if (response.ok) {
        const data = await response.json();
        return data.response || data.reply || data.answer || data.message;
      }
    } catch (e) {
      try {
        const altResponse = await fetch(FALLBACK_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question })
        });
        if (altResponse.ok) {
          const altData = await altResponse.json();
          return altData.response || altData.reply || altData.answer || altData.message;
        }
      } catch (err) {
        // Ignore error; proceed to local fallback
      }
    }

    // Simulate natural response delay
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
    return matchLocalKnowledge(question);
  }

  /**
   * Handle sending a message
   */
  async function handleSendMessage(rawText) {
    const question = (rawText || "").trim();
    if (!question) {
      if (input) input.focus();
      return;
    }

    // Remove starter prompt chips once chat starts
    const currentStarterPrompts = document.getElementById("starterPrompts");
    if (currentStarterPrompts) {
      currentStarterPrompts.remove();
    }

    addMessage(question, "user");

    if (input) {
      input.value = "";
      input.focus();
    }

    if (sendButton) sendButton.disabled = true;
    showTypingIndicator();

    try {
      const botAnswer = await getBotResponse(question);
      removeTypingIndicator();
      addMessage(botAnswer, "bot");
      chatHistory.push({ role: "user", text: question });
      chatHistory.push({ role: "bot", text: stripHtml(botAnswer) });
      if (chatHistory.length > 12) chatHistory = chatHistory.slice(-12);
    } catch (error) {
      console.error("Chat error:", error);
      removeTypingIndicator();
      addMessage(
        "Sorry, the system encountered a technical issue. Please try clicking one of the suggested topics.",
        "bot"
      );
    } finally {
      if (sendButton) sendButton.disabled = false;
      if (input) input.focus();
    }
  }

  /**
   * Reset the conversation
   */
  function resetConversation() {
    if (!messages) return;
    chatHistory = [];

    messages.innerHTML = `
      <div class="message-row bot-row">
        <div class="mini-avatar" aria-hidden="true">⌁</div>
        <div class="message-content">
          <span class="sender">FLOODAWARE · JUST NOW</span>
          <div class="bubble bot-bubble">
            Hello again! 👋 I am your <strong>FloodAware</strong> safety assistant. Ready to answer any questions about flood safety, SOPs, and evacuation guidance.
          </div>
        </div>
      </div>
      <div class="starter-prompts" id="starterPrompts">
        <span>Quick question suggestions:</span>
        <button type="button" data-prompt="What preparations should I make before a flood occurs?">
          <span>📦 Before flood preparation</span>
        </button>
        <button type="button" data-prompt="What are the safety steps to take during a flood?">
          <span>🌊 Safety during a flood</span>
        </button>
        <button type="button" data-prompt="What should I pack in a flood emergency kit?">
          <span>🎒 Emergency kit checklist</span>
        </button>
        <button type="button" data-prompt="What should I do after the floodwater recedes?">
          <span>🏠 Steps after a flood</span>
        </button>
      </div>
    `;

    bindPromptButtons();
    if (input) {
      input.value = "";
      input.focus();
    }
    scrollToBottom();
  }

  /**
   * Bind click handlers to prompt buttons
   */
  function bindPromptButtons() {
    const promptButtons = document.querySelectorAll("[data-prompt]");
    promptButtons.forEach((btn) => {
      btn.onclick = (e) => {
        e.preventDefault();
        const promptText = btn.getAttribute("data-prompt");
        if (promptText) {
          handleSendMessage(promptText);
          const chatTarget = document.getElementById("chat");
          if (chatTarget) {
            chatTarget.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      };
    });
  }

  // Event Listeners
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (input) handleSendMessage(input.value);
    });
  }

  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage(input.value);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      resetConversation();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindPromptButtons();
    if (input) input.focus();
  });

  bindPromptButtons();
})();
