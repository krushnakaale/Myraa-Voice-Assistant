# MYRAA — Captured UI Screenshots

Screenshots in this directory are captured from the actual MYRAA React application by Chromium / Playwright when the documentation capture workflow runs.

| File | Capture |
| --- | --- |
| `onboarding.png` | First-run API-key onboarding, without entering credentials |
| `home.png` | Holographic home screen in disconnected state |
| `settings.png` | Settings panel |
| `memory_core.png` | Memory dashboard with empty demonstration data |
| `topics.png` | Topics and example command suggestions |

## Reproducibility and limitations

See [`scripts/capture-ui-demo.cjs`](../../scripts/capture-ui-demo.cjs) and [the GitHub Actions workflow](../../.github/workflows/capture-ui-demo.yml). The app is rendered in the browser with its actual source code; the /api/config response is stubbed to reveal the UI **without a real Gemini API key**. No API secrets, microphone input, real memories, or OS actions are recorded. These screenshots do not demonstrate AI voice correctness or Windows agent functionality.

The MP4 UI walkthrough lives in [`docs/demo/`](../demo/). Generate fresh captures after substantial UI changes rather than labeling reconstructed graphics as runtime screenshots.
