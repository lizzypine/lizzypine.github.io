# Lizzy Pine — graduate portfolio

A local portfolio, based on the materials supplied in this folder. No build tools or dependencies are required.

## Preview locally

From this project directory, run:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173. Stop the server with Ctrl+C. Refresh the page after editing a file.

## Publish to GitHub Pages

The `.github/workflows/deploy-pages.yml` workflow publishes `dist/` to https://lizzypine.github.io/ when website changes are pushed to `main`. It can also be run manually from GitHub Actions. GitHub Pages uses the GitHub Actions publishing source.

Only the active website and deployment configuration are tracked. The original graduate-school ZIP/PDF files, source notes, design iterations, unused artwork, and local tool state are ignored. The published website includes the selected workshop evidence, seminar PDF, and downloadable notes referenced by its pages. At the owner's request, the shared Onboard HQ demo login is displayed beneath “Try the app,” with a password copy button, accessible success feedback, and a manual-copy fallback if clipboard access is unavailable.

## Files

- `dist/index.html`: page structure and portfolio copy
- `dist/styles.css`: base responsive styling
- `dist/vintage.css`: current vintage park print theme
- `dist/poster.css`: preserved Swiss poster theme
- `dist/app.js`: reflection filters and accessible reading panels
- `dist/content.js`: the submitted notes, without Slack identifiers or posting metadata
- `dist/notes/`: downloadable copies of the written submissions
- `dist/assets/`: original evidence screenshots and seminar scribe PDF

## Editorial choices for this iteration

The current iteration follows the supplied “Portfolio Landing Page — Design Refinements” brief. The sticky header contains the wordmark and four navigation links. The existing volcano illustration is integrated into the navy hero, flipped in CSS to place the eruption at the right, with a transparency mask blending the illustration into the text area. The original artwork file is unchanged. The hero uses the requested tagline and introduction, followed directly by Selected Work. Onboard HQ receives the leading project placement; numbered labels and thin rules connect the four portfolio sections. No publication identifier, dependencies, animation, rounded cards, or drop shadows were added.

The prior stacked-crater design is preserved in `design-iterations/vintage-crater/`. Portfolio changes are confined to this repository; no Onboard HQ source or application data was modified. Selected Work now uses layered project imagery: a present-day browser capture of the unmodified October 24 prototype source, behind the current application screenshot supplied by Lizzy on December 13, showing the sunrise and plumeria redesign in a demo session. The supplied screenshot is used unchanged on the landing page and in the project reader. Captions distinguish the source rendering from an archival capture. Image sources, hashes, and verified commit milestones are recorded in `dist/assets/onboard-history/provenance.json`; the original extracted HTML is preserved in `design-iterations/selected-work-evidence/`. The source application and its data were not modified. The section uses the requested healthcare-specific description and academic metadata, a sans-serif subtitle, tighter column spacing, and approximately 25% less section padding. The project reader includes verified development milestones and full-size evidence images. Its December 12 milestone documents the sunrise and plumeria redesign and isolated demo sessions from commits f67b5bf and 8d490a9; the December 13 abuse-protection planning commits are not presented as implemented features.

The active crater illustration was created with the built-in Imagegen tool. The original PNG, optimized responsive JPG and WebP variants at 640px, 960px, and 1536px, and full generation prompt are saved under `dist/assets/volcanic-crater-v2*`. The hero serves WebP where supported and retains responsive JPG fallbacks, with `fetchpriority="high"` because it is visible immediately. Other in-page screenshots are also served as WebP, with the original PNGs retained as full-size links and fallbacks. The previous sunset illustration and source version remain in `dist/assets/volcanic-landscape-v1.*` and `design-iterations/vintage-sunset/`. It depicts an imagined landscape rather than a documented view. The former concept diagram has been replaced by evidence from the actual application’s development.

The latest Swiss fish version, including the adjusted hero spacing and sticky menu, is preserved in `design-iterations/swiss-fish/` and can be viewed at http://127.0.0.1:4173/alternates/swiss-fish/. The saved version remains available locally; the footer comparison and Back to top links have been removed. Earlier versions remain in `design-iterations/paper-collage/`, `design-iterations/swiss-editorial/`, `design-iterations/swiss-posters/`, `design-iterations/bright-posters/`, `design-iterations/name-and-fish/`, and `design-iterations/angelfish/`. Their shared assets and notes remain available. The prior Swiss poster reference was [50 Swiss Style Posters by Anton Semjonov](https://www.behance.net/gallery/221014645/50-Swiss-Style-Posters); the quieter editorial reference was [Nora Vance — Senior Product Designer Portfolio, Eddie Jung](https://dribbble.com/shots/27378602-Nora-Vance-Senior-Product-Designer-Portfolio).

The featured-project headline, summary, and technology list follow the supplied refinement brief. No historical milestones, performance claims, or implementation decisions were invented. The existing project reading panel remains available; a fuller semester-evolution case study can be added when its artifacts are supplied.

The ZIP provides seven seminar reflections and four distinct workshop submissions. The two semantic-routing submissions contain the same result and screenshots, so they are presented once. Reflection titles and summaries are editorial additions; their full submitted text remains available in the reading panels and downloads. The download metadata uses session dates rather than posting dates.

For the two screenshot-only submissions, the reading panels describe the visible evidence and explicitly state the limits of what it verifies. The routing result is presented as one corrected case. No overall accuracy claims are made.

The six-page Meilin Zhan scribe PDF is copied unchanged. The starter outline's unfinished prompts and generic ICS 603 assignment descriptions are not presented as completed work.

All original supplied files are unchanged. Publication uses the GitHub Pages workflow; no pull request is required.
