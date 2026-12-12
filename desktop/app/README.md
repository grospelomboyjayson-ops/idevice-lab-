# iDevice Lab Desktop App

JaysonTech45's cross-platform desktop application prototype, targeting Windows and macOS with Tauri 2.

## Current prototype scope

- Desktop shell and JaysonTech45-branded interface.
- Bundled compatibility database and model/iOS version range checks.\n- Device details, official method catalog, diagnostics, and safety/recovery panels.
- Clear placeholder for the future USB device-detection module.
- No jailbreak execution, exploit code, or automatic device modification.

## Requirements

Install the prerequisites listed in the official Tauri v2 documentation for your host OS: https://v2.tauri.app/start/prerequisites/

You also need Node.js (LTS) and npm.

## Run on Windows

Open PowerShell in this directory:

```powershell
npm install
npm run tauri dev
```

## Run on macOS

Open Terminal in this directory:

```bash
npm install
npm run tauri dev
```

## Build an installer

```bash
npm run tauri build
```

Tauri produces platform-specific artifacts. Build Windows installers on a Windows build environment and macOS app/DMG artifacts on macOS. A Windows build does not produce a native macOS installer, or vice versa.

## Next milestones

1. Read-only USB device identification.
2. Compatibility database integration.
3. Official jailbreak-method catalog with per-model and per-build evidence.
4. Guided, user-confirmed workflows for specifically verified combinations.

USB communication and jailbreak workflows are not implemented yet.


## USB detection (initial read-only integration)

The desktop app now includes a USB scan command that calls the upstream idevice_id and ideviceinfo utilities from libimobiledevice. Install libimobiledevice using a trusted package source before scanning. The app displays only ProductType, ProductVersion, and BuildVersion; it does not display or persist UDIDs. Unlock the phone and approve the iOS Trust prompt when asked. No trust/pairing bypass is implemented.

Windows USB support remains experimental and must be validated with physical devices and the current Apple device driver stack. If the utilities are missing, the app displays an installation error. This integration has not yet been compiled or hardware-tested.
