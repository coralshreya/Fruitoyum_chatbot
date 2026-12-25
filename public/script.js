/**
 * ============================================================================
 * FRUITOYUM — FRONTEND JAVASCRIPT (public/script.js)
 * ============================================================================
 * Handles all interactive features on the Fruitoyum website:
 *   1. Dynamic rendering of:
 *      - 10 Fruit Chaat varieties (with category filter pills)
 *      - 6 Corn Corner varieties
 *      - 4 Special Combos (fruit + corn pairings with exact savings math)
 *   2. Safe image fallback artwork (so cards always look crisp even offline)
 *   3. Mobile navigation drawer, sticky header shadow, scroll-reveal animations
 *   4. Floating AI Chatbot ("Yumi – Your Fruitoyum Assistant"):
 *      - Personalized welcome greeting using the customer's name
 *      - Separate user & assistant message bubbles with timestamps
 *      - Typing indicator animation while awaiting the Gemini backend reply
 *      - Character counter (500-char limit) & client-side validation
 *      - Conversation history sent to POST /api/chat for natural context
 *      - Hindi & English support + quick prompt chips
 *      - Safe HTML escaping to protect against XSS attacks
 *      - Friendly error handling for empty inputs, network issues, & API errors
 *
 * SECURITY NOTE:
 *   - No API key exists anywhere in this file!
 *   - All AI requests go through our backend endpoint: POST /api/chat.
 * ============================================================================
 */

"use strict";

// ----------------------------------------------------------------------------
// 1. MENU DATA (Exact prices & ingredients matching data/business-info.txt)
// ----------------------------------------------------------------------------
const FRUIT_CHAAT_ITEMS = [
  {
    id: "classic-chaat",
    name: "Classic Fruitoyum Chaat",
    price: 50,
    category: "classic",
    tag: "Bestseller",
    tagClass: "",
    seasonal: false,
    image: "images/fc-classic.jpg",
    emoji: "🍎",
    gradient: "linear-gradient(135deg, #26935C, #FF8A43)",
    ingredients: "Apple, banana, papaya, grapes, pomegranate, lemon and chaat masala.",
    note: "Tangy & timeless"
  },
  {
    id: "mango-magic",
    name: "Mango Magic Chaat",
    price: 70,
    category: "tropical",
    tag: "Sweet Hit",
    tagClass: "tag-orange",
    seasonal: true,
    image: "images/fc-mango-magic.jpg",
    emoji: "🥭",
    gradient: "linear-gradient(135deg, #FFD44D, #FF8A43)",
    ingredients: "Mango, pineapple, banana, pomegranate and lime.",
    note: "Juicy tropical glow"
  },
  {
    id: "watermelon-splash",
    name: "Watermelon Splash",
    price: 50,
    category: "refreshing",
    tag: "Cooling",
    tagClass: "tag-red",
    seasonal: true,
    image: "images/fc-watermelon-splash.jpg",
    emoji: "🍉",
    gradient: "linear-gradient(135deg, #E84A5F, #26935C)",
    ingredients: "Watermelon, muskmelon, cucumber, mint and lemon.",
    note: "Hydrating & minty"
  },
  {
    id: "tropical-twist",
    name: "Tropical Twist",
    price: 80,
    category: "tropical",
    tag: "Zesty",
    tagClass: "tag-yellow",
    seasonal: false,
    image: "images/fc-tropical-twist.jpg",
    emoji: "🍍",
    gradient: "linear-gradient(135deg, #FFD44D, #26935C)",
    ingredients: "Pineapple, kiwi, green apple, grapes, orange and lime.",
    note: "Sweet-tangy crunch"
  },
  {
    id: "ruby-blast",
    name: "Ruby Blast",
    price: 80,
    category: "royal",
    tag: "Berry Red",
    tagClass: "tag-red",
    seasonal: true,
    image: "images/fc-ruby-blast.jpg",
    emoji: "🍓",
    gradient: "linear-gradient(135deg, #E84A5F, #FF8A43)",
    ingredients: "Pomegranate, strawberry, apple, grapes and orange.",
    note: "Bright berry burst"
  },
  {
    id: "banana-bonanza",
    name: "Banana Bonanza",
    price: 50,
    category: "classic",
    tag: "Comfort",
    tagClass: "tag-yellow",
    seasonal: false,
    image: "images/fc-banana-bonanza.jpg",
    emoji: "🍌",
    gradient: "linear-gradient(135deg, #F4B942, #FF8A43)",
    ingredients: "Banana, chikoo, apple, papaya, honey and cinnamon.",
    note: "Honey-cinnamon sweet"
  },
  {
    id: "citrus-punch",
    name: "Citrus Punch",
    price: 60,
    category: "refreshing",
    tag: "Citrus",
    tagClass: "tag-orange",
    seasonal: false,
    image: "images/fc-citrus-punch.jpg",
    emoji: "🍊",
    gradient: "linear-gradient(135deg, #FF8A43, #FFD44D)",
    ingredients: "Orange, sweet lime, pineapple, grapes and mint.",
    note: "Minty citrus boost"
  },
  {
    id: "green-garden",
    name: "Green Garden Chaat",
    price: 80,
    category: "refreshing",
    tag: "Crisp Green",
    tagClass: "",
    seasonal: false,
    image: "images/fc-green-garden.jpg",
    emoji: "🥝",
    gradient: "linear-gradient(135deg, #26935C, #78C850)",
    ingredients: "Green apple, pear, kiwi, green grapes, mint and lime.",
    note: "Tart & super fresh"
  },
  {
    id: "tropical-paradise",
    name: "Tropical Paradise",
    price: 70,
    category: "tropical",
    tag: "Island Vibe",
    tagClass: "tag-orange",
    seasonal: true,
    image: "images/fc-tropical-paradise.jpg",
    emoji: "🥥",
    gradient: "linear-gradient(135deg, #FF8A43, #26935C)",
    ingredients: "Papaya, mango, pineapple, coconut and pomegranate.",
    note: "Creamy coconut finish"
  },
  {
    id: "royal-mix",
    name: "Fruitoyum Royal Mix",
    price: 100,
    category: "royal",
    tag: "Signature",
    tagClass: "tag-red",
    seasonal: true,
    image: "images/fc-royal-mix.jpg",
    emoji: "👑",
    gradient: "linear-gradient(135deg, #E84A5F, #FFD44D)",
    ingredients: "Apple, mango, kiwi, strawberry, pineapple, grapes, pomegranate and chaat masala.",
    note: "Our grandest 8-fruit bowl"
  }
];

const CORN_CORNER_ITEMS = [
  {
    id: "classic-masala-corn",
    name: "Classic Masala Corn",
    price: 40,
    tag: "Pocket Friendly",
    tagClass: "tag-yellow",
    image: "images/cc-classic-masala.jpg",
    emoji: "🌽",
    gradient: "linear-gradient(135deg, #E3B017, #FF8A43)",
    description: "Steamed golden sweet corn tossed with classic tangy masala spices and a zesty lime kick.",
    note: "Classic tangy"
  },
  {
    id: "butter-bliss-corn",
    name: "Butter Bliss Corn",
    price: 50,
    tag: "Creamy",
    tagClass: "tag-orange",
    image: "images/cc-butter-bliss.jpg",
    emoji: "🧈",
    gradient: "linear-gradient(135deg, #FFD44D, #E3B017)",
    description: "Warm, tender sweet corn coated generously in rich melted butter for a comforting classic cup.",
    note: "Mild & buttery"
  },
  {
    id: "cheesy-corn-pop",
    name: "Cheesy Corn Pop",
    price: 60,
    tag: "Cheese Lover",
    tagClass: "tag-orange",
    image: "images/cc-cheesy-pop.jpg",
    emoji: "🧀",
    gradient: "linear-gradient(135deg, #FF9E2C, #FFD44D)",
    description: "Hot sweet corn loaded with gooey, creamy cheese flavour for an irresistibly rich snack.",
    note: "Rich & cheesy"
  },
  {
    id: "tandoori-twist-corn",
    name: "Tandoori Twist Corn",
    price: 60,
    tag: "Smoky",
    tagClass: "tag-red",
    image: "images/cc-tandoori-twist.jpg",
    emoji: "🔥",
    gradient: "linear-gradient(135deg, #E84A5F, #FF8A43)",
    description: "Sweet corn tossed in smoky, aromatic tandoori spices for a bold desi flavour punch.",
    note: "Smoky & spiced"
  },
  {
    id: "peri-peri-corn",
    name: "Peri Peri Corn",
    price: 50,
    tag: "Spicy Kick",
    tagClass: "tag-red",
    image: "images/cc-peri-peri.jpg",
    emoji: "🌶️",
    gradient: "linear-gradient(135deg, #D93848, #FF8A43)",
    description: "Fiery, tangy peri peri seasoned sweet corn made for spice lovers craving lively heat.",
    note: "Hot & zesty"
  },
  {
    id: "corn-chaat-blast",
    name: "Corn Chaat Blast",
    price: 60,
    tag: "Street Style",
    tagClass: "",
    image: "images/cc-chaat-blast.jpg",
    emoji: "💥",
    gradient: "linear-gradient(135deg, #26935C, #FFD44D)",
    description: "A lively street-style sweet corn chaat explosion packed with bold chaat flavours and tang.",
    note: "Chatpata blast"
  }
];

const COMBO_ITEMS = [
  {
    id: "fresh-crunchy",
    name: "Fresh & Crunchy Combo",
    price: 85,
    originalPrice: 90,
    fruitId: "classic-chaat",
    cornId: "classic-masala-corn",
    itemsText: "Classic Fruitoyum Chaat (₹50) + Classic Masala Corn (₹40)"
  },
  {
    id: "sweet-cheesy",
    name: "Sweet & Cheesy Combo",
    price: 115,
    originalPrice: 130,
    fruitId: "mango-magic",
    cornId: "cheesy-corn-pop",
    itemsText: "Mango Magic Chaat (₹70) + Cheesy Corn Pop (₹60)"
  },
  {
    id: "cool-spicy",
    name: "Cool & Spicy Combo",
    price: 90,
    originalPrice: 100,
    fruitId: "watermelon-splash",
    cornId: "peri-peri-corn",
    itemsText: "Watermelon Splash (₹50) + Peri Peri Corn (₹50)"
  },
  {
    id: "royal-duo",
    name: "Royal Duo",
    price: 140,
    originalPrice: 150,
    fruitId: "royal-mix",
    cornId: "butter-bliss-corn",
    itemsText: "Fruitoyum Royal Mix (₹100) + Butter Bliss Corn (₹50)"
  }
];

// ----------------------------------------------------------------------------
// 2. SMALL HELPER UTILITIES (INCLUDING XSS SAFETY)
// ----------------------------------------------------------------------------
/**
 * Escapes HTML special characters so user input or AI output can never inject
 * unexpected HTML/scripts into the page (XSS protection).
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

/**
 * Safely formats simple markdown-style bold (**text**) and bullet lists returned
 * by Gemini after escaping all raw HTML first.
 */
function formatAssistantText(rawText) {
  const safe = escapeHtml(rawText);
  const lines = safe.split(/\r?\n/);
  const out = [];
  let inList = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const bulletMatch = line.match(/^[-*•]\s+(.+)/);

    if (bulletMatch) {
      if (!inList) {
        out.push("<ul>");
        inList = true;
      }
      out.push(`<li>${applyInlineFormatting(bulletMatch[1])}</li>`);
    } else {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
      if (line.length > 0) {
        out.push(`<p>${applyInlineFormatting(line)}</p>`);
      }
    }
  }

  if (inList) {
    out.push("</ul>");
  }

  return out.join("");
}

function applyInlineFormatting(escapedText) {
  return escapedText.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

/**
 * Formats the current local time for message timestamps (e.g., "11:45 AM").
 */
function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Generates attractive illustrated fallback HTML whenever a food image file is
 * missing or fails to load — ensuring the layout never looks broken.
 */
function attachImageFallback(imgEl, emoji, label, gradient) {
  imgEl.addEventListener(
    "error",
    () => {
      const fallback = document.createElement("div");
      fallback.className = "img-fallback";
      fallback.style.background = gradient;
      fallback.innerHTML = `<span class="fallback-emoji" aria-hidden="true">${emoji}</span><span>${escapeHtml(label)}</span>`;
      imgEl.replaceWith(fallback);
    },
    { once: true }
  );
}

// ----------------------------------------------------------------------------
// 3. RENDER MENU SECTIONS
// ----------------------------------------------------------------------------
/**
 * Renders the 10 Fruit Chaat cards (or a filtered subset by category).
 */
function renderFruitChaat(filter = "all") {
  const grid = document.getElementById("fruitChaatGrid");
  if (!grid) return;

  const visibleItems =
    filter === "all"
      ? FRUIT_CHAAT_ITEMS
      : FRUIT_CHAAT_ITEMS.filter((item) => item.category === filter);

  grid.innerHTML = visibleItems
    .map(
      (item) => `
      <article class="product-card fruit-card">
        <div class="product-media">
          <img src="${item.image}" alt="${escapeHtml(item.name)} — ${escapeHtml(item.ingredients)}" loading="lazy" />
          <span class="product-tag ${item.tagClass}">${escapeHtml(item.tag)}</span>
          ${item.seasonal ? `<span class="seasonal-pill">Seasonal</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-title-row">
            <h3 class="product-title">${escapeHtml(item.name)}</h3>
            <span class="price-badge">₹${item.price}</span>
          </div>
          <p class="product-desc">${escapeHtml(item.ingredients)}</p>
          <div class="product-footer">
            <span class="ingredient-note">${escapeHtml(item.note)}</span>
            <button type="button" class="ask-item-btn" data-ask="Tell me about ${escapeHtml(item.name)} and its ingredients">
              Ask Yumi
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Bind graceful image fallbacks
  grid.querySelectorAll("img").forEach((img, index) => {
    const item = visibleItems[index];
    attachImageFallback(img, item.emoji, item.name, item.gradient);
  });
}

/**
 * Renders the 6 Corn Corner cards.
 */
function renderCornCorner() {
  const grid = document.getElementById("cornCornerGrid");
  if (!grid) return;

  grid.innerHTML = CORN_CORNER_ITEMS.map(
    (item) => `
      <article class="product-card corn-card">
        <div class="product-media">
          <img src="${item.image}" alt="${escapeHtml(item.name)} — ${escapeHtml(item.description)}" loading="lazy" />
          <span class="product-tag ${item.tagClass}">${escapeHtml(item.tag)}</span>
        </div>
        <div class="product-body">
          <div class="product-title-row">
            <h3 class="product-title">${escapeHtml(item.name)}</h3>
            <span class="price-badge corn-price">₹${item.price}</span>
          </div>
          <p class="product-desc">${escapeHtml(item.description)}</p>
          <div class="product-footer">
            <span class="ingredient-note">${escapeHtml(item.note)}</span>
            <button type="button" class="ask-item-btn" data-ask="Tell me about ${escapeHtml(item.name)}">
              Ask Yumi
            </button>
          </div>
        </div>
      </article>
    `
  ).join("");

  grid.querySelectorAll("img").forEach((img, index) => {
    const item = CORN_CORNER_ITEMS[index];
    attachImageFallback(img, item.emoji, item.name, item.gradient);
  });
}

/**
 * Renders the 4 Special Combo cards pairing exact Fruit Chaat + Corn visuals.
 */
function renderCombos() {
  const grid = document.getElementById("combosGrid");
  if (!grid) return;

  grid.innerHTML = COMBO_ITEMS.map((combo) => {
    const fruit = FRUIT_CHAAT_ITEMS.find((f) => f.id === combo.fruitId);
    const corn = CORN_CORNER_ITEMS.find((c) => c.id === combo.cornId);
    const savings = combo.originalPrice - combo.price;

    return `
      <article class="combo-card">
        <div class="combo-visual">
          <img src="${fruit.image}" alt="${escapeHtml(fruit.name)}" loading="lazy" data-pair="fruit" />
          <img src="${corn.image}" alt="${escapeHtml(corn.name)}" loading="lazy" data-pair="corn" />
          <span class="combo-plus" aria-hidden="true">+</span>
          <span class="savings-badge">Save ₹${savings}!</span>
        </div>
        <div class="combo-body">
          <h3>${escapeHtml(combo.name)}</h3>
          <p class="combo-items">${escapeHtml(combo.itemsText)}</p>
          <div class="combo-price-row">
            <div class="combo-prices">
              <span class="combo-now">₹${combo.price}</span>
              <span class="combo-was">₹${combo.originalPrice}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-ask="Tell me about the ${escapeHtml(combo.name)}">
              Ask Yumi
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".combo-card").forEach((card, idx) => {
    const combo = COMBO_ITEMS[idx];
    const fruit = FRUIT_CHAAT_ITEMS.find((f) => f.id === combo.fruitId);
    const corn = CORN_CORNER_ITEMS.find((c) => c.id === combo.cornId);
    const fImg = card.querySelector('img[data-pair="fruit"]');
    const cImg = card.querySelector('img[data-pair="corn"]');
    if (fImg && fruit) attachImageFallback(fImg, fruit.emoji, fruit.name, fruit.gradient);
    if (cImg && corn) attachImageFallback(cImg, corn.emoji, corn.name, corn.gradient);
  });
}

// ----------------------------------------------------------------------------
// 4. NAVIGATION, FILTERS & SCROLL REVEAL
// ----------------------------------------------------------------------------
function initUIControls() {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");

  // Sticky header shadow on scroll
  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile hamburger toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight active navigation link while scrolling
  const sections = document.querySelectorAll("main section[id]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  // Fruit Chaat filter pills
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFruitChaat(btn.dataset.filter || "all");
    });
  });

  // Subtle reveal-on-scroll animation
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

// ----------------------------------------------------------------------------
// 5. AI CHATBOT ("Yumi – Your Fruitoyum Assistant")
// ----------------------------------------------------------------------------
const CHAT_STORAGE_NAME_KEY = "fruitoyum_customer_name";
const MAX_MESSAGE_LENGTH = 500;

const chatState = {
  isOpen: false,
  isSending: false,
  customerName: "",
  hasStarted: false,
  history: [] // Stores { role: "user" | "model", text: string } sent to backend
};

function initChatbot() {
  const launcher = document.getElementById("chatLauncher");
  const panel = document.getElementById("chatPanel");
  const closeBtn = document.getElementById("chatCloseBtn");
  const resetBtn = document.getElementById("chatResetBtn");
  const nameGate = document.getElementById("chatNameGate");
  const nameForm = document.getElementById("nameGateForm");
  const nameInput = document.getElementById("customerNameInput");
  const skipNameBtn = document.getElementById("skipNameBtn");
  const messagesEl = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");
  const charCounter = document.getElementById("charCounter");
  const suggestions = document.getElementById("chatSuggestions");

  // Restore saved customer name if the visitor has chatted before
  try {
    const saved = localStorage.getItem(CHAT_STORAGE_NAME_KEY);
    if (saved && saved.trim()) {
      chatState.customerName = saved.trim().slice(0, 40);
    }
  } catch {
    // Ignore storage errors (e.g., strict private browsing)
  }

  function openChat(prefillQuestion = "") {
    chatState.isOpen = true;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    launcher.setAttribute("aria-expanded", "true");

    // If user already started or saved a name, skip directly to chat messages
    if (chatState.hasStarted) {
      nameGate.classList.add("hidden");
      chatInput.focus();
    } else if (chatState.customerName) {
      startConversation(chatState.customerName);
    } else {
      nameGate.classList.remove("hidden");
      nameInput.focus();
    }

    if (prefillQuestion) {
      if (!chatState.hasStarted) {
        startConversation(chatState.customerName || "");
      }
      sendMessage(prefillQuestion);
    }
  }

  function closeChat() {
    chatState.isOpen = false;
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    launcher.setAttribute("aria-expanded", "false");
  }

  function scrollMessagesToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  /**
   * Appends a single message bubble to the conversation area.
   */
  function appendMessage(role, text, { isError = false } = {}) {
    const row = document.createElement("div");
    row.className = `msg-row ${role}${isError ? " error" : ""}`;

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    if (role === "bot" && !isError) {
      bubble.innerHTML = formatAssistantText(text);
    } else {
      bubble.textContent = text;
    }

    const meta = document.createElement("span");
    meta.className = "msg-meta";
    const senderLabel = role === "user" ? chatState.customerName || "You" : "Yumi";
    meta.textContent = `${senderLabel} • ${getCurrentTimeLabel()}`;

    row.appendChild(bubble);
    row.appendChild(meta);
    messagesEl.appendChild(row);
    scrollMessagesToBottom();
    return row;
  }

  /**
   * Displays the animated three-dot typing indicator while calling the backend.
   */
  function showTypingIndicator() {
    const row = document.createElement("div");
    row.className = "msg-row bot";
    row.id = "typingIndicatorRow";
    row.innerHTML = `
      <div class="msg-bubble" aria-label="Yumi is typing">
        <div class="typing-dots"><span></span><span></span><span></span></div>
      </div>
      <span class="msg-meta">Yumi is typing...</span>
    `;
    messagesEl.appendChild(row);
    scrollMessagesToBottom();
  }

  function removeTypingIndicator() {
    const existing = document.getElementById("typingIndicatorRow");
    if (existing) existing.remove();
  }

  /**
   * Starts a fresh conversation with a personalized welcome greeting by name!
   */
  function startConversation(name) {
    const cleaned = (name || "").replace(/\s+/g, " ").trim().slice(0, 40);
    chatState.customerName = cleaned;
    chatState.hasStarted = true;
    chatState.history = [];
    messagesEl.innerHTML = "";
    nameGate.classList.add("hidden");

    try {
      if (cleaned) {
        localStorage.setItem(CHAT_STORAGE_NAME_KEY, cleaned);
      } else {
        localStorage.removeItem(CHAT_STORAGE_NAME_KEY);
      }
    } catch {
      // Ignore storage errors
    }

    const greeting = cleaned
      ? `Namaste & welcome, **${cleaned}**! I'm **Yumi**, your Fruitoyum Assistant.\n\nAsk me anything about our **10 Fruit Chaat bowls**, **6 Corn Corner cups**, **4 Special Combos**, prices, hours, or location — in **English or हिंदी**!`
      : `Namaste & welcome to **Fruitoyum**! I'm **Yumi**, your friendly snack assistant.\n\nAsk me about our **10 Fruit Chaat bowls**, **6 Corn Corner cups**, **4 Special Combos**, prices, hours, or location — in **English or हिंदी**!`;

    appendMessage("bot", greeting);
    chatInput.focus();
  }

  /**
   * Sends a user message to POST /api/chat on the Express backend.
   * Handles validation, typing state, history, network failures & API errors.
   */
  async function sendMessage(rawText) {
    if (chatState.isSending) return;

    const text = String(rawText ?? "").trim();

    // Frontend validation for empty message
    if (!text) {
      appendMessage("bot", "Please type a question first so I can help you! 😊", { isError: true });
      chatInput.focus();
      return;
    }

    // Frontend validation for excessively long message
    if (text.length > MAX_MESSAGE_LENGTH) {
      appendMessage(
        "bot",
        `Please keep your message under ${MAX_MESSAGE_LENGTH} characters (currently ${text.length}).`,
        { isError: true }
      );
      return;
    }

    // Ensure chat greeting is shown first
    if (!chatState.hasStarted) {
      startConversation(chatState.customerName);
    }

    chatState.isSending = true;
    sendBtn.disabled = true;
    chatInput.value = "";
    updateCharCounter();

    appendMessage("user", text);
    showTypingIndicator();

    try {
      // Send message + optional name + conversation history to our Node backend
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: text,
          customerName: chatState.customerName,
          history: chatState.history.slice(-10)
        })
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      removeTypingIndicator();

      if (!response.ok) {
        const errMsg =
          data.error ||
          "Sorry, I ran into a temporary issue while answering. Please try again in a moment.";
        appendMessage("bot", errMsg, { isError: true });
        return;
      }

      const reply = (data.reply || "").trim();
      if (!reply) {
        appendMessage("bot", "I didn't receive a clear reply. Please try asking again!", {
          isError: true
        });
        return;
      }

      appendMessage("bot", reply);

      // Record both turns so Yumi remembers recent conversation context
      chatState.history.push({ role: "user", text });
      chatState.history.push({ role: "model", text: reply });
      if (chatState.history.length > 16) {
        chatState.history = chatState.history.slice(-16);
      }
    } catch (networkError) {
      removeTypingIndicator();
      console.error("Chat network error:", networkError);
      appendMessage(
        "bot",
        "Oops! I couldn't connect to the Fruitoyum server. Please make sure the server is running and try again.",
        { isError: true }
      );
    } finally {
      chatState.isSending = false;
      sendBtn.disabled = false;
      chatInput.focus();
    }
  }

  function updateCharCounter() {
    const len = chatInput.value.length;
    charCounter.textContent = `${len}/${MAX_MESSAGE_LENGTH}`;
    charCounter.classList.toggle("warn", len >= MAX_MESSAGE_LENGTH - 40);
  }

  // Event listeners for opening/closing/resetting chat
  launcher.addEventListener("click", () => {
    if (chatState.isOpen) {
      closeChat();
    } else {
      openChat();
    }
  });

  closeBtn.addEventListener("click", closeChat);

  resetBtn.addEventListener("click", () => {
    chatState.hasStarted = false;
    chatState.history = [];
    messagesEl.innerHTML = "";
    nameInput.value = chatState.customerName;
    nameGate.classList.remove("hidden");
    nameInput.focus();
  });

  // Name entry form submission
  nameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startConversation(nameInput.value);
  });

  skipNameBtn.addEventListener("click", () => {
    startConversation("");
  });

  // Chat message form submission
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(chatInput.value);
  });

  chatInput.addEventListener("input", updateCharCounter);

  // Quick prompt suggestion chips
  suggestions.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    sendMessage(chip.dataset.prompt || "");
  });

  // Header/About/Contact buttons that open Yumi
  ["openChatNavBtn", "aboutAskYumiBtn", "contactAskYumiBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", () => {
        // Close mobile nav if open
        const primaryNav = document.getElementById("primaryNav");
        const navToggle = document.getElementById("navToggle");
        if (primaryNav && primaryNav.classList.contains("open")) {
          primaryNav.classList.remove("open");
          navToggle?.classList.remove("open");
          navToggle?.setAttribute("aria-expanded", "false");
        }
        openChat();
      });
    }
  });

  // Delegate "Ask Yumi" buttons inside menu & combo cards
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-ask]");
    if (!trigger) return;
    const question = trigger.getAttribute("data-ask");
    if (question) openChat(question);
  });

  // Close panel on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && chatState.isOpen) {
      closeChat();
    }
  });

  updateCharCounter();
}

// ----------------------------------------------------------------------------
// 6. BOOTSTRAP APPLICATION ON DOM READY
// ----------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderFruitChaat("all");
  renderCornCorner();
  renderCombos();
  initUIControls();
  initChatbot();
});
