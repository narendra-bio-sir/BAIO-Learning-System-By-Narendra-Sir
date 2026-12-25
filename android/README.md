# BAIO Widgets (Android app)

Six live widgets for the phone's home screen: Next exam, Countdown, Biology class, Study plan, Focus timer, Bio fact.
Students open the app and tap **Add to home screen** under a widget. It needs Android 8 or later.

- **Dates:** change them in `widgets/widgets.js`, then run `node scripts/build-phone-widgets.js`. Phones fetch `widgets/phone.json` once a day, so no new app is needed.
- **Test app:** GitHub > Actions > Phone widgets app > the newest run > Artifacts > `BAIO-Widgets-test-app`. Pictures of every widget are in `widget-pictures`.
- **For students:** publish through Google Play with your own signing key. The test app is signed with a throwaway key, so a later build cannot update it: remove it first. Never commit a signing key; this repository is public.
- The app asks for no personal data and sends none. Ticks, the class and the timer stay on the phone. They are separate from the BAIO web app's streak and progress.
