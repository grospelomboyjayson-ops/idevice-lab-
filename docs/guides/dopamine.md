# Dopamine — Guided Installation

**Created by JaysonTech45 · iDevice Lab**  
Project owner and maintainer: **JaysonTech45**.


**Official project:** https://github.com/opa334/Dopamine  
**Official download page:** https://ellekit.space/dopamine/  
**Maintainer-aligned installation guide:** https://ios.cfw.guide/installing-dopamine/

> Read the current linked guide before doing anything. Tool releases, signing status, installer availability, and supported builds can change. This document is a safety-oriented walkthrough, not a substitute for the live guide.

## 1. Confirm eligibility

The official Dopamine README describes these broad ranges:

- iOS/iPadOS **15.0–17.3.1** on supported devices in the arm64e family.
- iOS/iPadOS **15.0–18.7.1** and **26.0–26.0.1** for **A12/A13** devices.
- iOS/iPadOS **15.0–18.7.1** for arm64 devices.

Use the iDevice Lab compatibility database for model-specific records. Confirm the exact model, chip, iOS version and build against the current official guide. A broad version match is not a guarantee for every device/build.

**Do not downgrade or restore based on this guide.** Apple signing and downgrade feasibility are separate checks.

## 2. Prepare safely

- Make a current backup and confirm it completed.
- Keep the device charged and use a reliable cable if a computer is required.
- Read the current guide's device-specific warnings.
- Check whether you previously used another jailbreak/bootstrap. The current guide may require removing those components first.
- Do not proceed if the device is managed by an organization or you lack authorization.
- Never share your Apple Account password, passcode, recovery key, IMEI or serial number with this project.

## 3. Install the Dopamine app

Choose only an installation method currently documented by the official iOS Guide:
- TrollStore route, only for the exact versions listed by its dedicated guide; or
- a computer-based sideloading route, using the currently documented installer and official Dopamine IPA.

The correct route depends on the exact iOS version. Do not follow a TrollStore tutorial for a version outside its stated range. The current guide may require a computer; any no-computer signing option can disappear or expire.

Follow the current guide's installation, trust and Developer Mode instructions. Never download an IPA from an unofficial mirror.

## 4. Run the jailbreak

Once the Dopamine app is installed and trusted:
1. Read the current guide's “Running Dopamine” section.
2. Follow its reboot recommendation, if applicable.
3. Open Dopamine and use its **Jailbreak** action.
4. Allow the device to complete any respring or userspace reboot.
5. Confirm that the package manager specified by the current guide appears.

If the exploit fails or the device reboots, do not repeatedly change settings or install random “fix” profiles. Follow the official troubleshooting notes and community support links from the guide.

## 5. Post-jailbreak checks

- Confirm the package manager opens.
- Install only packages from repositories you intentionally trust.
- Avoid unknown profiles, certificates, configuration files and “one-click” web installers.
- Keep a record of the tool version, device model and iOS build locally; do not publish identifiers.
- Understand that a full reboot removes the active jailbroken state until Dopamine is run again.
- The iOS Guide notes a 7-day re-sign requirement for standard sideloaded installs on iOS/iPadOS 16.7 or later, except 17.0.

## 6. Recovery and removal

Do not erase, restore, update or run a “jailbreak remover” from an unknown source. First consult the current Dopamine/iOS Guide removal and recovery instructions for your exact setup. Ensure a verified backup exists before any destructive recovery step.

## Official references
- Dopamine source and compatibility: https://github.com/opa334/Dopamine
- Dopamine installation: https://ios.cfw.guide/installing-dopamine/
- Dopamine TrollStore installation: https://ios.cfw.guide/installing-dopamine-trollstore/
- Official project download: https://ellekit.space/dopamine/

---

**iDevice Lab · JaysonTech45** — Project creator, owner, and maintainer: **JaysonTech45**.
