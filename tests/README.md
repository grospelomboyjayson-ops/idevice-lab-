# Test Plan

The first prototype should be tested for:

1. Exact device name and exact iOS version match.
2. Device match with no version evidence (must return unknown).
3. Unsupported device name (must return no match).
4. Malformed or missing database fields (must fail safely).
5. No collection or storage of serial numbers, IMEI, Apple IDs, or passcodes.
6. No device modifications or privileged actions.
