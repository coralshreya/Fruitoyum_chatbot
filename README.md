# Fruitoyum_chatbot
AI powered Fruit Chaat and Corn Business website 

---

# Fruitoyum — AI-Powered Fruit Chaat & Corn Business Website

**Tagline:** *Fresh Fruit. Tasty Corn. Happy Bites!*

Fruitoyum is a colourful, mobile-first business website demonstrating the integration of the **Google Gemini API** (via the official `@google/genai` SDK) into a full-stack Node.js + Express.js web application. It showcases both **fresh fruit chaat** and **tasty sweet corn** equally, paired with **Yumi – Your Fruitoyum Assistant**, a bilingual (English & Hindi) AI chatbot grounded strictly in verified business knowledge.

> **Academic Note:** Fruitoyum is a fictional sample business located in **Katihar, Bihar**, built for an academic assignment demonstrating LLM API integration. No phone numbers, emails, delivery policies, or live stock figures are fabricated.

---

## Key Features

- **Modern, Responsive Brand Website:** Built with semantic HTML5, CSS3, and Vanilla JavaScript using Fruitoyum's palette:
  - Fresh Green `#26935C`
  - Sunny Yellow `#FFD44D`
  - Fruit Orange `#FF8A43`
  - Cream `#FFF6E8`
  - Watermelon Red `#E84A5F`
- **Complete Menu Sections:**
  - **Fruit Chaat Collection** — 10 varieties (₹50–₹100) with category filters (`All`, `Classic & Sweet`, `Tropical`, `Cool & Citrus`, `Signature`) and seasonal availability notes.
  - **Corn Corner** — 6 hot sweet corn varieties (₹40–₹60).
  - **Special Combos** — 4 curated Fruit Chaat + Corn pairings (₹85–₹140) displaying exact savings.
  - **About Us & Contact** — Business story, Katihar, Bihar location, hours (`10 AM – 9 PM`), and walk-in/takeaway services.
- **Floating AI Chatbot — "Yumi – Your Fruitoyum Assistant":**
  - Personalized welcome greeting using the customer's name (with optional Guest mode).
  - Separate user and assistant bubbles with timestamps and animated typing indicator.
  - Supports **English, Hindi (Devanagari), and Hinglish**.
  - Quick prompt suggestion chips and "Ask Yumi" buttons on every menu item & combo card.
  - Grounded strictly in [`data/business-info.txt`](data/business-info.txt) so Yumi politely admits when info is unavailable (phone, delivery, live stock, etc.).
- **Security & Error Handling:**
  - `GEMINI_API_KEY` stays strictly on the backend in `.env` (excluded via `.gitignore`).
  - Input validation for empty, non-string, malformed JSON, and excessively long messages (`> 500` chars).
  - Per-IP rate limiting, request timeouts, safe HTTP headers, and XSS HTML escaping.
  - Graceful messages for missing/invalid API keys, API quota limits, and network errors.

---

## Project Structure

```text
Fruitoyum/
├── data/
│   └── business-info.txt    # Verified business knowledge base for Yumi
├── public/
│   ├── images/              # Food photography assets for hero, fruits & corn
│   ├── index.html           # Main responsive website + chatbot widget markup
│   ├── style.css            # Mobile-first brand styling & animations
│   └── script.js            # Menu rendering, filters, validation & chat logic
├── server.js                # Express backend + official @google/genai SDK
├── package.json             # Dependencies and npm scripts
├── .env                     # Local secret config (ignored by Git)
├── .env.example             # Safe template for GitHub
├── .gitignore               # Protects .env and node_modules
└── README.md                # Setup, usage, and testing guide
```

---

## Setup & Installation

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v26)
- A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

### 2. Install Dependencies
```bash
npm install
```
*(On Windows PowerShell if script execution is restricted, use `npm.cmd install`.)*

### 3. Configure Environment Variables
Copy `.env.example` to `.env` (already created locally for you):
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
PORT=3000
```
Replace `your_actual_gemini_api_key_here` with your real API key from Google AI Studio.

> **Security Reminder:** Never commit `.env` to GitHub and never paste your API key inside `public/script.js` or `public/index.html`.

### 4. Start the Server
```bash
npm start
```
Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

For development with auto-restart:
```bash
npm run dev
```

---

## API Reference

### `GET /api/health`
Returns server status and whether `GEMINI_API_KEY` and `data/business-info.txt` are loaded (never exposes the key).

### `POST /api/chat`
Sends a message to Yumi powered by Google Gemini.

**Request Body:**
```json
{
  "message": "Suggest a cool and spicy combo",
  "customerName": "Priya",
  "history": [
    { "role": "user", "text": "Hi" },
    { "role": "model", "text": "Namaste Priya! How can I help?" }
  ]
}
```

**Success Response (`200 OK`):**
```json
{
  "reply": "You'll love our Cool & Spicy Combo (₹90)...",
  "assistant": "Yumi – Your Fruitoyum Assistant"
}
```

**Validation / Error Status Codes:**
- `400` — Empty message, message over 500 chars, or invalid JSON payload
- `413` — Request body larger than 16 KB
- `429` — Rate limit or Gemini quota exceeded
- `502` / `504` — Gemini API auth/network error or timeout
- `503` — `GEMINI_API_KEY` is missing or still set to the placeholder value

---

## Testing Checklist

1. Fruit menu questions (*"What is in Mango Magic Chaat?"*)
2. Corn menu questions (*"List all corn varieties with prices."*)
3. Product prices (*"How much is Classic Masala Corn and Fruitoyum Royal Mix?"*)
4. Combo prices (*"Which combo saves the most money?"*)
5. Opening hours (*"When are you open?"*)
6. Business location (*"Where is Fruitoyum located?"*)
7. Unknown questions (*"What is your phone number?"*, *"Do you offer home delivery?"*)
8. Hindi/Hinglish questions (*"हिंदी में अपने कॉम्बो बताएं"*)
9. Empty / whitespace inputs
10. Excessively long inputs (`> 500` characters)
11. Missing/invalid Gemini API key handling
12. Mobile responsiveness & verifying no API key exists in `public/`

---

## Credits

Food photography sourced for academic demonstration from custom AI generation (hero showcase) and Wikimedia Commons open-license photography (menu items).
