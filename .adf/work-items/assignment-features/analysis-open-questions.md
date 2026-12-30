# Open questions: assignment-features

1. Who owns and approves the UCLL account groups or identities that may sign in?
2. Is login intended to provide app features beyond displaying the authenticated
   user and profile state?
3. Should account creation or password recovery be supported in a later scope?
4. Is `rooster.ucll.be` the only supported room-booking host, or should any
   verified UCLL subdomain be accepted?
5. Which `rooms`, `campus`, `duration`, and `start` parameter formats are
   guaranteed to be produced by UCLL room QR codes?
6. Is past-time normalization to the next half hour an explicit UCLL booking
   requirement, or a convenience behavior that may need review?
7. Has camera permission and QR scanning been verified on the physical Android
   or iPhone device intended for submission?
8. Is dark mode intended to follow the device theme in a future requirement, or
   remain explicitly user-controlled?
9. Are English and Dutch the only supported languages, or can additional locales
   be required later?
10. Who maintains translations and translated Supabase stop fields?
