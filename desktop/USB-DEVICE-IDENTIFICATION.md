# USB Device Identification — Implementation Plan

## Goal
Provide read-only identification of an iPhone connected by USB, with explicit user trust/pairing consent and privacy-safe output.

## Candidate backend
Investigate the upstream libimobiledevice project and its idevice_id / ideviceinfo utilities. These can enumerate connected devices and retrieve device information. The project documentation notes that Windows usbmuxd support is not fully supported, so Windows support must be treated as experimental until tested on actual Windows hosts and current Apple device drivers.

References:
- https://libimobiledevice.org/
- https://docs.libimobiledevice.org/libimobiledevice/latest/index.html
- https://github.com/libimobiledevice/libimobiledevice/blob/master/docs/ideviceinfo.1

## Safe fields
Allowlist only model/product identifier, product type, iOS version/build, and connection/pairing state.

Never persist or upload UDID, ECID, serial number, IMEI, Apple Account details, passcodes, recovery keys, or device name unless the user explicitly chooses to keep it.

## Platform strategy
- macOS: test upstream Homebrew/MacPorts installation and USB pairing with current macOS.
- Windows: evaluate MSYS2 build and current Apple device driver stack; usbmuxd limitation means no Windows support claim until hardware tests pass.
- Keep transport behind a Rust interface so platform-specific implementations can be replaced without changing the UI.
- Do not silently pair a device. Ask the user to unlock and approve the Trust prompt on the iPhone.

## Acceptance tests
1. No device connected: app shows a clear disconnected state.
2. One authorized device connected: show only allowlisted model/version/build fields.
3. Multiple devices: let user choose without exposing UDIDs in the UI.
4. Untrusted device: explain how to approve pairing; do not bypass trust.
5. Disconnect during query: show a recoverable error.
6. Confirm logs redact identifiers and contain no credentials.
7. Test current supported Windows and macOS versions on physical hardware.

## Current status
Design only. No USB transport or device pairing code is implemented yet.
