/**
 * ============================================================================
 * FLOODAWARE CHATBOT - ADVANCED CONTROLLER (chatbot.js)
 * Pengendali Khusus Chatbot Bencana Banjir (Interaktif, Kemas & Pintar)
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

  // Konfigurasi API
  const API_ENDPOINT = "/api/chat";

  // Sejarah perbualan (untuk konteks AI)
  let chatHistory = [];

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || "").trim();
  }
  const FALLBACK_ENDPOINT = "/chat";
  const SIMULATED_DELAY_MS = 550;

  /**
   * Pangkalan Pengetahuan Tempatan (Bilingual - BM & EN)
   * Menyediakan jawapan berkualiti tinggi dan berstruktur kemas.
   */
  const floodKnowledge = [
    {
      terms: ["sebelum", "sedia", "persediaan", "prepare", "before", "preparation", "awal", "checklist", "senarai semak"],
      answer: `<strong>Panduan Persediaan Awal Sebelum Banjir:</strong>
<ul>
  <li>🎒 <strong>Sediakan Beg Kecemasan (Grab Bag):</strong> Pastikan mengandungi air mineral, makanan tahan lama, lampu suluh, wisel, dan ubat asas.</li>
  <li>📄 <strong>Lindungi Dokumen Penting:</strong> Simpan MyKad, sijil lahir, geran dan pasport dalam beg kalis air di tempat tinggi.</li>
  <li>📍 <strong>Ketahui Lokasi PPS:</strong> Kenal pasti Pusat Pemindahan Sementara (PPS) terdekat dan laluan keluar yang tidak mudah dinaiki air.</li>
  <li>🔌 <strong>Peralatan Rumah:</strong> Alihkan peralatan elektrik, perabot dan barangan berharga ke tingkat atas rumah.</li>
  <li>📱 <strong>Pantau Laporan Cuaca:</strong> Ikuti amaran MetMalaysia dan paras air sungai melalui portal rasmi <em>Public InfoBanjir JPS</em>.</li>
</ul>`
    },
    {
      terms: ["semasa", "sedang", "tengah", "during", "air naik", "terperangkap", "kritikal", "happening"],
      answer: `<strong>Langkah Keselamatan Semasa Banjir Berlaku:</strong>
<ul>
  <li>🔺 <strong>Pindah Segera ke Tempat Tinggi:</strong> Jangan tunggu sehingga air mencecah paras lantai rumah sebelum berpindah.</li>
  <li>⚡ <strong>Matikan Bekalan Elektrik & Gas:</strong> Tutup suis utama (main switch) dan injap tong gas dapur jika masih selamat.</li>
  <li>🚫 <strong>JANGAN Redah Air Deras:</strong> Jangan memandu atau berjalan meredah air banjir. Arus sederas 15 cm sudah mampu menumbangkan orang dewasa.</li>
  <li>⚠️ <strong>Jauhi Tiang & Wayar Elektrik:</strong> Elakkan tiang elektrik tumbang atau kabel yang terendam dalam air bagi mengelakkan renjatan.</li>
  <li>📞 <strong>Kecemasan Terdesak:</strong> Jika terperangkap dan memerlukan bot penyelamat, segera hubungi <strong>999</strong> atau bilik gerakan APM / Bomba.</li>
</ul>`
    },
    {
      terms: ["selepas", "surut", "balik", "after", "recede", "recovery", "cuci", "pembersihan", "kembali"],
      answer: `<strong>Langkah Pemulihan Selepas Banjir Surut:</strong>
<ul>
  <li>✅ <strong>Tunggu Kebenaran Pihak Berkuasa:</strong> Hanya pulang ke rumah apabila pihak berkuasa mengumumkan keadaan benar-benar selamat.</li>
  <li>🔌 <strong>Pemeriksaan Pendawaian Elektrik:</strong> Jangan hidupkan suis elektrik atau perkakas yang ditenggelami air sehingga diperiksa oleh juruelektrik bertauliah.</li>
  <li>🐍 <strong>Awas Haiwan Berbisa:</strong> Ular dan serangga berbisa kerap bersembunyi di celah perabot atau ruang gelap selepas banjir.</li>
  <li>🧤 <strong>Peralatan Perlindungan Diri:</strong> Pakai but getah tebal dan sarung tangan semasa aktiviti mencuci lumpur.</li>
  <li>💧 <strong>Kebersihan Air & Makanan:</strong> Buang makanan yang tercemar dengan air banjir dan masak air sehingga mendidih bagi mengelakkan leptospirosis (kencing tikus).</li>
</ul>`
    },
    {
      terms: ["beg", "kit", "grab bag", "barang", "bekalan", "emergency kit"],
      answer: `<strong>Senarai Semak Beg Kecemasan 72 Jam (Grab Bag):</strong>
<ul>
  <li>💧 <strong>Air Minuman:</strong> Sekurang-kurangnya 3 liter seorang untuk kegunaan 72 jam.</li>
  <li>🥫 <strong>Makanan Kering & Tin:</strong> Biskut, sardin, roti dan makanan tahan lama dengan pembuka tin mudah.</li>
  <li>🔦 <strong>Lampu Suluh & Bateri Ganti:</strong> Serta lampu kecemasan atau lilin kalis angin.</li>
  <li>🩹 <strong>Kit Pertolongan Cemas:</strong> Ubat luka, paracetamol, pembalut dan ubat kronik harian keluarga.</li>
  <li>📢 <strong>Wisel Kecemasan:</strong> Sangat penting untuk memberi isyarat bunyi kepada penyelamat jika terputus hubungan.</li>
  <li>🔋 <strong>Powerbank & Kabel Cas:</strong> Dicas penuh dalam beg plastik kedap udara (ziplock).</li>
  <li>📄 <strong>Salinan Dokumen Penting:</strong> Salinan MyKad, polisi insurans dan wang tunai secukupnya.</li>
</ul>`
    },
    {
      terms: ["nombor", "telefon", "call", "hotline", "talian", "kecemasan", "contact", "emergency", "999", "bomba", "polis", "apm", "nadma"],
      answer: `<strong>Senarai Talian Kecemasan & Agensi Penyelamat Malaysia:</strong>
<ul>
  <li>🚨 <strong>Talian Kecemasan Negara (MERS 999):</strong> <a href="tel:999"><strong>999</strong></a> <em>(Polis, Bomba, APM, Hospital)</em></li>
  <li>🏛️ <strong>Pusat Kawalan Bencana Negara (NDCC NADMA):</strong> 03-8064 2400</li>
  <li>🚒 <strong>Jabatan Bomba dan Penyelamat Malaysia (JBPM):</strong> 03-8892 7600</li>
  <li>🛡️ <strong>Angkatan Pertahanan Awam Malaysia (APM):</strong> 03-8920 6000</li>
  <li>📦 <strong>Jabatan Kebajikan Masyarakat (JKM - Info PPS):</strong> 03-8323 1000 atau Talian Kasih 15999</li>
  <li>🌊 <strong>Laporan Paras Air JPS:</strong> <a href="https://publicinfobanjir.water.gov.my" target="_blank" rel="noopener">publicinfobanjir.water.gov.my</a></li>
</ul>`
    },
    {
      terms: ["tanda", "siren", "paras", "hujan", "amaran", "sign", "warning", "metmalaysia"],
      answer: `<strong>Tanda-Tanda Awal Potensi Kejadian Banjir:</strong>
<ul>
  <li>🌧️ <strong>Hujan Lebat Berterusan:</strong> Curahan hujan lebat tanpa henti selama lebih daripada 2 jam di kawasan rendah.</li>
  <li>🌊 <strong>Kenaikan Cepat Paras Air:</strong> Longkang utama mula melimpah dan air parit berubah warna menjadi keruh berlumpur pekat.</li>
  <li>🔊 <strong>Bunyi Siren Amaran Banjir JPS:</strong> Siren amaran berbunyi menandakan paras air sungai melepasi aras bahaya (Danger Level).</li>
  <li>📱 <strong>Amaran Cuaca MetMalaysia:</strong> Notifikasi amaran Kategori Buruk (Jingga) atau Bahaya (Merah).</li>
</ul>`
    },
    {
      terms: ["pps", "pusat pemindahan", "evakuasi", "evacuation", "tempat lindung"],
      answer: `<strong>Panduan Menuju ke Pusat Pemindahan Sementara (PPS):</strong>
<ul>
  <li>PPS dikendalikan oleh JKM dan biasanya dibuka di sekolah, dewan orang ramai atau kompleks sukan yang diwartakan.</li>
  <li>Bawa bersama beg kecemasan dan daftarkan diri serta setiap ahli keluarga di kaunter pendaftaran PPS.</li>
  <li>Semak status pembukaan PPS terkini menerusi aplikasi rasmi <em>InfoBencana JKM</em> di telefon bimbit anda.</li>
</ul>`
    },
    {
      terms: ["hai", "hello", "hi", "salam", "assalamualaikum", "selamat", "morning"],
      answer: `Hai! 👋 Saya pembantu keselamatan <strong>FloodAware</strong> anda. Saya boleh membantu anda dengan maklumat persediaan menghadapi banjir, SOP keselamatan, nombor talian bantuan 999, serta panduan selepas air surut.<br><br>Ada apa-apa soalan yang ingin anda ketahui?`
    },
    {
      terms: ["terima kasih", "thanks", "thank you", "tq", "ok", "terima kaseh"],
      answer: `Sama-sama! 😊 Sentiasa utamakan keselamatan diri dan keluarga. Sila tanya lagi pada bila-bila masa sekiranya perlukan bantuan lanjut.`
    }
  ];

  /**
   * Format teks respons menjadi HTML yang kemas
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
   * Dapatkan masa semasa (cth: "09:45 AM")
   */
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  /**
   * Tambah mesej ke skrin sembang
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
      ? `ANDA · <time>${timeDisplay}</time>`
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
   * Skrol lancar ke bawah
   */
  function scrollToBottom() {
    if (!messages) return;
    messages.scrollTo({
      top: messages.scrollHeight,
      behavior: "smooth"
    });
  }

  /**
   * Paparkan animasi menaip bot
   */
  function showTypingIndicator() {
    removeTypingIndicator();

    const row = document.createElement("div");
    row.className = "message-row bot-row";
    row.id = "typingIndicator";
    row.innerHTML = `
      <div class="mini-avatar" aria-hidden="true">⌁</div>
      <div class="message-content">
        <span class="sender">FLOODAWARE · MENAIP...</span>
        <div class="bubble bot-bubble typing" aria-label="FloodAware sedang mencari jawapan...">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    messages.appendChild(row);
    scrollToBottom();
  }

  /**
   * Padamkan animasi menaip
   */
  function removeTypingIndicator() {
    const existing = document.getElementById("typingIndicator");
    if (existing) {
      existing.remove();
    }
  }

  /**
   * Cari padanan jawapan terbaik dalam pangkalan pengetahuan
   */
  function matchLocalKnowledge(question) {
    const q = question.toLowerCase();
    
    for (const item of floodKnowledge) {
      const isMatched = item.terms.some((term) => q.includes(term.toLowerCase()));
      if (isMatched) {
        return item.answer;
      }
    }

    return `Maaf, saya belum mempunyai maklumat spesifik tentang persoalan tersebut.<br><br>
Sila cuba pilih topik berikut:
<ul>
  <li><strong>Persediaan sebelum banjir</strong> (Beg kecemasan & dokumen)</li>
  <li><strong>Keselamatan semasa banjir</strong> (Tindakan segera & bahaya arus)</li>
  <li><strong>Langkah selepas banjir</strong> (Pembersihan & pemulihan elektrik)</li>
  <li><strong>Talian kecemasan 999</strong> atau <strong>info lokasi PPS</strong></li>
</ul>
Untuk kes kecemasan ancaman nyawa, sila hubungi talian <strong>999</strong> serta-merta.`;
  }

  /**
   * Dapatkan respons bot (Backend API atau Fallback Tempatan)
   */
  async function getBotResponse(question) {
    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Hantar sejarah ringkas supaya AI faham soalan susulan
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
        // Abaikan ralat; teruskan ke fallback pintar tempatan
      }
    }

    // Simulasi masa respons yang natural
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
    return matchLocalKnowledge(question);
  }

  /**
   * Urus penghantaran mesej
   */
  async function handleSendMessage(rawText) {
    const question = (rawText || "").trim();
    if (!question) {
      if (input) input.focus();
      return;
    }

    // Buang starter prompt chips selepas sembang bermula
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
      console.error("Ralat sembang:", error);
      removeTypingIndicator();
      addMessage(
        "Maaf, sistem mengalami sedikit gangguan teknikal. Sila cuba klik topik yang dicadangkan.",
        "bot"
      );
    } finally {
      if (sendButton) sendButton.disabled = false;
      if (input) input.focus();
    }
  }

  /**
   * Mulakan semula perbualan
   */
  function resetConversation() {
    if (!messages) return;
    chatHistory = [];

    messages.innerHTML = `
      <div class="message-row bot-row">
        <div class="mini-avatar" aria-hidden="true">⌁</div>
        <div class="message-content">
          <span class="sender">FLOODAWARE · BARU SAHAJA</span>
          <div class="bubble bot-bubble">
            Hello semula! 👋 Saya pembantu keselamatan <strong>FloodAware</strong> anda. Sedia menjawab sebarang kemusykilan tentang keselamatan banjir, SOP dan panduan pemindahan.
          </div>
        </div>
      </div>
      <div class="starter-prompts" id="starterPrompts">
        <span>Cadangan soalan pantas:</span>
        <button type="button" data-prompt="Apakah persediaan yang perlu dibuat sebelum banjir berlaku?">
          <span>📦 Persediaan sebelum banjir</span>
        </button>
        <button type="button" data-prompt="Bagaimanakah langkah keselamatan semasa banjir sedang berlaku?">
          <span>🌊 Keselamatan semasa banjir</span>
        </button>
        <button type="button" data-prompt="Apakah barangan penting dalam beg kecemasan banjir?">
          <span>🎒 Senarai beg kecemasan</span>
        </button>
        <button type="button" data-prompt="Apakah yang perlu saya lakukan selepas air banjir surut?">
          <span>🏠 Langkah selepas banjir</span>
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
   * Pasang pemicu butang prompt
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
