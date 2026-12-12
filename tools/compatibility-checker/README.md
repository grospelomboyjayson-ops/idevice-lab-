# Compatibility Checker — Prototype Plan

## Purpose
Create a read-only tool that accepts a marketing device name and iOS version, then looks up matching research records in `database/device-compatibility.json`.

## First release
- Accept device name and iOS version as user-entered text.
- Display matching records and their evidence status.
- Show source links and last-checked dates.
- Return **Unknown / not researched** when no exact evidence exists.
- Do not install profiles, run exploits, modify device settings, or request sensitive identifiers.

## Current status
Planning only. Implementation begins after the data schema and evidence rules are reviewed.
