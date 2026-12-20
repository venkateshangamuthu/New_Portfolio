# Venkatesh A · Developer Portfolio

**AI application development · Full-stack engineering · Competitive programming**

I built this portfolio to give visitors a choice in how they explore my work. Choose **Recruiter**, **Developer**, **AI Enthusiast**, or **Explorer** to change the introduction and the order of the featured projects. Choose **Skip intro** to go straight to the homepage.

[GitHub](https://github.com/venkateshangamuthu) · [LinkedIn](https://www.linkedin.com/in/venkateshangamuthu/) · [LeetCode](https://leetcode.com/u/kit28csbs059/) · [CodeChef](https://www.codechef.com/users/kit28csbs059) · [Email](mailto:iamvenkateshvk@gmail.com)

## Explore the portfolio

- **Featured projects** — Browse eight illustrated project cards. Open a card for the problem, implementation details, technology stack and repository link.
- **Career timeline** — Scroll through my journey at KIT, my internship at Learnlogicify Technologies and my AI projects. Milestones link directly to project details and certificates.
- **Skills and tools** — Explore 30 skills across six categories, each with an example of how I use it.
- **Coding dashboard** — Inspect LeetCode difficulty counts, compare CodeChef ratings and explore a GitHub contribution heatmap.
- **Certificate gallery** — Browse 14 certificates, zoom in and download the original PDFs.
- **Ask Venkatesh** — Search my résumé and project descriptions locally. Try `RAG`, `internship` or `Java`. Answers come from curated portfolio content and require no API key.

## Selected projects

| Project | What it does |
| --- | --- |
| [AI Interview Coach](https://github.com/venkateshangamuthu/AI-Interview-coach) | Runs voice-enabled mock interviews with adaptive follow-ups and personalised feedback. |
| [Repo-DNA](https://github.com/venkateshangamuthu/Repo-DNA) | Analyses source code to identify dependency cycles and architecture violations. |
| [TalentPulse AI](https://github.com/venkateshangamuthu/talentpluse-Ai) | Matches employee skills to internal roles. I worked on the frontend for this team project. |
| [DocuChat-RAG](https://github.com/venkateshangamuthu/DocuChat-RAG) | Retrieves passages from PDFs to answer questions about their contents. |

## Run locally

Use Node.js 22 and npm. From a terminal, run the following commands.

```bash
git clone https://github.com/venkateshangamuthu/New_Portfolio.git
cd New_Portfolio
npm install
npm run dev
```

Open the local URL printed by Vite. The portfolio runs entirely in the browser.

## Build and deploy

```bash
npm run build
```

The build script uses esbuild to bundle React and TypeScript, then embeds the styles, artwork, résumé and certificates into **`dist/index.html`**. Open that file directly for an offline demo. External links still require internet access.

For static hosting, use the repository root as the project directory, `npm run build` as the build command and `dist` as the output directory. The root `index.html` is the development entry point.

## Controls

| Action | Control |
| --- | --- |
| Enable or mute all audio | Sound button or **M** outside text fields |
| Adjust volume, enable ambience or replay the opening sound | Sliders beside the sound button |
| Browse certificates | Swipe, drag or pause the gallery |
| Change certificates in the viewer | **←** and **→** |
| Close a project or certificate | **Esc** |

Sound starts off. The Web Audio API synthesises the effects locally. Animations respect the device’s reduced-motion setting.

## Project structure

| File | Responsibility |
| --- | --- |
| `main.tsx` | Intro, visitor profiles, project data, navigation and dialogs |
| `Journey.tsx` | Scroll-driven career timeline and email actions |
| `Skills.tsx` | Skill categories and Lucide icons |
| `Coding.tsx` | Coding statistics, charts and profile links |
| `Gallery.tsx` and `certs/` | Certificate metadata, previews, PDFs and viewer |
| `Questions.tsx` | Local search and curated answers |
| `Sound.tsx` | Audio synthesis, ambience and global controls |
| `style.css` | Responsive layouts, transitions and visual effects |
| `build.cjs` | Generates `assets.json` and the standalone site |

## Data and personal assets

The coding dashboard shows a **20 December 2026 snapshot**. The 1,136 solves and 118 contest entries combine LeetCode and CodeChef. The LeetCode trend and GitHub activity colours were reconstructed from profile screenshots. The linked profiles carry current statistics.

The portrait is AI-retouched and the project posters are AI-generated illustrations. If you adapt this project, replace my portrait, résumé, certificates, profile links and personal information before publishing. Rebuild after changing any embedded assets.
