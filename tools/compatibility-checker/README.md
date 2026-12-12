# Compatibility Checker

**Created by JaysonTech45 · iDevice Lab**  
Project owner and maintainer: **JaysonTech45**.


The checker is a read-only browser tool. It loads the source-backed database from `../../database/device-compatibility.json` and compares an entered iOS version against verified Dopamine ranges.

## Run locally
Open `index.html` from a local web server or GitHub Pages. Browsers may block `fetch()` from a file opened directly with a `file://` URL.

## Important limits
- A range match is not a guarantee for every build.
- It does not check Apple signing status, downgrade feasibility, or device-specific build identifiers.
- UNKNOWN means no verified range is recorded; do not treat it as a supported result.
- The checker does not install or run jailbreak tools.

For full procedures, use the [Dopamine guide](../../docs/guides/dopamine.md) and current official tool documentation.

---

**iDevice Lab · JaysonTech45** — Project creator, owner, and maintainer: **JaysonTech45**.
