# Claude Courses Study Guide

A free, unofficial study site for the Claude Academy courses: plain-language notes for every lesson, a practice quiz after every module (instant feedback), a graded final exam per course, and mixed practice across all courses. Scores are saved in the visitor's browser only.

The practice questions are original, written from the lesson content. The official Academy quiz questions and answers are not included.

**Live site:** <https://fazalkhan09.github.io/claude-courses-study-guide/>
**Developer cheat sheet (key points only):** <https://fazalkhan09.github.io/claude-dev-essentials/>
**Architect path (step-by-step plan, decision guides, mock exams):** <https://fazalkhan09.github.io/claude-architect-path/>

## Run locally

Open `index.html` in a browser. No build step or server is needed.

## Publish on GitHub Pages (free)

1. Create a new public repository on GitHub (for example `claude-courses-study-guide`).
2. Upload the contents of this `study-site` folder to the repository root (`index.html` must be at the top level).
3. In the repository, go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

With the GitHub CLI, from inside this folder:

```bash
git init && git add . && git commit -m "Study guide"
gh repo create claude-courses-study-guide --public --source . --push
gh api -X POST repos/{owner}/claude-courses-study-guide/pages -f "source[branch]=main" -f "source[path]=/"
```

## Folder layout

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The site |
| `data/<course>.js` | One file per course: modules, lesson notes, key points, quiz questions |
| `tools/validate.js` | Checks the data files: `node tools/validate.js data/*.js` |

## Adding or fixing a question

Edit the course file in `data/`. Each question has `q`, `options`, `answer` (0-based indexes), `explanation` and `source` (the lesson file it came from). Run the validator afterwards.
