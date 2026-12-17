# Mole Tap

A 30-second reflex game: tap the moles as they pop up, but leave the bombs alone.

## How to play

- Press Start, then click or tap the moles (🐹) as they appear.
- Each mole is worth 1 point; tapping a bomb (💣) costs 3.
- Number keys 1-9 also work, laid out like a phone keypad.

## Run it

Open `index.html` in any browser. There's nothing to install and no build step.

To play it online, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main`**). It will be at `https://<your-username>.github.io/mole-tap/`.

## How it works

Each spawn picks a random empty hole. The time a mole stays up and the gap between spawns both shrink as the round goes on. Your best score is saved in the browser.

## Files

- `index.html`: page layout
- `style.css`: shared colors and buttons
- `game.js`: all the game logic
