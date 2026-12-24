# Chloe Hallaert's Portfolio

My personal site: experience, projects, education and volunteering.

**Live site: [chloe332.github.io/Portfolio](https://chloe332.github.io/Portfolio/)**

## Built with

React 18, TypeScript, Vite, Tailwind CSS 4 and Motion. GitHub Actions deploys it to GitHub Pages on every push to `main`.

## Run it locally

You need Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:5173/Portfolio/.

`pnpm build` writes the production site to `dist/`, and `pnpm preview` serves that build.

## Settings

`site.config.yaml` controls the top of the homepage:

| Setting | Options | What it does |
|---|---|---|
| `intro` | `on`, `off` | Starry opening screen, drawn with a WebGL shader |
| `intro_seconds` | a number | How long the opening screen plays |
| `hero` | `mini-ascii-robot`, `cloud-ledge` | An ASCII robot that types my name, or a painted night scene that fades into the page as you scroll |

## Where things are

| Path | Contents |
|---|---|
| `src/components/` | One file per page section |
| `src/components/ui/` | Smaller pieces, including the robot, night scene and shader |
| `src/styles/` | Fonts, theme and accent colors |
| `public/` | Images, video and resume |

## Credits

- The night scene is adapted from "Cloud Ledge Hero" by @kedhareswer on 21st.dev.
- The opening screen's shader is by Matthias Hurrle (@atzedent), adapted from a component by @ravikatiyar162 on 21st.dev.
