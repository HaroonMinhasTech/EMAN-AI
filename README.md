# EMAN AI 🤖

**EMAN AI** is an Android AI assistant designed to bring voice
interaction, conversational AI, device actions, memory, and optional
WhatsApp automation together in one app.

> **Project status:** Features and setup instructions may vary by build.
> Check the current source code and release notes before relying on any
> feature.

------------------------------------------------------------------------

## 📥 Download & Install

Download the latest APK from the project's GitHub Releases page:

[![Download
APK](https://img.shields.io/badge/Download-APK-brightgreen?style=for-the-badge&logo=android)](https://github.com/YOUR-USERNAME/EMAN-AI/releases/latest)

1.  Open the latest release.
2.  Download the APK asset.
3.  Open the downloaded APK on your Android phone.
4.  If Android asks, allow installation from that source, then complete
    installation.

**Note:** Only install APK files from a source you trust.

------------------------------------------------------------------------

## ✨ Features

-   🎙️ **Voice Commands:** Talk to EMAN AI and give voice commands in
    Urdu, Roman Urdu, or English, depending on the configured speech
    services.
-   💬 **Conversational AI:** A caring, friendly assistant personality
    with configurable AI providers.
-   📱 **WhatsApp Automation (optional):** Integration with a separate
    Termux-based bot for supported messaging workflows.
-   🎵 **Media & Device Actions:** Search for music or videos on YouTube
    and use supported device actions such as torch, volume, camera, and
    calling, subject to Android permissions and device support.
-   🧠 **Memory Manager:** Save and use relevant preferences and details
    within the app.
-   🎨 **Modern Interface:** Built with Kotlin and Jetpack Compose, with
    a modern interface and dark-mode support.
-   🔌 **Multiple AI Providers:** Gemini, Groq, OpenRouter, Mistral, and
    Cerebras.
-   🗣️ **Multiple Voice Engines:** Android/system TTS, Google TTS where
    available, and ElevenLabs online voice support.

*Some features require API keys, internet access, additional setup, or
runtime permissions.*

------------------------------------------------------------------------

## 📸 Screenshots

Add your screenshots to an `assets/` folder in the repository and update
the image paths below.

  ----------------------------------------------------------------------------------------
         Home Screen                Chat Screen                      Settings
  -------------------------- -------------------------- ----------------------------------
            ![Home                     ![Chat            ![Settings](assets/settings.png)
   Screen](assets/home.png)   Screen](assets/chat.png)  

  ----------------------------------------------------------------------------------------

------------------------------------------------------------------------

## 🚀 Build & Setup (Developers)

### 1. Clone the repository

Replace `YOUR-USERNAME` with your GitHub username:

``` bash
git clone https://github.com/YOUR-USERNAME/EMAN-AI.git
cd EMAN-AI
```

### 2. Open in Android Studio

1.  Open Android Studio.
2.  Select **Open** and choose the cloned project folder.
3.  Allow Gradle sync to finish.
4.  Connect an Android device or start an emulator.
5.  Build and run the app.

You can also build a debug APK from the project root:

``` bash
./gradlew assembleDebug
```

On Windows:

``` bat
gradlew.bat assembleDebug
```

### 3. Configure AI API keys

Open **Settings → API Provider** in the app and enter the provider,
model ID, and API key you want to use.

-   **Google Gemini:** Get an API key from [Google AI
    Studio](https://aistudio.google.com/).
-   **OpenRouter:** Get an API key from
    [OpenRouter](https://openrouter.ai/).
-   **Groq:** Get an API key from [Groq
    Console](https://console.groq.com/).
-   **Mistral:** Get an API key from [Mistral
    AI](https://console.mistral.ai/).
-   **Cerebras:** Get an API key from
    [Cerebras](https://cloud.cerebras.ai/).

Use the exact model ID supported by your selected provider. Keep API
keys private; do not commit them to Git or publish them in screenshots.

### 4. Configure ElevenLabs voice (optional)

1.  Create an account at [ElevenLabs](https://elevenlabs.io/).
2.  Create or copy an API key and select a voice.
3.  In EMAN AI voice settings, choose the ElevenLabs option.
4.  Enter the required API key and Voice ID, then save the settings.

ElevenLabs usage may be subject to account limits and pricing.

### 5. Termux setup (optional WhatsApp bot)

The WhatsApp integration uses a separate Termux-based bot. This setup is
optional and should only be used if the corresponding `termux-bot`
project files are present in this repository.

1.  Install Termux and Termux:API from a trusted source. The [Termux
    project](https://termux.dev/) provides installation information.

2.  Open Termux and update packages:

    ``` bash
    pkg update && pkg upgrade -y
    ```

3.  Install the required packages:

    ``` bash
    pkg install nodejs git -y
    termux-setup-storage
    ```

4.  Enter the bot directory. If you cloned the repository inside Termux:

    ``` bash
    cd EMAN-AI/termux-bot
    ```

    If you copied the bot folder separately, change to that folder
    instead.

5.  Install dependencies and start the bot:

    ``` bash
    npm install
    node bot.js
    ```

6.  Follow the bot's on-screen instructions to link WhatsApp, if
    required.

7.  In EMAN AI, open **Settings → Termux Settings** and configure the
    connection address and port required by your bot setup.

**Important:** The exact folder name, connection port, and configuration
keys must match the bot source code in your checked-out version. Do not
assume `127.0.0.1` or a particular port unless the app and bot are
configured to use it.

------------------------------------------------------------------------

## 🛠️ Technology Stack

  Area                   Technology
  ---------------------- -----------------------------------------------
  Android app            Kotlin, Jetpack Compose
  Local app server       NanoHTTPD
  WhatsApp integration   Node.js, Baileys
  AI providers           Gemini, Groq, OpenRouter, Mistral, Cerebras
  Voice                  Android TTS, Google TTS, ElevenLabs
  Device integration     Android APIs, MediaStore, CameraX, Termux:API

------------------------------------------------------------------------

## 📂 Project Structure

The structure below is an illustrative overview. Actual package and file
names may differ between versions.

``` text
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

------------------------------------------------------------------------

## ⚠️ Important Notes

1.  **Permissions:** Camera, microphone, calling, storage,
    notifications, and other device features may require Android runtime
    permissions.
2.  **Background operation:** Android may restrict background activity.
    Keep any required foreground-service notification enabled while a
    feature depends on that service.
3.  **WhatsApp integration:** Baileys is an unofficial WhatsApp Web
    integration. Use it responsibly, follow WhatsApp's terms, and avoid
    spam or bulk unsolicited messages. Unofficial integrations may stop
    working or result in account restrictions.
4.  **API usage and costs:** Third-party AI and voice providers may
    impose rate limits, usage quotas, or charges. Review each provider's
    current pricing.
5.  **Local network traffic:** If the app communicates with a local HTTP
    server, restrict access to trusted local connections. Avoid exposing
    an unauthenticated server to public networks. Configure Android
    cleartext-traffic settings only if the implementation requires them.
6.  **Secrets:** Never publish API keys, session credentials, QR login
    data, or personal information in the repository.

------------------------------------------------------------------------

## 🤝 Contributing

Contributions, bug reports, and suggestions are welcome.

1.  Fork this repository.

2.  Create a feature branch:

    ``` bash
    git checkout -b feature/AmazingFeature
    ```

3.  Commit your changes:

    ``` bash
    git commit -m "Add AmazingFeature"
    ```

4.  Push your branch:

    ``` bash
    git push origin feature/AmazingFeature
    ```

5.  Open a Pull Request and describe your changes.

------------------------------------------------------------------------

## 📝 License

This project is intended to be licensed under the MIT License. Add a
`LICENSE` file containing the MIT License text before distributing the
project under that license.

------------------------------------------------------------------------

## 👨‍💻 Developer

**Haroon**

-   GitHub: [@EMAN-AI](https://github.com/HaroonMinhasTech/EMAN-AI)
-   LinkedIn: [Haroon](https://www.linkedin.com/)

------------------------------------------------------------------------

If you like this project, consider giving the repository a ⭐ on GitHub.

**Made with ❤️ by Haroon**
