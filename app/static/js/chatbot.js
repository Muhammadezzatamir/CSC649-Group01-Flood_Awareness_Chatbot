/**
 * ============================================================================
 * FLOODAWARE CHATBOT - JAVASCRIPT CONTROLLER (chatbot.js)
 * Khusus untuk fungsi dan logik Chatbot Kesedaran Banjir sahaja.
 * ============================================================================
 */

(function () {
  "use strict";

  // DOM Elements
  const form = document.getElementById("chatForm");
  const input = document.getElementById("messageInput");
  const messages = document.getElementById("messages");
  const clearBtn = document.getElementById("clearChat");
  const starterPrompts = document.getElementById("starterPrompts");
  const sendButton = form ? form.querySelector(".send-button") : null;

  // Configuration
  const API_ENDPOINT = "/api/chat"; // Backend endpoint jika disambungkan nanti
  const FALLBACK_ENDPOINT = "/chat";
  const TYPING_DELAY_MS = 600; // Simulasi masa berfikir jika tiada backend

  /**
   * Pangkalan Pengetahuan Tempatan (Local Knowledge Base - BM & EN)
   * Digunakan sebagai fallback sekiranya backend belum disambung atau offline.
   */
  const localKnowledgeBase = [
    {
      keywords: ["sebelum", "sedia", "persediaan", "prepare", "before", "preparation", "langkah awal", "pelan kecemasan"],
      answer: `<strong>Panduan Persediaan Sebelum Banjir (Before Flood):</strong>
<ul>
  <li><strong>Sediakan Beg Kecemasan (Ready-to-Go Bag):</strong> Simpan air minuman bersih, makanan tahan lama, lampu suluh, bateri tambahan, ubat asas dan wisel.</li>
  <li><strong>Lindungi Dokumen Penting:</strong> Masukkan surat beranak, kad pengenalan, geran dan dokumen penting ke dalam fail atau beg kalis air.</li>
  <li><strong>Ketahui Laluan & Pusat Pemindahan:</strong> Kenal pasti Pusat Pemindahan Sementara (PPS) terdekat dan laluan keluar selamat dari kawasan rumah anda.</li>
  <li><strong>Periksa Sistem Saliran:</strong> Bersihkan longkang di sekeliling rumah agar air mengalir lancar.</li>
  <li><strong>Pantau Amaran Cuaca:</strong> Ikuti laporan MetMalaysia dan amaran aras air sungai dari portal InfoBanjir JPS.</li>
</ul>`
    },
    {
      keywords: ["semasa", "tengah", "sedang", "during", "happening", "terperangkap", "dalam air"],
      answer: `<strong>Tindakan Penting Semasa Banjir (During Flood):</strong>
<ul>
  <li><strong>Pindah Segera ke Tempat Tinggi:</strong> Jangan tunggu sehingga air mencecah paras lantai rumah sebelum berpindah.</li>
  <li><strong>Putuskan Bekalan Elektrik & Gas:</strong> Matikan suis utama elektrik dan injap gas dapur jika masih selamat untuk berbuat demikian.</li>
  <li><strong>JANGAN Redah Air Banjir:</strong> Elakkan memandu atau berjalan meredah air deras. Air sedalam 15cm boleh menumbangkan anda, dan 30cm boleh menghanyutkan kenderaan.</li>
  <li><strong>Jauhi Tiang & Wayar Elektrik:</strong> Waspada risiko renjatan arus elektrik di dalam air.</li>
  <li><strong>Talian Kecemasan:</strong> Jika terperangkap dan memerlukan bot penyelamat, segera hubungi <strong>999</strong> atau talian bilik gerakan bencana APM / Bomba.</li>
</ul>`
    },
    {
      keywords: ["selepas", "surut", "balik", "after", "recede", "recovery", "kembali", "pembersihan", "cuci"],
      answer: `<strong>Langkah Keselamatan Selepas Banjir (After Flood / Recovery):</strong>
<ul>
  <li><strong>Tunggu Pengesahan Pihak Berkuasa:</strong> Hanya pulang ke rumah selepas pihak berkuasa mengesahkan kawasan tersebut selamat.</li>
  <li><strong>Periksa Pendawaian Elektrik:</strong> Jangan hidupkan suis elektrik atau perkakasan sebelum diperiksa oleh juruelektrik bertauliah.</li>
  <li><strong>Waspada Haiwan Berbisa:</strong> Ular, lipan dan kala jengking sering mencari perlindungan di celah almari atau bumbung rumah.</li>
  <li><strong>Pakai Peralatan Perlindungan:</strong> Gunakan but getah dan sarung tangan getah semasa kerja pembersihan sisa lumpur.</li>
  <li><strong>Air Minum Bersih:</strong> Didihkan air minuman atau gunakan air botol untuk mengelakkan penyakit bawaan air seperti taun dan kencing tikus (leptospirosis).</li>
</ul>`
    },
    {
      keywords: ["kit", "beg", "kecemasan", "emergency kit", "barang", "bekalan"],
      answer: `<strong>Senarai Semak Beg Kecemasan Banjir (Grab Bag):</strong>
<ul>
  <li>💧 <strong>Air Minuman & Makanan:</strong> Bekalan sekurang-kurangnya untuk 72 jam (biskut, tin bertutup tarik).</li>
  <li>🔦 <strong>Lampu Suluh & Bateri Ganti:</strong> Serta lampu kecemasan atau lilin.</li>
  <li>🩹 <strong>Kit Pertolongan Cemas & Ubat Peribadi:</strong> Termasuk ubat preskripsi penyakit kronik (cth: kencing manis, darah tinggi).</li>
  <li>📄 <strong>Dokumen Penting (Kalis Air):</strong> Salinan MyKad, pasport, geran, sijil lahir.</li>
  <li>🔋 <strong>Powerbank & Kabel Pengecas:</strong> Pastikan sentiasa dicas penuh.</li>
  <li>👕 <strong>Pakaian Ganti & Selimut Ringan.</strong></li>
  <li>📢 <strong>Wisel Kecemasan:</strong> Sangat penting untuk menarik perhatian anggota penyelamat jika terperangkap.</li>
</ul>`
    },
    {
      keywords: ["nombor", "kecemasan", "talian", "hubungi", "call", "hotline", "emergency", "telefon", "nadma", "bomba", "polis", "apm"],
      answer: `<strong>Talian Penting Semasa Kecemasan Bencana:</strong>
<ul>
  <li>🚨 <strong>Talian Kecemasan Malaysia:</strong> <a href="tel:999" style="color:#1769aa;font-weight:700;">999</a> (Polis, Bomba & Penyelamat, APM, Hospital)</li>
  <li>🏛️ <strong>NADMA Pusat Kawalan Bencana Negara (NDCC):</strong> 03-8064 2400</li>
  <li>🚒 <strong>Bilik Gerakan Bomba & Penyelamat:</strong> 03-8892 7600</li>
  <li>🛡️ <strong>Angkatan Pertahanan Awam (APM):</strong> 03-8920 6000</li>
  <li>📦 <strong>Jabatan Kebajikan Masyarakat (JKM - Pengurusan PPS):</strong> 108 atau 03-8323 1000</li>
  <li>🌐 <strong>Maklumat Paras Air & Hujan JPS:</strong> <a href="https://publicinfobanjir.water.gov.my" target="_blank" rel="noopener">publicinfobanjir.water.gov.my</a></li>
</ul>`
    },
    {
      keywords: ["tanda", "amaran", "warning", "paras air", "siren", "hujan lebat", "sign"],
      answer: `<strong>Tanda-Tanda Awal Kemungkinan Berlaku Banjir:</strong>
<ul>
  <li>🌧️ <strong>Hujan Lebat Berterusan:</strong> Hujan tanpa henti selama lebih daripada 2 hingga 3 jam di kawasan rendah.</li>
  <li>🌊 <strong>Kenaikan Mendadak Paras Air:</strong> Air longkang, parit utama atau sungai melimpah naik ke tebing.</li>
  <li>🔊 <strong>Bunyi Siren Amaran Banjir JPS:</strong> Siren berbunyi secara berkala menandakan paras air telah mencecah tahap bahaya.</li>
  <li>⚠️ <strong>Warna Air Sungai Berubah:</strong> Air bertukar menjadi sangat keruh atau berlumpur pekat dengan arus deras luar biasa.</li>
  <li>📱 <strong>Amaran Amaran Cuaca MetMalaysia:</strong> Kategori Waspada (Kuning), Buruk (Jingga) atau Bahaya (Merah).</li>
</ul>`
    },
    {
      keywords: ["pps", "pusat pemindahan", "evakuasi", "evacuation", "tempat perlindungan", "jkm"],
      answer: `<strong>Panduan Berpindah ke Pusat Pemindahan Sementara (PPS):</strong>
<ul>
  <li>Pusat Pemindahan Sementara (PPS) biasanya dibuka di dewan orang ramai, sekolah atau balai raya yang diwartakan oleh JKM & Jawatankuasa Bencana Daerah.</li>
  <li>Bawa bersama beg kecemasan dan pastikan setiap ahli keluarga didaftarkan sebaik tiba di kaunter pendaftaran PPS.</li>
  <li>Ikuti maklumat semasa lokasi PPS yang dibuka melalui aplikasi <em>InfoBencana JKM</em> di Google Play Store / Apple App Store.</li>
</ul>`
    },
    {
      keywords: ["hai", "hello", "hi", "salam", "assalamualaikum", "morning", "pagi", "petang", "selamat"],
      answer: `Hai! 👋 Saya pembantu maya <strong>FloodAware</strong> anda. Saya boleh membantu anda memahami persediaan awal banjir, langkah keselamatan semasa air naik, talian kecemasan 999, serta panduan selepas banjir.<br><br>Ada apa-apa soalan mengenai keselamatan banjir yang boleh saya bantu?`
    },
    {
      keywords: ["terima kasih", "thanks", "thank you", "tq", "ok", "okay"],
      answer: `Sama-sama! 😊 Sentiasa utamakan keselamatan diri dan keluarga. Jangan teragak-agak bertanya lagi jika perlukan maklumat lanjut berkaitan keselamatan banjir.`
    }
  ];

  /**
   * Format teks menjadi HTML mesra bacaan:
   * Menukar baris baru kepada <br> dan memproses teks ringkas.
   */
  function formatResponse(text) {
    if (!text) return "";
    // Jika jawapan telah mengandungi HTML (contoh dari local knowledge), kekalkan
    if (/<[a-z][\s\S]*>/i.test(text)) {
      return text;
    }
    // Jika plain text biasa, tukar baris baru kepada <br>
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n\n/g, "<br><br>")
      .replace(/\n/g, "<br>");
  }

  /**
   * Dapatkan masa semasa berformat (contoh: "10:30 AM")
   */
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  /**
   * Tambah mesej ke dalam tetingkap chat
   * @param {string} text - Kandungan mesej
   * @param {'user'|'bot'} sender - Penghantar ('user' atau 'bot')
   * @param {string} [time] - Label masa pilihan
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
      ? `ANDA <time>${timeDisplay}</time>`
      : `FLOODAWARE <time>${timeDisplay}</time>`;

    const bubble = document.createElement("div");
    bubble.className = `bubble ${sender === "user" ? "user-bubble" : "bot-bubble"}`;

    // Pastikan input pengguna sentiasa disanitasi sebagai plain text untuk cegah XSS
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
   * Skrol ke mesej paling bawah dengan lancar
   */
  function scrollToBottom() {
    if (!messages) return;
    messages.scrollTo({
      top: messages.scrollHeight,
      behavior: "smooth"
    });
  }

  /**
   * Paparkan animasi 'bot sedang menaip...'
   */
  function showTypingIndicator() {
    removeTypingIndicator(); // Pastikan tiada duplikasi

    const row = document.createElement("div");
    row.className = "message-row bot-row";
    row.id = "typingIndicator";
    row.innerHTML = `
      <div class="mini-avatar" aria-hidden="true">⌁</div>
      <div class="message-content">
        <span class="sender">FLOODAWARE <time>MENAIP...</time></span>
        <div class="bubble bot-bubble typing" aria-label="FloodAware sedang berfikir...">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    messages.appendChild(row);
    scrollToBottom();
  }

  /**
   * Buang indikator menaip
   */
  function removeTypingIndicator() {
    const existing = document.getElementById("typingIndicator");
    if (existing) {
      existing.remove();
    }
  }

  /**
   * Cari jawapan daripada Pangkalan Pengetahuan Tempatan
   */
  function findLocalAnswer(question) {
    const q = question.toLowerCase();
    
    for (const item of localKnowledgeBase) {
      const match = item.keywords.some((kw) => q.includes(kw.toLowerCase()));
      if (match) {
        return item.answer;
      }
    }

    // Default fallback answer
    return `Maaf, saya belum mempunyai maklumat terperinci mengenai soalan tersebut.<br><br>
Anda boleh bertanya tentang:
<ul>
  <li><strong>Persediaan sebelum banjir</strong> (Emergency kit, dokumen penting)</li>
  <li><strong>Keselamatan semasa banjir</strong> (Tempat selamat, risiko elektrik)</li>
  <li><strong>Langkah selepas banjir</strong> (Pembersihan, penyakit bawaan air)</li>
  <li><strong>Talian kecemasan & amaran awal</strong> (999, siren JPS, PPS)</li>
</ul>
Untuk sebarang kecemasan genting yang mengancam nyawa, sila segera dail talian kecemasan <strong>999</strong>.`;
  }

  /**
   * Panggil API backend atau fallback ke local knowledge
   */
  async function fetchBotResponse(question) {
    // Cuba panggil API backend terlebih dahulu
    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question })
      });

      if (response.ok) {
        const data = await response.json();
        return data.response || data.reply || data.answer || data.message;
      }
    } catch (e) {
      // Backend mungkin belum disediakan, cuba fallback endpoint seterusnya
      try {
        const fallbackResp = await fetch(FALLBACK_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question })
        });
        if (fallbackResp.ok) {
          const fbData = await fallbackResp.json();
          return fbData.response || fbData.reply || fbData.answer || fbData.message;
        }
      } catch (err) {
        // Backend offline / not connected - teruskan ke local knowledge base
      }
    }

    // Simulasi masa respons supaya kelihatan responsif dan natural
    await new Promise((resolve) => setTimeout(resolve, TYPING_DELAY_MS));
    return findLocalAnswer(question);
  }

  /**
   * Urus penghantaran mesej oleh pengguna
   * @param {string} rawText 
   */
  async function handleSendMessage(rawText) {
    const question = (rawText || "").trim();
    if (!question) {
      if (input) input.focus();
      return;
    }

    // Buang 'starter prompts' cadangan soalan awal apabila perbualan bermula
    const currentStarterPrompts = document.getElementById("starterPrompts");
    if (currentStarterPrompts) {
      currentStarterPrompts.remove();
    }

    // Paparkan mesej pengguna
    addMessage(question, "user");

    // Kosongkan dan fokus semula input
    if (input) {
      input.value = "";
      input.focus();
    }

    // Kunci butang hantar sementara menunggu jawapan
    if (sendButton) sendButton.disabled = true;

    // Paparkan indikator menaip
    showTypingIndicator();

    try {
      const botReply = await fetchBotResponse(question);
      removeTypingIndicator();
      addMessage(botReply, "bot");
    } catch (error) {
      console.error("Ralat mendapatkan respons:", error);
      removeTypingIndicator();
      addMessage(
        "Maaf, berlaku ralat teknikal. Sila cuba sekali lagi atau pilih topik yang dicadangkan.",
        "bot"
      );
    } finally {
      if (sendButton) sendButton.disabled = false;
      if (input) input.focus();
    }
  }

  /**
   * Set semula chat (Mulakan perbualan baru)
   */
  function resetConversation() {
    if (!messages) return;

    messages.innerHTML = `
      <div class="message-row bot-row">
        <div class="mini-avatar" aria-hidden="true">⌁</div>
        <div class="message-content">
          <span class="sender">FLOODAWARE <time>BARU SAHAJA</time></span>
          <div class="bubble bot-bubble">
            Hello semula! 👋 Saya pembantu maya FloodAware anda. Ada apa-apa soalan mengenai persediaan banjir, langkah keselamatan, atau pemulihan yang ingin anda ketahui?
          </div>
        </div>
      </div>
      <div class="starter-prompts" id="starterPrompts">
        <span>Cadangan soalan pantas:</span>
        <button type="button" data-prompt="Apakah persediaan yang perlu dibuat sebelum banjir berlaku?">Persediaan sebelum banjir</button>
        <button type="button" data-prompt="Bagaimanakah langkah keselamatan semasa banjir sedang berlaku?">Keselamatan semasa banjir</button>
        <button type="button" data-prompt="Apakah yang perlu saya lakukan selepas air banjir surut?">Langkah selepas banjir</button>
        <button type="button" data-prompt="Apakah barangan penting dalam beg kecemasan banjir?">Senarai beg kecemasan</button>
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
   * Pasang event listener untuk butang [data-prompt] (termasuk topik sidebar & prompt chips)
   */
  function bindPromptButtons() {
    const promptButtons = document.querySelectorAll("[data-prompt]");
    promptButtons.forEach((btn) => {
      // Elakkan pendua listener
      btn.onclick = (e) => {
        e.preventDefault();
        const promptText = btn.getAttribute("data-prompt");
        if (promptText) {
          handleSendMessage(promptText);
          const chatSection = document.getElementById("chat");
          if (chatSection) {
            chatSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      };
    });
  }

  // Event Listener: Form Submit
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (input) {
        handleSendMessage(input.value);
      }
    });
  }

  // Event Listener: Enter Key on Input Field
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage(input.value);
      }
    });
  }

  // Event Listener: Butang Clear / New Chat
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      resetConversation();
    });
  }

  // Inisialisasi awal
  document.addEventListener("DOMContentLoaded", () => {
    bindPromptButtons();
    if (input) input.focus();
  });

  // Pasang butang prompt yang sedia ada serta-merta
  bindPromptButtons();
})();
