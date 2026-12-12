# Research Method

## Evidence standard
Every compatibility entry should include:
- Device model and, when known, hardware identifier.
- iOS version or version range exactly as stated by the source.
- Research/project name and version.
- Source URL, preferably the project's official documentation or release notes.
- Date checked (ISO 8601: YYYY-MM-DD).
- Status: `verified`, `reported`, `unsupported`, or `unknown`.
- Notes describing limitations and what was actually tested.

## Status definitions
- **verified** — supported by a primary source and a clearly described test on the exact device/software combination.
- **reported** — a credible project or researcher reports support, but independent confirmation is not available here.
- **unsupported** — a primary source explicitly says the combination is not supported.
- **unknown** — insufficient evidence. This is the default.

## Research workflow
1. Identify the exact model and iOS version from Settings > General > About.
2. Do not record serial number, IMEI, Apple ID, or other personal identifiers.
3. Find the project's official compatibility statement or release notes.
4. Record the source URL and date checked.
5. Distinguish device-family support from exact model support.
6. Re-check entries when the project publishes a new release.

## Safety
Research is limited to devices the owner is authorized to examine. Do not use this repository to defeat Activation Lock, passcodes, MDM, or other access controls.
