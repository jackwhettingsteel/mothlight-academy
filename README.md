# Mothlight Academy

A 3D adventure that runs in your browser, on phone or desktop. Buy your kit on a rainy harbour street, run for the train north, let the moths pick your house, then learn to keep the lamps lit at a lighthouse school in the Hebrides.

**Play it:** https://jackwhettingsteel.github.io/mothlight-academy/

The first, flat version is still here: https://jackwhettingsteel.github.io/mothlight-academy/classic/

## Controls

- **Phone:** drag on the left to walk, drag on the right to look around, tap the buttons.
- **Computer:** WASD or arrows to walk, Shift to run, Space to jump, E to talk, drag to look.

## Under the bonnet

Built with [three.js](https://threejs.org), which loads from a CDN. There is no build step. The people, surfaces, skies and some props are scanned art, listed in [CREDITS.md](CREDITS.md); the buildings, trees, creatures and sounds are made in code. `real.js` loads the scanned art and animates the people, `kit.js` has materials and buildings, `game.js` has the world and lessons, and `fun.js` has levels, dares, lanterns and the moth book. To run it locally, serve the folder with any static web server.
