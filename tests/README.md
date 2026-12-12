# Tests and Validation

## Compatibility checker manual tests
- [ ] iPhone XS + 17.3.1 → Dopamine range match
- [ ] iPhone XS + 18.7.1 → Dopamine range match
- [ ] iPhone XS + 26.0.1 → Dopamine range match
- [ ] iPhone 12 + 17.3.1 → Dopamine range match
- [ ] iPhone 12 + 18.0 → no verified Dopamine match
- [ ] iPhone 15 Pro Max + 17.3.1 → Dopamine range match
- [ ] iPhone 15 Pro Max + 27.2 → no verified Dopamine match
- [ ] iPhone 16 Pro + any version → UNKNOWN / NOT VERIFIED
- [ ] iPhone 18 Pro / iPhone Duo placeholders → UNKNOWN / NOT VERIFIED

## Research validation
- [ ] Confirm every range against the current official Dopamine README and iOS Guide.
- [ ] Check the exact model's shipped iOS version before treating the range as applicable.
- [ ] Keep Apple signing and downgrade feasibility separate from jailbreak compatibility.
- [ ] Keep `database/device-compatibility.json` and `docs/data/device-compatibility.json` synchronized.

## Safety validation
- [ ] No credential, passcode, serial or IMEI collection.
- [ ] No Activation Lock, passcode, MDM or ownership-control bypass.
- [ ] No unofficial download links.
