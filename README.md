# Sumimasen

Pocket Japanese for restaurants, konbini and shops: call-and-response phrases with audio, spaced-repetition flashcards, a price-listening drill and common signs. Static files only; works offline once installed.

## Run locally

    python3 -m http.server 8000

## Deploy

Push to GitHub and enable Pages (Settings → Pages → Deploy from branch → `master` / root). All paths are relative, so it works under `/<repo>/`.

## Install on a phone

Open the Pages URL, then:

- iPhone (Safari): Share → Add to Home Screen
- Android (Chrome): menu → Install app

Open it once from the home screen while online so the offline copy is saved. Audio uses the phone's Japanese text-to-speech voice; download one in system settings for offline audio.

The service worker serves from cache and refreshes in the background, so changes show up on the second launch. If you add or remove files, update `ASSETS` and bump `CACHE` in `sw.js`.
