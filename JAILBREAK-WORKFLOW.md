# Practical Jailbreak Workflow

**Created by JaysonTech45 · iDevice Lab**  
Project owner and maintainer: **JaysonTech45**.


## Purpose
iDevice Lab is a research and guided-workflow project for jailbreaking iPhones the user owns or is authorized to modify, using publicly documented tools and verified device/software compatibility.

It is a guide and compatibility assistant. It does not remotely jailbreak a device or execute exploits from a web page.

## Before any procedure
Collect only:
- Exact iPhone marketing model
- Chip / device identifier when known
- Exact iOS version and build number
- Whether the device has a working passcode and whether data is backed up
- Whether the user has access to a compatible Mac, Linux, or Windows computer, if the published method requires one

Never collect or store:
- Apple Account password, passcode, recovery key, IMEI, serial number, or other account/device secrets.

## Decision flow
1. Identify the exact device and iOS version/build.
2. Match it against a current, primary-source compatibility record.
3. If there is no exact verified match, stop and show UNKNOWN / NOT VERIFIED. Do not recommend trying a nearby version.
4. If supported, show the official tool, official installation guide, supported host operating systems, prerequisites, and device-specific warnings.
5. Require a backup and explain data-loss, stability, security, warranty, and update implications.
6. Follow the tool maintainer's current instructions. Do not invent commands or substitute unofficial downloads.
7. Provide a post-process verification checklist and recovery pointers from official sources.

## Status meanings
- VERIFIED: exact model/chip and software range are supported by a primary source.
- REPORTED: credible reports exist, but primary-source verification is incomplete.
- UNSUPPORTED: a primary source explicitly excludes the combination.
- UNKNOWN: evidence is insufficient or the exact build has not been checked.

A version-range match is not proof that Apple is still signing that version or that the device can be downgraded to it. Check signing separately before any restore/downgrade discussion.

## Safety boundary
This project does not provide instructions or tools to bypass Activation Lock, passcodes, MDM, account protections, or ownership controls. It does not assist with unauthorized access to devices or accounts.

---

**iDevice Lab · JaysonTech45** — Project creator, owner, and maintainer: **JaysonTech45**.
