# Playorithm

Learn data structures and algorithms by playing with them. Every lesson has a step-by-step animation with play, pause, step, speed and voice narration, plus real-world examples, complexity, pros, cons, when to use, Java code and a "which one in real life" guide.

## Home page

The site opens on a home page with the Playorithm logo, an About section, a course search box and course cards: **Data Structures & Algorithms** (open now), plus **Java Fundamentals (B2A)**, **System Design**, **SQL** and **Spring Boot**. Cards that are not ready show an "under development" dialog. Edit the `COURSES` list in `js/home.js` to add a course or to open one (`ready:true`). The DSA app lives at `#dsa`, and the logo or "All courses" link returns to the home page.

## Java Fundamentals (B2A) course

Open the **Java Fundamentals (B2A)** card on the home page (`#java`). The outline follows the 14-phase roadmap: 142 topics from your first program to Spring Boot and microservices. Phases 1 and 2 (26 topics) are written; the other topics show an "under development" page and are filled in phase by phase.

Every written topic has the same sections: definition, what it is, why it is used, where it is used, syntax and how to use it, sample code with its output, a real-time example, an animated demo (on selected topics), common mistakes, best practices, interview questions, a quick quiz, a practice task with a solution, key takeaways and related topics. Code blocks are highlighted and have a Copy button.

To add a topic, add an entry to the matching `js/java_pN.js` file with `J('3.1',{...})`, copying an existing topic as a template. Add `skip:true` to a sample that cannot run alone.

## Start here

New visitors land on **Start here: what is DSA?** before any algorithm. It has six animated lessons (what DSA is, why it matters, the building blocks, what an algorithm is, complexity and Big-O, how to learn here), eight **Data Structure Basics** demos (array, linked list, stack, queue, hash map, tree, heap, graph), a **Which structure to use?** table and a **Glossary**. Examples use everyday Indian apps such as UPI, IRCTC, Swiggy and Google Maps. Every lesson has a short quiz. Returning visitors continue where they stopped.

**Narrate** reads every step aloud (an Indian English voice when your device has one) and remembers your choice across lessons.

## Lessons available

All 124 algorithms from the 16 topics in the DSA_ALGORITHM sheet are animated.

## Folder structure

```
index.html          page shell (header, sidebar, main area, script tags)
css/styles.css      colours (light and dark), components
css/responsive.css  laptop, tablet and mobile layouts
css/home.css        home page and dialog styles
css/java.css        Java course pages
js/data.js          topic data from the DSA_ALGORITHM sheets
js/sorting.js       sorting lessons
js/lessons.js       searching, sliding window, two pointer lessons
js/graphs.js        graph and greedy lessons
js/dp.js            dynamic programming lessons and table view
js/java_course.js   Java course: outline of 14 phases, topic page, sidebar, code highlighting
js/java_p1.js       Java topics, Phase 1 (java_p2.js, ... follow the same format)
js/java_demos.js    animated demos used inside Java topics
js/home.js          home page: course cards, search, under-development dialog
js/intro_lessons.js Start Here lessons and Data Structure Basics demos
js/intro.js         Start Here pages: lesson template, quiz, guide table, glossary, Big-O chart
js/voice.js         voice narration (remembers the Narrate choice)
js/engine.js        shared player: renderers, controls, inputs
js/shapes.js        shared tree, heap and graph drawing helpers
js/backtracking.js  backtracking lessons
js/dnc_bits_math.js divide and conquer, bit manipulation, math lessons
js/strings.js       string lessons
js/trees_heaps.js   tree, trie and heap lessons
js/recursion_misc.js recursion and miscellaneous lessons
js/layout.js        mobile menu drawer
js/app.js           state, sidebar, navigation, start-up
assets/             logos (light and dark versions) and icons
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
- Mobile (800px and below): top bar with menu drawer, swipeable algorithm tabs, Play / Step / Reset buttons right under the animation, single-column cards.

All layout rules live in `css/responsive.css`.

## Tests

`node tests/smoke.js` loads the scripts listed in `index.html`, runs every lesson with its default input and draws every frame through the real renderer. It fails if a lesson crashes, never finishes, or a tree, graph or table frame is not drawn as one. The same check runs on every push through `.github/workflows/smoke.yml`.

`node tests/verify_java.js` (needs a JDK) compiles and runs every Java sample and practice solution and compares the real output with the output shown on the page.

Add the new files to `index.html` and to the list in the README structure above when you add a topic file.
