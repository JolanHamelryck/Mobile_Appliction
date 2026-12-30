# Room booking QR codes

The scanner accepts QR codes containing an HTTPS URL whose hostname is
`ucll.be` or a subdomain ending in `.ucll.be`. It displays the `rooms` query
parameter when present. If `start` is a valid date in the past, the app moves
it to the next half hour in the device's local time; other parameters are kept.
ISO timestamps with an explicit offset retain that offset. A valid date without
a time is converted to a local ISO timestamp so it can express a half hour.
Invalid URLs, HTTP links, and other domains are rejected. The app opens the
accepted link only when the student taps **Open room booking**.

To make a test QR code, use a QR generator you trust (preferably offline) and
encode this exact text:

```text
https://rooster.ucll.be/freemeetingtime/overview?campus=CON&rooms=B012&duration=30&start=2026-12-28T18:30:00
```

Display or print the code and scan it on an iPhone. If the example time is in
the past, the link opened by the app will use the next half hour instead.
