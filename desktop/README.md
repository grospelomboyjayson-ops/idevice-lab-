# Desktop App — Development Notes

The planned JaysonTech45 iDevice Lab desktop app targets Windows and macOS.

## Initial prototype

Start with a safe, read-only application:
- Show app version and host OS.
- Detect whether an iPhone/iPad is connected.
- Read only non-sensitive device properties needed for identification (product/model identifier and iOS version/build, where available).
- Let the user manually enter missing details.
- Compare the result with the repository's compatibility database.
- Show source links, evidence status, and limitations.

## Proposed stack

Tauri 2 + TypeScript UI + Rust host layer. Device communication should be isolated behind platform adapters so Windows driver/pairing behavior and macOS device services can be tested independently.

## Repository references

- [Desktop application roadmap](../DESKTOP-APP-ROADMAP.md)
- [Device compatibility database](../database/device-compatibility.json)
- [Research method](../documentation/RESEARCH-METHOD.md)
- [Safety and recovery](../docs/guides/safety-recovery.md)

## Not implemented yet

No installer, USB detection, device pairing, jailbreak runner, exploit code, or automatic device modification is included at this stage.
