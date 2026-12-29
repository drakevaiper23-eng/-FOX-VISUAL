# Fox Visuals

Static visual reconstruction of the Fox Visuals catalogue based on a screen recording and user-provided screenshots. The app thumbnails are cropped from those reference screenshots.

Search and category filters work locally. Google sign-in is implemented with Firebase Authentication but requires the setup below. Access requests, payments and the simulations themselves are **not implemented**; their original code was not available.

## Local preview

Run a local server (opening `index.html` directly does not load JavaScript modules):

```sh
python3 -m http.server 8000
```

## Google sign-in setup

1. Create a Firebase project and register a web app in the Firebase console.
2. Enable **Authentication → Sign-in method → Google**.
3. Add the deployed website's hostname under **Authentication → Settings → Authorized domains**. For this GitHub Pages site, add `drakevaiper23-eng.github.io`. Use an HTTPS site or an authorized local development address.
4. Replace `null` in `firebase-config.js` with the web app configuration object from Firebase. Use only the client-side web configuration; never put service-account keys, passwords, or other private credentials in this repository.
5. Serve or deploy the site and try signing in and out. Firebase handles the Google sign-in popup; the site does not collect Google passwords.

Signing in does not grant access to apps or enable purchases. Those features need a backend that verifies Firebase ID tokens and enforces authorization; the browser's sign-in state alone must not be used as access control.

## Publishing

The existing GitHub Pages workflow deploys `main` once Pages is enabled in **Settings → Pages → Build and deployment → Source → GitHub Actions**. This reconstruction is on a separate branch and is not published.
