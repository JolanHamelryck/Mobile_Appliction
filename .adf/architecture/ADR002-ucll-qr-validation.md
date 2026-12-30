# ADR002: UCLL-Host QR Validation

## Status

Retrospective record of the existing implementation, not a contemporaneous decision.

## Context

The Book feature accepts a room QR code and opens UCLL booking information.
Foreign URLs must not be opened without validation.

## Decision

Use a local parser that accepts only absolute HTTPS URLs on `ucll.be` or hosts
ending in `.ucll.be`. Extract `rooms`, normalize past valid `start` timestamps
to the next half-hour, and retain other parameters. Require an explicit user
tap before external navigation.

## Consequences

- Foreign domains, HTTP links, and malformed QR values are rejected.
- The app does not verify that a URL is a real UCLL booking endpoint or room.
- UCLL host and booking parameter changes require parser maintenance.
- Camera permission and native-camera behavior remain platform dependencies.

## Alternatives not selected

- Accept arbitrary HTTPS URLs: rejected as an unsafe scope expansion.
- Open a scanned URL immediately: rejected because the existing flow requires
  user confirmation before external navigation.
- Build a room booking backend: outside the analysis and existing app scope.

