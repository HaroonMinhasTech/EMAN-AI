# 🤖 EMAN AI — Your Personal AI Assistant

![EMAN AI Banner](https://via.placeholder.com/1200x400?text=EMAN+AI+Personal+Assistant) <!-- Apni banner image ka link yahan dalein -->

**EMAN AI** ek advanced, emotional, aur female-voiced Android AI Assistant hai jo aapki personal assistant ki tarah kaam karti hai. Yeh app Android (Kotlin/Jetpack Compose) mein bani hai aur **Termux** (Node.js) ke zariye WhatsApp automation aur background commands ko support karti hai.

Aap isse Urdu, Roman Urdu, Hindi, aur English mein baat kar sakte hain. Yeh na sirf aapki baatein sunti hai, balke aapke WhatsApp messages ka khud jawab bhi deti hai aur commands (jaise Torch on, Music play, Call, YouTube) ko execute karti hai.

---

## 📥 Download & Install

Aap EMAN AI ko seedha apne Android phone par download aur install kar sakte hain:

[![Download APK](https://img.shields.io/badge/Download-APK-brightgreen?style=for-the-badge&logo=android)](https://github.com/YOUR-USERNAME/EMAN-AI/releases/latest/download/app-release.apk)

**Note:** Install karne se pehle apne phone ki settings mein **"Install from Unknown Sources"** ko allow karein.

---

## ✨ Features (Kya Kya Kar Sakti Hai?)

- 🎙️ **Voice Commands:** Awaaz se baat karein aur commands dein (Urdu/Roman Urdu/English).
- 💬 **Emotional Chat:** AI ka tone caring, loving aur female companion jaisa hai (e.g., *"Hello janu..."*).
- 📱 **WhatsApp Automation (via Termux):** 
  - AI khud WhatsApp messages ka jawab deti hai.
  - Aap bol kar kisi ko message bhej sakte hain (AI khud message tayyar karti hai).
- 🎵 **Media & Device Control:**
  - YouTube par song/movie search karein.
  - Torch On/Off, Volume Control, Camera (Photo/Video), aur Call lagana.
- 🧠 **Memory Manager:** Aapki pasand, naam, aur ahem baatein yaad rakhti hai.
- 🎨 **Modern UI:** Jetpack Compose par mabni, dark mode aur smooth UI ke sath.
- 🔌 **Multi-AI Providers:** Gemini, Groq, OpenRouter, Mistral, Cerebras ko support karti hai.
- 🗣️ **Multi-Voice Engine:** System TTS, Google TTS, aur ElevenLabs (Online) voice support.

---

## 📸 Screenshots

<!-- Yahan apni app ki screenshots dalein -->
| Home Screen | Chat Screen | Settings |
| :---: | :---: | :---: |
| ![Home](https://via.placeholder.com/250x500) | ![Chat](https://via.placeholder.com/250x500) | ![Settings](https://via.placeholder.com/250x500) |

---

## 🚀 Installation & Setup (Developers Ke Liye)

Agar aap khud is app ko build karna chahte hain ya Termux bot setup karna chahte hain, to yeh steps follow karein:

### 1️⃣ Android App (EMAN AI)
1. Is repository ko clone karein:
   ```bash
   git clone https://github.com/YOUR-USERNAME/EMAN-AI.git
Android Studio mein project open karein.

Project ko build karein aur phone mein install karein.
2️⃣ API Keys (AI ke liye)
App ke andar Settings > API Provider par jayein aur apni API key dalein:

Google Gemini: Google AI Studio se free key lein.

OpenRouter / Groq: OpenRouter ya Groq se key lein.

ElevenLabs (Voice): ElevenLabs se API key aur Voice ID lein.

3️⃣ Termux Setup (WhatsApp Bot ke liye)
Yeh step zaroori hai agar aap WhatsApp automation chahte hain.

Termux aur Termux:API install karein (F-Droid se).

Termux mein yeh commands chalayein:

bash
pkg update && pkg upgrade -y
pkg install nodejs git -y
termux-setup-storage
Is repository ke termux-bot folder ko Termux mein copy karein ya clone karein.

Bot ki libraries install karein:

bash
cd eman-wa-bot
npm install
Bot start karein:

bash
node bot.js
QR code scan karein (WhatsApp > Linked Devices).

Ab App ke Settings > Termux Settings mein IP address (127.0.0.1 ya phone ka IP) dalein.

🛠️ Technology Stack
Frontend: Kotlin, Jetpack Compose

Backend (App): NanoHTTPD (Local Server)

WhatsApp Bot: Node.js, Baileys Library

AI Providers: Google Gemini, Groq, OpenRouter, Mistral, Cerebras

Voice: Android TTS, ElevenLabs

Commands: MediaStore, CameraX, Termux:API

📂 Project Structure
text
com.emanai.assistant/
├── MainActivity.kt          # Entry point
├── model/                   # Data classes
├── data/                    # Managers (AIManager, CommandHub, etc.)
├── handlers/                # Device, Voice, WhatsApp handlers
├── music/                   # Music playback system
├── ui/                      # Screens, Dialogs, Components
└── activities/              # Thin activity wrappers
⚠️ Important Notes (Zaroori Baatein)
Foreground Service: App ke background mein chalne ke liye notification zaroori hai. Ise band na karein warna WhatsApp bot connect nahi hoga.

WhatsApp Ban Risk: Baileys ek unofficial library hai. Spam na karein warna WhatsApp number ban ho sakta hai.

API Costs: ElevenLabs free plan par limit hai. Apni zaroorat ke mutabiq plan upgrade karein.

Cleartext Traffic: App local server se connect hone ke liye http:// use karti hai, is liye Manifest mein android:usesCleartextTraffic="true" add karna zaroori hai.

🤝 Contributing
Agar aap is project mein kuch add karna chahte hain ya bugs fix karne hain, to pull requests welcome hain!

Fork karein.

Branch banayein (git checkout -b feature/AmazingFeature).

Commit karein (git commit -m 'Add some AmazingFeature').

Push karein (git push origin feature/AmazingFeature).

Pull Request kholein.

📝 License
This project is licensed under the MIT License. Details ke liye LICENSE file dekhein.

👨‍💻 Developer
Haroon

GitHub: @YOUR-USERNAME

LinkedIn: Haroon

⭐ Agar aap ko yeh project pasand aaya, to is repository ko Star zaroor karein! Aap ke support se hum isay aur behtar bana sakte hain.

Made with ❤️ by Haroon

text

---

### 🎯 Is README Mein Kya Kya Hai?

1. **Banner aur Title:** Project ki pehchan.
2. **Download Link:** APK download karne ka button (jo aap ne GitHub Release se banaya hoga).
3. **Features:** Har feature ka detail.
4. **Screenshots:** Placeholder (aap apni images ka link dalein).
5. **Setup Guide:** App, API keys, aur Termux bot ka poora tareeqa.
6. **Tech Stack:** Kaunsi libraries use hui.
7. **Project Structure:** Files ka layout.
8. **Important Notes:** Ban risk, battery optimization, etc.
9. **Contributing:** Dusre developers ke liye guide.
10. **License aur Developer Info:** Aapka naam aur links.

Aap isay copy karein, apne GitHub repository mein `README.md` ke naam se save karein, aur apni details (username, screenshots) update kar dein! 🚀
