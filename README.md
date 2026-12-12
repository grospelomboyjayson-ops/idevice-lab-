# iDevice Lab

**Created by JaysonTech45 · Project owner and maintainer**  
All project branding, ownership, and creator credit: **JaysonTech45**.  


Independent iOS security research workspace.

## Mission
Research iPhone hardware and iOS security, maintain a sourced public compatibility database, and build read-only diagnostic and compatibility tools for devices the owner is authorized to examine.

## Project modules
- **Practical jailbreak workflow:** eligibility checks, official-source procedures, safety and recovery.
- **Guided installation:** Dopamine guide with official references and version-dependent route warnings.
- **Static site:** mobile-friendly compatibility checker and guides under `docs/` (published with GitHub Pages from the `/docs` folder).
- **Desktop app prototype:** Tauri 2 starter project for Windows and macOS under `desktop/app/`; see [run instructions](desktop/app/README.md) and [Desktop App Roadmap](DESKTOP-APP-ROADMAP.md).
- **Device research:** model, hardware family, and iOS version records.
- **Compatibility database:** source-backed public jailbreak compatibility claims, with uncertainty clearly labeled.
- **Compatibility checker:** read-only lookup tool; unknown results remain unknown.
- **Documentation:** research methods, device identification, and safe diagnostics.

## Safety boundaries
This project does not build tools to bypass iCloud Activation Lock, passcodes, MDM, or other access controls. It does not collect serial numbers, IMEI, Apple IDs, passcodes, or recovery credentials. Work is limited to devices the owner is authorized to examine.

## Repository layout
```
README.md
PROJECT-GOALS.md
JAILBREAK-WORKFLOW.md
CHANGELOG.md
documentation/
database/
  device-compatibility.json
tools/
  compatibility-checker/
  jailbreak-guides/
docs/
  index.html
  data/device-compatibility.json
  guides/
tests/
```

## Current environment
Initial work is designed around an iPhone-only setup: planning, documentation, structured research data, and lightweight web-based development. Advanced iOS security analysis may later require a Mac or Linux computer.

## Getting started
1. Read [Project Goals](PROJECT-GOALS.md).
2. Follow the [Research Method](documentation/RESEARCH-METHOD.md).
3. Review the [Device Identification guide](documentation/DEVICE-IDENTIFICATION.md).
4. Open the [web compatibility checker](docs/index.html) or inspect the [device compatibility data](database/device-compatibility.json).
5. Read the [Dopamine guide](docs/guides/dopamine.md), [safety checklist](docs/guides/safety-recovery.md), and [troubleshooting guide](docs/guides/troubleshooting.md).
6. To publish the mobile-friendly site, configure GitHub Pages to deploy branch `main` from folder `/docs` (see [Pages setup](docs/README.md)).

## Research quality
Do not claim compatibility without a source. Each entry must state the exact device/software combination, source URL, date checked, and evidence status.

---

**iDevice Lab is a JaysonTech45 project.** Project creator, owner, and maintainer: **JaysonTech45**.
