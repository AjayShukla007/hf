# Hacktoberfest 2025 – Starter Guide and Repo finder

This guide collects vetted projects and direct links to help you quickly find valid Hacktoberfest contributions, especially for JavaScript and Next.js.

## How Eligibility Works (Quick)
- Repos must have the `hacktoberfest` topic, or maintainers must label your PR `hacktoberfest-accepted`.
- Merged PRs automatically count; `hacktoberfest-accepted` is helpful if merging takes longer.
- Aim for quality contributions (docs, tests, features). Avoid trivial PRs.

## Confirmed Programs & Repos
- Appwrite
  - Guidelines: https://github.com/appwrite/appwrite/blob/main/HACKTOBERFEST.md
  - Landing page repo: https://github.com/appwrite/hacktoberfest
  - Hackathon submissions: https://github.com/appwrite-community/hf2025-hackathon-submissions
- Supabase Community (Next.js + OpenAI + Supabase)
  - Doc search starter: https://github.com/supabase-community/nextjs-openai-doc-search
  - Supabase Community org repos (filter by topic): https://github.com/supabase-community?q=topic:hacktoberfest
- MedusaJS (Commerce)
  - Hacktoberfest/Hackathon thread: https://github.com/medusajs/medusa/issues/2295
  - GitHub topic (ecosystem repos): https://github.com/topics/medusajs
- Excalidraw ecosystem
  - GitHub topic `hacktoberfest`, often paired with `hacktoberfest-2025` on related projects.
  - Main project: https://github.com/excalidraw/excalidraw (check issues/PR labels)
- Umami (Open-source analytics)
  - Ecosystem topics: https://github.com/topics/umami, https://github.com/topics/umami-analytics
  - Main project: https://github.com/umami-software/umami (check labels/topics)
- OpenSauced
  - Repos encourage structured onboarding; explore org and issues: https://github.com/open-sauced
- The Algorithms (Go)
  - Org: https://github.com/TheAlgorithms
  - Go repo: https://github.com/TheAlgorithms/Go

## Finding Repositories Fast
- Global topics:
  - `hacktoberfest`: https://github.com/topics/hacktoberfest
  - `hacktoberfest-2025`: https://github.com/topics/hacktoberfest-2025
- Popular labels to filter issues:
  - `good first issue`, `help wanted`, `hacktoberfest`

## Notes on Archived Projects
- EddieHubCommunity/good-first-issue-finder is archived (read-only) and not suitable for PRs.

## Contribution Tips
- Read `CONTRIBUTING.md` and project-specific guidelines.
- Comment on issues to request assignment if required (e.g., Appwrite).
- Share progress regularly when maintainers request updates.
- Prefer substantive PRs: bug fixes, tests, docs improvements, small features.

## What’s in this repo
- `README.md`: You are here.
- `find.mjs`: A simple script to search GitHub for open issues labeled `good first issue` or `hacktoberfest` across repos opted into Hacktoberfest.

## Usage
- Set an optional GitHub token for higher rate limits: `setx GITHUB_TOKEN <your_token>` and restart your terminal.
- Run with defaults: `npm run find`
- Custom filters example:
  - `node find.mjs --topic hacktoberfest --language typescript,javascript --labels "good first issue,hacktoberfest" --maxRepos 6 --maxIssues 5`

## Next Steps
- Use the helper to discover issues tailored to your stack.
- Pick an issue, follow its contributing guide, and open a well-described PR.