# JOKER HOME AI

JOKER HOME AI is a long-term project for a home assistant app and, later, a physical mobile robot.

## Version 0.1 — app foundation

This repository currently contains a responsive web-app prototype:
- HOME MODE and PROJECT MODE navigation
- Local demo chat (fixed demonstration replies; **not a connected AI model**)
- Optional browser speech recognition, where supported
- Basic offline app-shell caching when served over HTTPS or localhost
- A clear boundary between prototype features and future hardware capabilities

## Run it

Open `index.html` in a browser for a basic preview. Service-worker/offline features require the app to be served from HTTPS or localhost. GitHub Pages can host this static prototype after Pages is enabled in repository settings.

## Important limitations

This is **not yet a native Android APK**, a live AI assistant, or a robot controller. It does not record camera or room audio, connect remotely, control motors, or access a laptop. Do not add private API keys to browser JavaScript or commit them to this public repository.

## Roadmap

1. Build and test the mobile app foundation.
2. Add a secure backend and connect a real AI service without exposing secrets in the app.
3. Add accounts, settings, reminders, and user-controlled memory.
4. Design a secure robot communication service and a read-only status interface.
5. Prototype a wheeled robot base with camera, microphone, speaker, battery monitoring, emergency stop, and safe charging.
6. Add carefully permissioned remote control and laptop integration.
7. Research manipulation and household tasks only after the mobile base is safe and reliable.

## Safety and privacy principles

- Recording must be visible and consent-based.
- Remote access must use authentication and encrypted connections.
- Motor movement must have a physical emergency stop and safe speed limits.
- Charging and battery systems must be professionally designed and tested.
- Destructive computer actions and external publishing require explicit approval.

## Project identity

Product: **JOKER HOME AI**  
Assistant name: **Joker**
