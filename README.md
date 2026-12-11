# Playorithm

Learn data structures and algorithms by playing with them. Every lesson has a step-by-step animation with play, pause, step, speed and voice narration, plus real-world examples, complexity, pros, cons, when to use, Java code and a "which one in real life" guide.

## Lessons available

Sorting (17), Searching (7), Sliding Window (3), Two Pointer (3), Graph (14), Greedy (8), Dynamic Programming (13).
Backtracking, Divide and Conquer, Bit Manipulation, Math, String, Tree and Trie, Heap, Recursion and Miscellaneous show reference cards for now.

## Folder structure

```
index.html          page shell (header, sidebar, main area, script tags)
css/styles.css      colours (light and dark), components
css/responsive.css  laptop, tablet and mobile layouts
js/data.js          topic data from the DSA_ALGORITHM sheets
js/sorting.js       sorting lessons
js/lessons.js       searching, sliding window, two pointer lessons
js/graphs.js        graph and greedy lessons
js/dp.js            dynamic programming lessons and table view
js/engine.js        shared player: renderers, controls, inputs
js/layout.js        mobile menu drawer
js/app.js           state, sidebar, navigation, start-up
assets/             logos and icons
```

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publish on GitHub Pages

1. Create a new GitHub repository and upload everything in this folder (keep the folders as they are).
2. Go to Settings > Pages, choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
3. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Layouts

- Laptop (1024px and up): fixed sidebar, two-column lesson cards, large visuals.
- Tablet: slimmer sidebar.
- Mobile (800px and below): top bar with menu drawer, swipeable algorithm tabs, fixed bottom play bar, single-column cards.

All layout rules live in `css/responsive.css`.
