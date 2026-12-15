# Uncharted Waters Randomizer

A browser tool that builds an IPS patch for the US Super Nintendo release of *Uncharted Waters*. You supply your own legally obtained ROM. This repository does not include the game.

Note that this randomizer was built with assistance from Grok (xAI).  More information about this, and about the randomizer itself, can be found here: https://docs.google.com/document/d/1Y7-7Zn01pFiMz3l5lJ1hdIfYGf6-hmCyIgklhS5Iug8/edit?tab=t.0

Set a seed and the flags you want, then download the `.ips` file and apply it with an IPS patcher (Floating IPS, Flips, or similar). Match the header option in the app to whether your ROM has a 512-byte copier header.

The running randomizer is at [https://aaron2u2.github.io/uncharted-waters-randomizer/](https://aaron2u2.github.io/uncharted-waters-randomizer/). That page is updated whenever `main` changes.

## Run it locally

```bash
npm install
npm run dev
```

The dev server listens on port 8080.

## Build

```bash
npm run build
```

*Uncharted Waters* is © Koei. This project only distributes the randomizer.
