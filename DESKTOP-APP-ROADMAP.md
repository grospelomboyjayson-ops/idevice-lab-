# Desktop Application Roadmap — JaysonTech45 iDevice Lab

**Project owner and maintainer:** JaysonTech45  
**Targets:** Windows 10/11 and macOS (Intel and Apple silicon, subject to build and hardware testing)  
**Status:** Planning and architecture

## Product goal

Build a cross-platform desktop companion for lawful iPhone identification, diagnostics, jailbreak compatibility research, and guided use of publicly documented jailbreak methods on devices the operator owns or is authorized to service.

The app will not promise that every device can be jailbroken. Support is determined by exact hardware identifier, iOS version, build, tool release, host operating system, and documented prerequisites.

## Proposed technology

- **Desktop shell:** Tauri 2, with a web-based interface and Rust host layer.
- **UI:** HTML, CSS, and TypeScript.
- **Device adapter:** a separately tested adapter layer. Investigate libimobiledevice and platform-native device services for device identification and pairing; do not assume identical driver behavior on Windows and macOS.
- **Compatibility data:** the existing source-backed JSON database, extended with host OS, exact device identifier, iOS build, tool version, prerequisites, and verification date.
- **Packaging:** signed/notarized macOS builds where practical; Windows installer/package. Signing and notarization requirements will be documented before distribution.

The technology choice is provisional until a small USB device-detection prototype is tested on both host platforms.

## Planned modules

1. **Device Overview** — display model identifier, product type, iOS version/build, and connection/pairing state. Do not collect or transmit serial numbers, IMEI, Apple ID, passcodes, or recovery credentials.
2. **Compatibility Engine** — explain SUPPORTED, PARTIAL, UNSUPPORTED, or UNKNOWN using exact source-backed records. Never turn missing evidence into a compatibility claim.
3. **Official Method Catalog** — link to official project releases and documentation; record supported host OS, device family, iOS/build range, prerequisites, and known limitations.
4. **Guided Workflow** — user-confirmed steps, backups, warnings, and recovery guidance. Do not silently run destructive operations.
5. **Diagnostics** — read-only connection checks, logs with sensitive identifiers redacted, and troubleshooting.
6. **Research Updates** — show source links and last-checked dates for compatibility records.

## Development phases

- [ ] Phase 0 — Define support matrix and threat/safety model.
- [ ] Phase 1 — Create cross-platform Tauri shell and JaysonTech45 branding.
- [ ] Phase 2 — Build read-only USB device identification prototype.
- [ ] Phase 3 — Connect the existing compatibility database and add automated tests.
- [ ] Phase 4 — Add official method catalog and host-OS prerequisites.
- [ ] Phase 5 — Add guided workflows for specifically verified combinations only.
- [ ] Phase 6 — Test Windows and macOS packaging, signing, updates, and recovery.

## Safety and scope

- Only support devices the operator owns or is authorized to examine.
- No iCloud Activation Lock, passcode, MDM, or other access-control bypass features.
- No credential harvesting, remote exploitation, stealth, or unauthorized device access.
- Do not bundle third-party jailbreak binaries or modify their provenance. Prefer official downloads and instructions, verify release signatures/checksums when published, and clearly attribute each project.
- Never claim an exploit or jailbreak is safe, permanent, or universally compatible.
- Keep backups and recovery warnings visible before any operation that can modify device state.
- Any future jailbreak execution module must be limited to documented, legitimate methods and require explicit user confirmation.

## Current limitations

The current web checker is informational only. The desktop app does not yet exist, no USB device detection has been implemented, and no jailbreak execution capability is claimed. A Windows/macOS build is a target, not a released product.
