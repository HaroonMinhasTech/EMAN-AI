&#x20;\<p align="center">
&#x20; \<img src="assets/icon.png" width="120" alt="EMAN AI Icon">
\</p>

\<p align="center">   \<img src="assets/banner-main.png" width="100%" alt="EMAN AI Main Banner"> \</p>

# 🤖 EMAN AI

\<p align="center">   \*\*Your Smart AI Assistant & Companion\*\*

Chat • Voice • Control • Automate • Explore

\</p>

\<p align="center">   ![Platform]\([https://img.shields.io/badge/Platform-Android-green](https://img.shields.io/badge/Platform-Android-green))   ![Language]\([https://img.shields.io/badge/Language-Kotlin-purple](https://img.shields.io/badge/Language-Kotlin-purple))   ![UI]\([https://img.shields.io/badge/UI-Jetpack%20Compose-blue](https://img.shields.io/badge/UI-Jetpack%20Compose-blue))   ![AI]\([https://img.shields.io/badge/AI-Multi%20Provider-orange](https://img.shields.io/badge/AI-Multi%20Provider-orange)) \</p>

**EMAN AI** is a personal Android AI assistant designed to provide intelligent conversations, voice commands, device control, AI memory, WhatsApp automation and a modern AI workspace.

---

\<p align="center">   \<img src="assets/banner-features.png" width="100%" alt="EMAN AI Features"> \</p>

## ✨ Features

- 🎙️ **Voice Commands:** Interact through voice in Urdu, Roman Urdu and English.
- 💬 **Emotional AI Chat:** Friendly, caring and expressive AI companion personality.
- 📱 **WhatsApp Automation:** Optional Termux-based WhatsApp integration.
- 🎵 **Media Control:** Search YouTube songs and videos.
- 📷 **Camera Control:** Supported camera and photo/video actions.
- 🔦 **Device Control:** Torch, volume and other supported device commands.
- 🧠 **Memory Manager:** Store and use important preferences and information.
- 🌐 **AI Website Workspace:** Generate website files including HTML, CSS and JavaScript inside a selected workspace, with preview functionality.
- 🔌 **Multi-AI Providers:** Gemini, Groq, OpenRouter, Mistral and Cerebras.
- 🗣️ **Multi-Voice Engine:** Android TTS, Google TTS and ElevenLabs.
- 🎨 **Modern UI:** Jetpack Compose interface with dark theme.

*Feature availability depends on app version, permissions, API configuration and device support.*

---

\<p align="center">   \<img src="assets/banner-download.png" width="100%" alt="Download EMAN AI"> \</p>

## 📥 Download & Install

\<p align="center">   \<a href="[https://github.com/HaroonMinhasTech/EMAN-AI/releases/download/EmanAI/app-release.apk](https://github.com/HaroonMinhasTech/EMAN-AI/releases/download/EmanAI/app-release.apk)">     \<img src="[https://img.shields.io/badge/Download-EMAN%20AI%20APK-brightgreen?style=for-the-badge&logo=android](https://img.shields.io/badge/Download-EMAN%20AI%20APK-brightgreen?style=for-the-badge\&logo=android)" alt="Download APK">   \</a> \</p>

**Direct APK Download:**

[Download EMAN AI](https://github.com/HaroonMinhasTech/EMAN-AI/releases/download/EmanAI/app-release.apk)

### Installation Steps

1. Download the APK.
2. Open the downloaded file.
3. Allow installation from unknown sources if Android requests it.
4. Install EMAN AI.
5. Open the application.
6. Configure your AI provider and voice settings.

---

\<p align="center">   \<img src="assets/banner-screenshots.png" width="100%" alt="EMAN AI Screenshots"> \</p>

## 📸 Screenshots

|                     Home Screen                     |                     Chat Screen                     |                           Settings                          |
| :-------------------------------------------------: | :-------------------------------------------------: | :---------------------------------------------------------: |
| \<img src="assets/home.png" width="220" alt="Home"> | \<img src="assets/chat.png" width="220" alt="Chat"> | \<img src="assets/settings.png" width="220" alt="Settings"> |

---

\<p align="center">   \<img src="assets/banner-setup.png" width="100%" alt="Installation and Setup"> \</p>

## 🚀 Developer Installation

### 1. Clone Repository

```bash
git clone https://github.com/HaroonMinhasTech/EMAN-AI.git

cd EMAN-AI
```

### 2. Open Android Studio

1. Open Android Studio.
2. Select Open Project.
3. Select the EMAN-AI folder.
4. Wait for Gradle Sync.
5. Connect your Android device.
6. Build and run the project.

### 3. Build APK

Windows:

```bash
gradlew.bat assembleDebug
```

Linux / macOS:

```bash
./gradlew assembleDebug
```

---

## 🔑 AI API Configuration

Open:

**EMAN AI → Settings → API Provider**

Supported providers:

| Provider      | Configuration   |
| ------------- | --------------- |
| Google Gemini | API Key + Model |
| OpenRouter    | API Key + Model |
| Groq          | API Key + Model |
| Mistral       | API Key + Model |
| Cerebras      | API Key + Model |

Keep your API keys private. Never upload them to GitHub.

## 🗣️ Voice Configuration

Supported voice engines:

- Android System TTS
- Google TTS
- ElevenLabs

For ElevenLabs, configure your API Key and Voice ID in the voice settings.

---

## 📱 Termux WhatsApp Setup

WhatsApp integration requires the separate Termux bot implementation.

Install Termux and Termux\:API, then run:

```bash
pkg update && pkg upgrade -y

pkg install nodejs git -y

termux-setup-storage
```

Navigate to the actual bot directory:

```bash
cd Eman-Ai

npm install

node bot.js
```

Follow the bot's instructions to link WhatsApp.

**Note:** The exact directory and commands must match the bot source code included in your project version.

---

\<p align="center">
&#x20; \<img src="assets/banner-technology.png" width="100%" alt="Technology Stack">
\</p>

## 🛠️ Technology Stack

| Technology      | Purpose              |
| --------------- | -------------------- |
| Kotlin          | Android development  |
| Jetpack Compose | User interface       |
| NanoHTTPD       | Local server         |
| Node.js         | WhatsApp bot         |
| Baileys         | WhatsApp integration |
| Gemini          | AI provider          |
| OpenRouter      | AI provider          |
| Groq            | AI provider          |
| Mistral         | AI provider          |
| Cerebras        | AI provider          |
| ElevenLabs      | AI voice             |
| CameraX         | Camera integration   |
| MediaStore      | Media access         |
| Termux\:API     | Device integration   |

---

\<p align="center">
&#x20; \<img src="assets/banner-structure.png" width="100%" alt="Project Structure">
\</p>

## 📂 Project Structure

```text
EMAN-AI/
│
├── app/
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/
│           │       └── emanai/
│           │           └── assistant/
│           │               ├── MainActivity.kt
│           │               ├── model/
│           │               ├── data/
│           │               ├── handlers/
│           │               ├── music/
│           │               ├── ui/
│           │               └── activities/
│           │
│           └── AndroidManifest.xml
│
├── assets/
│   ├── icon.png
│   ├── banner-main.png
│   ├── banner-features.png
│   ├── banner-download.png
│   ├── banner-screenshots.png
│   ├── banner-setup.png
│   ├── banner-technology.png
│   ├── banner-structure.png
│   ├── banner-contributing.png
│   ├── banner-developer.png
│   ├── banner-license.png
│   ├── home.png
│   ├── chat.png
│   └── settings.png
│
├── termux-bot/
│
└── README.md
```

*This is an illustrative structure; actual project files may differ.*

---

## ⚠️ Important Notes

1. Android permissions are required for camera, microphone, calls and other device actions.
2. Some background functions require a foreground service.
3. Baileys is an unofficial WhatsApp integration. Use responsibly and avoid spam.
4. AI and voice API providers may have usage limits and charges.
5. Keep API keys and private credentials out of the repository.
6. Use local network services securely.

---

\<p align="center">
&#x20; \<img src="assets/banner-contributing.png" width="100%" alt="Contributing">
\</p>

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/AmazingFeature
```

3. Commit changes.

```bash
git commit -m "Add AmazingFeature"
```

4. Push changes.

```bash
git push origin feature/AmazingFeature
```

5. Create a Pull Request.

---

\<p align="center">
&#x20; \<img src="assets/banner-developer.png" width="100%" alt="Developer">
\</p>

## 👨‍💻 Developer

**Haroon – HaroonMinhasTech**

- GitHub: [HaroonMinhasTech](https://github.com/HaroonMinhasTech)
- Repository: [EMAN-AI](https://github.com/HaroonMinhasTech/EMAN-AI)
- Releases: [Download Releases](https://github.com/HaroonMinhasTech/EMAN-AI/releases)

---

\<p align="center">
&#x20; \<img src="assets/banner-license.png" width="100%" alt="License">
\</p>

## 📝 License

Add the MIT License text in a `LICENSE` file if you intend to distribute this project under the MIT License.

---

\<p align="center">   ⭐ \*\*If you like EMAN AI, give this repository a Star!\*\*

Made with ❤️ by **Haroon**

\</p>
