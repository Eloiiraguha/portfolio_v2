# Eloi Iraguha - Portfolio

## Where to edit
| I want to change...                                   | Edit this                          |
|-------------------------------------------------------|------------------------------------|
| Email, LinkedIn, phone, CV button                      | js/config.js  (CONFIG)             |
| Words in the code widget                               | js/config.js  (CODE_LINES)         |
| Troubleshooting parts and fix messages                 | js/config.js  (DIAG)               |
| Planet names, sizes, colors in the space probe          | js/config.js  (PLANETS)            |
| Cities on the 3D globe, your home location              | js/config.js  (HOME, CITIES)       |
| Game lives and speed                                    | js/config.js  (GAME)               |
| Cartoon portrait colors, or a real photo instead| js/config.js  (AVATAR, CONFIG.photo)|
| Page text (about, jobs, projects, skills, headings)     | index.html (sections are labeled)  |
| Colors, fonts, spacing, layout                          | css/styles.css (variables at top)  |
| Behavior of one animation                               | the matching file in js/           |

## JS files (loaded in this order)
config.js, core.js, hero-wave.js, globe.js, systems.js, space.js, game.js, effects.js.
Keep this order: later files use values created by earlier ones.

## Profile picture
The hero shows a cartoon portrait. To show a real photo instead, copy it into this folder and set photo:"photo.jpg" in js/config.js.

## Deploy on Render
1. Push this folder to a GitHub repo.
2. On Render: New > Static Site > connect the repo. Build command: leave empty. Publish directory: .
   (Or New > Blueprint, which reads render.yaml.)
