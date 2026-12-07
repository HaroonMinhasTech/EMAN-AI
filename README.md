<p align="center">
  <img src="assets/banner-main.png" alt="EMAN AI — Your Smart AI Assistant and Companion" width="100%">
</p>

# EMAN AI 🤖

**EMAN AI** is an Android AI assistant designed to bring voice interaction, conversational AI, device actions, memory, and optional WhatsApp automation together in one app.

---

<p align="center">
  <img src="assets/banner-features.png" alt="EMAN AI Features" width="100%">
</p>

## ✨ Features

- 🎙️ **Voice Commands:** Voice interaction in Urdu, Roman Urdu, and English (depending on configured speech services).
- 💬 **Conversational AI:** A caring, friendly assistant personality with configurable AI providers.
- 📱 **WhatsApp Automation (via Termux):** Optional integration with a separate bot for supported messaging workflows.
- 🎵 **Media & Device Actions:** YouTube search and supported device actions such as torch, volume, camera, and calling, subject to Android permissions and device support.
- 🧠 **Memory Manager:** Save and use relevant preferences and details within the app.
- 🎨 **Modern UI:** Kotlin and Jetpack Compose interface with dark-mode support.
- 🔌 **Multi-AI Providers:** Gemini, Groq, OpenRouter, Mistral, and Cerebras.
- 🗣️ **Multi-Voice Engine:** Android/system TTS, Google TTS where available, and ElevenLabs online voice support.

*Some features require API keys, internet access, additional setup, or runtime permissions.*

---

<p align="center">
  <img src="assets/banner-download.png" alt="Download and Install EMAN AI" width="100%">
</p>

## 📥 Download & Install

Download the latest APK from the GitHub Releases page:

[![Download APK](https://img.shields.io/badge/Download-APK-brightgreen?style=for-the-badge&logo=android)](https://github.com/YOUR-USERNAME/EMAN-AI/releases/latest)

1. Open the latest release.
2. Download the APK asset.
3. Open the downloaded APK on your Android phone.
4. If Android asks, allow installation from that source, then complete installation.

**Note:** Only install APK files from a source you trust.

---

<p align="center">
  <img src="assets/banner-screenshots.png" alt="EMAN AI Screenshots" width="100%">
</p>

## 📸 Screenshots

Add actual app screenshots to the `assets/` folder and update these paths:

| Home Screen | Chat Screen | Settings |
|:---:|:---:|:---:|
| ![Home Screen](assets/home.png) | ![Chat Screen](assets/chat.png) | ![Settings](assets/settings.png) |

---

<p align="center">
  <img src="assets/banner-setup.png" alt="EMAN AI Installation and Setup" width="100%">
</p>

## 🚀 Installation & Setup (Developers)

### 1. Clone the repository

Replace `YOUR-USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR-USERNAME/EMAN-AI.git
cd EMAN-AI
```

### 2. Open in Android Studio

1. Open Android Studio.
2. Select **Open** and choose the cloned project folder.
3. Allow Gradle sync to finish.
4. Connect an Android device or start an emulator.
5. Build and run the app.

Build a debug APK from the project root:

```bash
./gradlew assembleDebug
```

On Windows:

```bat
gradlew.bat assembleDebug
```

### 3. Configure AI API keys

Open **Settings → API Provider** and enter the provider, model ID, and API key.

- **Google Gemini:** [Google AI Studio](https://aistudio.google.com/)
- **OpenRouter:** [OpenRouter](https://openrouter.ai/)
- **Groq:** [Groq Console](https://console.groq.com/)
- **Mistral:** [Mistral AI Console](https://console.mistral.ai/)
- **Cerebras:** [Cerebras Cloud](https://cloud.cerebras.ai/)

Use the exact model ID supported by your selected provider. Keep API keys private; never commit them to Git.

### 4. Configure ElevenLabs voice (optional)

1. Create an account at [ElevenLabs](https://elevenlabs.io/).
2. Create or copy an API key and select a voice.
3. In EMAN AI voice settings, choose ElevenLabs.
4. Enter the required API key and Voice ID, then save.

Usage may be subject to account limits and pricing.

### 5. Termux setup (optional WhatsApp bot)

This setup is optional and applies only if the `termux-bot` folder exists in this repository.

1. Install Termux and Termux:API from a trusted source. See the [Termux website](https://termux.dev/).
2. Update packages:

   ```bash
   pkg update && pkg upgrade -y
   ```

3. Install dependencies:

   ```bash
   pkg install nodejs git -y
   termux-setup-storage
   ```

4. Change to the bot folder:

   ```bash
   cd EMAN-AI/termux-bot
   ```

5. Install dependencies and start the bot:

   ```bash
   npm install
   node bot.js
   ```

6. Follow the bot's instructions to link WhatsApp, if required.
7. In EMAN AI, open **Settings → Termux Settings** and configure the connection address and port required by your bot.

**Important:** The exact folder name, port, and configuration must match the checked-out bot source code. Do not assume a particular IP address or port.

---

<p align="center">
  <img src="assets/banner-technology.png" alt="EMAN AI Technology Stack" width="100%">
</p>

## 🛠️ Technology Stack

| Area | Technology |
|---|---|
| Android app | Kotlin, Jetpack Compose |
| Local app server | NanoHTTPD |
| WhatsApp integration | Node.js, Baileys |
| AI providers | Gemini, Groq, OpenRouter, Mistral, Cerebras |
| Voice | Android TTS, Google TTS, ElevenLabs |
| Device integration | Android APIs, MediaStore, CameraX, Termux:API |

---

<p align="center">
  <img src="assets/banner-structure.png" alt="EMAN AI Project Structure" width="100%">
</p>

## 📂 Project Structure

The following is an illustrative overview. Actual package and file names may differ between versions.

```text
EMAN-AI/
├── app/
│   └── src/main/
│       ├── java/com/emanai/assistant/
│       │   ├── MainActivity.kt
│       │   ├── model/
│       │   ├── data/
│       │   ├── handlers/
│       │   ├── music/
│       │   ├── ui/
│       │   └── activities/
│       └── AndroidManifest.xml
├── termux-bot/
├── assets/
└── README.md
```

---

## ⚠️ Important Notes

1. **Permissions:** Camera, microphone, calling, storage, notifications, and other device features may require Android runtime permissions.
2. **Background operation:** Android may restrict background activity. Keep any required foreground-service notification enabled while a feature depends on that service.
3. **WhatsApp integration:** Baileys is an unofficial WhatsApp Web integration. Use it responsibly, follow WhatsApp's terms, and avoid spam or bulk unsolicited messages. Unofficial integrations may stop working or result in account restrictions.
4. **API usage and costs:** Third-party AI and voice providers may impose rate limits, quotas, or charges. Review each provider's current pricing.
5. **Local network traffic:** If the app communicates with a local HTTP server, restrict access to trusted local connections. Avoid exposing an unauthenticated server to public networks. Configure Android cleartext-traffic settings only if the implementation requires them.
6. **Secrets:** Never publish API keys, session credentials, QR login data, or personal information in the repository.

---

<p align="center">
  <img src="assets/banner-contributing.png" alt="Contributing to EMAN AI" width="100%">
</p>

## 🤝 Contributing

Contributions, bug reports, and suggestions are welcome.

1. Fork this repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/AmazingFeature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add AmazingFeature"
   ```

4. Push your branch:

   ```bash
   git push origin feature/AmazingFeature
   ```

5. Open a Pull Request and describe your changes.

---

<p align="center">
  <img src="assets/banner-developer.png" alt="EMAN AI Developer" width="100%">
</p>

## 👨‍💻 Developer

**Haroon**

- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- LinkedIn: [Haroon](https://www.linkedin.com/)

---

<p align="center">
  <img src="assets/banner-license.png" alt="EMAN AI License" width="100%">
</p>

## 📝 License

This project is intended to be licensed under the MIT License. Add a `LICENSE` file containing the MIT License text before distributing the project under that license.

---

⭐ If you like EMAN AI, consider giving the repository a star!

**Made with ❤️ by Haroon**
