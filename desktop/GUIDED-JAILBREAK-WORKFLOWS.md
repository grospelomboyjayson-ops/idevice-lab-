# Guided Jailbreak Workflow Engine

## Scope
Guide users through official, publicly documented jailbreak procedures only for devices they own or are authorized to service. The engine is a compatibility gate and documentation launcher, not a universal exploit runner.

## Required compatibility key
Every method record must specify hardware identifier/chip family, iOS version range and exact build constraints where published, supported host OS/architecture, official tool release and source URL, prerequisites, known limitations, recovery instructions, verification date, and evidence status.

## Execution policy
- Do not bundle repackaged third-party jailbreak binaries.
- Prefer opening official maintainer downloads and guides.
- Verify signatures/checksums when maintainers publish them.
- Require explicit user confirmation before any device-state-changing step.
- Never automatically restore, erase, downgrade, or enter recovery mode.
- If any required compatibility fact is unknown, stop and show UNKNOWN.
- No Activation Lock, passcode, MDM, or other ownership/access-control bypass.

## Status
The current app provides an official-method reference panel. A device-specific workflow engine and any approved execution integration remain unimplemented pending verified support matrices and physical-device tests.
