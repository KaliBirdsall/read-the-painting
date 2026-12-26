# Can you read this painting?

A small interactive game about a 17th-century Dutch still life. Six glowing dots hide a meaning. Hover or tap them to collect all six, and the pixel frame around the painting fills in as you go.

**[Play it live](https://kalibirdsall.github.io/read-the-painting/)**

![Screenshot of the game: a Dutch still life in a pixel frame, with two of six hidden details found](images/preview.jpg)

## Why I made it

Case studies tend to be long walls of text that people skim. I wanted mine to be something you play, so I turned the opening of the Arrange case study into a small game.

It also makes the case for the project in a way text can't. Arrange started from one observation: most people give a painting less than half a minute and walk past the symbols the painter hid in it. Instead of telling you that, the game lets you see it for yourself. You look at a painting you'd probably glance past, start hunting for the glowing dots, and find that a grasshopper, a few fallen petals and a seashell each carry a meaning. A small layer of technology is enough to turn a glance into a closer look. Arrange takes that idea further: instead of explaining the painting, it lets you step inside a still life in VR and build one of your own.

## How I made it

- **Started from the research.** I read about Dutch still life paintings, especially the flower pieces, and picked six details that are easy to spot once you know they're there, and that each say something about beauty, wealth or time running out.
- **Wrote short, plain captions.** Each meaning is one or two sentences with a short title, so it reads in a few seconds without any art history background.
- **Made it feel like a game, not a gallery label.** A score counts up to 6, each find fills a slot, and the pixel frame around the painting fills in as you go. When you find the last one, the frame shimmers and you can play again.
- **Kept it light on hints.** The dots pulse softly until you find them, and the "Try it" pill pulses until your first find, so it's clear what to do without instructions getting in the way.
- **Designed it for everyone.** It works with a mouse, touch and the keyboard, has screen reader labels, and calms the animation for people who have turned on their device's "reduce motion" setting.

Arrange itself is a VR still life you play like an instrument: each flower you place in the vase adds a voice to the music. See the full case study at [kalibirdsall.com](https://kalibirdsall.com).

## How it's built

- Plain HTML, CSS and JavaScript. No frameworks, no build step.
- The six details are buttons placed over the painting by percentage, so they stay in place at any size.
- The pixel frame is drawn on a `<canvas>` with ordered dithering. It fills in clockwise as you find details, glows near your cursor, and shimmers once you find all six.
- Works with a mouse, touch, and the keyboard (Tab to a dot, and its meaning shows).
- Follows the "reduce motion" setting in your device's accessibility options: the dots stop pulsing and the frame fills in without animating.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `styles.css` | All styles |
| `main.js` | The game and the pixel frame |
| `images/` | The painting and the screenshot above |

## Credits

Painting: Balthasar van der Ast, *Flowers in a Vase with Shells and Insects*, about 1630. Photo © The National Gallery, London. The image is not covered by any licence for this code.

Design and code by Kali Birdsall.
