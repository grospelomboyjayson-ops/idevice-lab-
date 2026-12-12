# Release and Installer Plan

## Targets
- Windows x64: NSIS setup executable and/or MSI.
- macOS Apple Silicon: .app and DMG.
- macOS Intel: separate x86_64 build if supported by the selected dependency set.

## Build process
Use native GitHub Actions runners for each target OS. Tauri documents host-platform requirements for Windows MSI and macOS DMG packaging. Do not promise that one Windows machine can produce a signed macOS release.

## Signing and trust
- Windows: configure code signing before public distribution.
- macOS: configure Developer ID signing and notarization for distribution outside the App Store.
- Never commit signing certificates, private keys, Apple credentials, or updater private keys to the repository.
- Publish checksums and release notes for each artifact.

## Release gate
A build artifact is not a release until it has been installed and smoke-tested on a clean supported host OS. USB features must be tested with physical devices. macOS and Windows builds must be produced on their respective native runners.

## References
- https://v2.tauri.app/distribute/
- https://tauri.app/distribute/windows-installer/
