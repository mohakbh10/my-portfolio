# Portfolio editing notes

This project keeps resume facts and most navigation settings in a few easy-to-find places.

## Change your resume information

Edit [`app/data.ts`](./app/data.ts). The comments at the top describe the data sections.

- `profile`: name, role, email, location, GitHub, and LinkedIn.
- `education`: current institution, degree, expected graduation, location, CGPA, coursework, and `schoolHistory` entries for Class X/XII. Each school entry has institution, board, period, and score.
- `skills`: one row per skill group. Each row is `[label, comma-separated skills]`.
- `projects`: add or edit project name, type, status, description, stack, category tags, `liveUrl`, and `repoUrl`. Both URLs appear on the project card and in its case study.
- `experience`: add or edit organizations, roles, dates, and contribution bullets.
- `achievements` and `certifications`: update the proof points shown below the toolkit.

Project `categories` should use one or more of the current filter names: `Full-Stack`, `Systems`, or `UI / Creative`. The `tone` value controls the project artwork accent (`violet` or `lime`).

## Change Dock navigation

Edit `navItems` near the top of [`app/components/PortfolioExperience.tsx`](./app/components/PortfolioExperience.tsx).

Each item has an `id`, `label`, and Lucide `Icon`. The `id` must match the `id` on the section rendered lower in that file, such as `work`, `about`, `experience`, or `contact`. The Dock follows this list automatically. The Terminal button is added separately beside the section links.

## Change the look and interaction

Edit [`app/components/portfolio-experience.css`](./app/components/portfolio-experience.css).

- Light pearl colors are the base styles.
- Dark mode overrides are grouped under `.portfolio-root[data-theme="dark"]`.
- Responsive Dock and layout rules are in the `max-width: 700px` media queries.
- The sound switch, click sounds, and Dock hover ticks live in `PortfolioExperience.tsx`; sound starts on by default.
- The theme follows the system light/dark preference until the visitor chooses a mode. Their choice is remembered in browser local storage.

## Add another section

1. Add an item to `navItems` in `PortfolioExperience.tsx`.
2. Create the section with an `id` matching the new item.
3. Add any section-specific styling to `portfolio-experience.css`.
