# MYRAA — UI Walkthrough

The automated capture script records the running React application's home screen, Settings, empty Memory dashboard, and Topics panel in Chromium.

**Important:** It bypasses API-key onboarding in the test browser by mocking only the local `/api/config` status response. The resulting `myraa-ui-demo.mp4` is an **authentic UI walkthrough**, not proof of Gemini voice replies, live microphone capture, or native Windows OS automation. No secrets or personal information are included.

To generate the MP4 and screenshots in GitHub, use [the capture workflow](../../.github/workflows/capture-ui-demo.yml). The workflow commits the assets to the PR branch.
