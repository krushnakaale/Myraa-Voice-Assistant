<div align="center">

# MYRAA — AI Voice Assistant

**A multilingual AI voice assistant and Windows desktop companion powered by Google Gemini Live.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-43-47848F?logo=electron&logoColor=white)
![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

[Features](#features) · [Screenshots](#application-screenshots) · [Demo](#demo-video) · [Setup](#getting-started) · [Developer](#developer)

</div>

## Features

- Real-time, bidirectional voice conversations with interruption support.
- English, Hindi and Marathi voice interaction.
- Audio-reactive holographic interface and customizable settings.
- Persistent conversation memory and memory dashboard.
- Optional screen sharing for AI-assisted visual understanding.
- Windows application, file and system automation with confirmation gates for high-risk actions.
- Electron desktop shell with system tray and global shortcuts.

## Application Screenshots

| Main interface | First-run setup |
| :---: | :---: |
| ![Main interface](docs/screenshots/home.png) | ![Onboarding](docs/screenshots/onboarding.png) |
| **Settings** | **Memory dashboard** |
| ![Settings](docs/screenshots/settings.png) | ![Memory dashboard](docs/screenshots/memory_core.png) |

[View topics and command suggestions](docs/screenshots/topics.png)

## Demo Video

[**Watch MYRAA UI walkthrough (MP4)**](docs/demo/myraa-ui-demo.mp4)

Screenshots and video are actual Chromium renders of the React application, captured with Playwright. The API-key status is mocked for the main interface; live voice, Gemini responses and native Windows automation are not demonstrated.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express 4, WebSocket |
| AI | Google Gemini Live, Google GenAI SDK |
| Desktop agent | Python, FastAPI, pywin32, psutil |
| Desktop application | Electron, electron-builder, PyInstaller |

## Getting Started

**Requirements:** Windows 10/11, Node.js 20+, Python 3.10–3.12, microphone, speakers and a Gemini API key.

```powershell
git clone https://github.com/krushnakaale/Myraa-Voice-Assistant.git
cd Myraa-Voice-Assistant
npm ci
python -m pip install -r desktop_agent/requirements.txt
npm run dev
```

Open `http://localhost:3000` and configure your own Gemini API key through onboarding. Alternatively, copy `.env.example` to `.env` and set `GEMINI_API_KEY`.

### Windows packaging

```powershell
npm run package:win
```

See [GitHub Releases](https://github.com/krushnakaale/Myraa-Voice-Assistant/releases) for available builds.

## Privacy & Security

Local settings and memory are stored on the device. Voice input and explicitly shared screen content are processed by Google's Gemini service when those features are used. API keys are stored in the local `secrets.json` or supplied through environment variables; never commit either secret file. Review automation requests before approving them.

## Developer

**Krushna Kale — Software Developer**

Developed MYRAA to explore real-time conversational AI, multilingual interfaces and desktop application integration.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/krushnakaale)
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://krushnakaale.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/krushnakaale/)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/krushnakaale/)

## License

[MIT License](LICENSE).
