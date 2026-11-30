### 📝 Agent Maintenance Rules

Codex: Whenever you resolve an item on this list during a coding session, you MUST update this file by marking the item as `[x]` (completed). Do not delete the item, as I want to keep a record of what was fixed. If an item is no longer relevant, mark it as `[x]` and add "(Deprecated)" next to it.

## 🟥 High Priority (Breaks UX, Credibility, or Architecture)

- [x] **Fix Mobile Viewport Tag:** Add `<meta name="viewport" content="width=device-width, initial-scale=1" />` to `BaseLayout.astro`. Without it, mobile browsers render case studies at 980px, making text microscopic.
- [x] **Fix Dead Navigation & Root Fragments:** Update `Header.astro` and `Hero.astro` so `#about` and `#contact` links point to actual sections on the homepage, or remove them. Fix navigation on project pages so root-page fragments (like `#projects`) don't incorrectly resolve against the project URL.
- [x] **Add Global Footer & Social Channels:** Create a footer with your email, resume download, and links to LinkedIn and GitHub. The site currently lacks conversion channels.
- [x] **Fix Header Dissonance on Case Studies:** The homepage is dark, but the case study page is light with the header completely removed. Ensure a consistent global header/navigation experience across all pages.
- [x] **Remove Hardcoded Project Logic:** In `index.astro`, you query only one hardcoded project ID. Refactor this to dynamically map over all projects in `src/content/projects/` so you can add more than one project.
- [ ] **Investigate ML Target 3 Leakage:** The "High-Value vs. Standard" segment model (97.56% acc, AUC 1.00) likely leaks its own definition. Check if the label was derived from the Customer Value Score or correlated features. Document the findings on the project page.
- [ ] **Check ML Target 2 Leakage:** Confirm that engineered features `Loyalty_Resilience` and `Eng_Trust_Conversion` do not use the churn outcome in their calculation.
- [ ] **Clarify SHAP Model:** Explicitly state which model the SHAP analysis was run on (the 100% XGBoost or the honest Logistic Regression baseline). Explaining an overfit model is a red flag.

## 🟨 Medium Priority (Design, Copy, ML Content, and Polish)

- [ ] **Add Prominent Synthetic Data Caveat:** State clearly and prominently on the project page that the dataset is synthetic (explaining the near-perfect scores) and that the project demonstrates methodology, not real-world deployment.
- [x] **Update Hero Copy:** Restore "Python data science and analytics pipelines" and "Explainable" to the hero section, as these are now backed by the ML case study.
- [x] **Remove Bouncing Animations:** Remove the continuous bouncing hover animations on the avatar and specialty icons in `Hero.astro`; they conflict with a serious, senior tone. Honor `prefers-reduced-motion`.
- [x] **Add Actual About & Contact Sections:** Write the copy and build the UI for the missing `#about` and `#contact` sections.
- [x] **Refactor ProjectCard Hardcoded Tags:** `ProjectCard.astro` hardcodes tech tags in plain text and contains ~60 lines of dead `.tech-list` CSS. Refactor it to read tags dynamically from the project frontmatter.
- [x] **Expand Portfolio:** Add more real case studies. The portfolio is currently dependent on a single project.
- [x] **Validate TOC/Tag Mappings:** Ensure TOC and tech-tag fragment targets dynamically match generated heading IDs.
- [ ] **Decide `repoUrl` Fallback:** Verify the missing `repoUrl` behavior is consistent. The schema permits omitting it, but the footer link needs a graceful fallback (or should be hidden).
- [ ] **Responsive Audit:** Check mobile TOC navigation (it might become scroll-heavy) and test card/case-study text at narrow widths and high zoom.
- [x] **Add 404 and Empty State:** Create a friendly not-found page and handle the empty project collection case with a fallback message.
- [ ] **Proofread Case Studies:** Review copy for typos, capitalization, claims that need sourcing, and content consistency (title, summary, tags, year, status).

## 🟦 Low Priority (SEO, Accessibility, Performance)

- [x] **BaseLayout Parity:** Add document `lang`, page description, and social sharing metadata to `BaseLayout.astro` (currently missing compared to the main layout).
- [x] **Open Graph & Canonical Tags:** Add page-specific OG/Twitter metadata, canonical URLs, and social preview images.
- [x] **Sitemap & Robots:** Add a sitemap and robots policy; verify the production site URL.
- [ ] **Image Optimization:** Case-study charts are heavy PNGs. Convert to modern formats (WebP), add explicit dimensions to prevent layout shift, and lazy-load below-the-fold images.
- [x] **Font Performance:** Review Google Fonts loading; consider self-hosting or limiting weights to improve performance and `font-display`.
- [ ] **Contrast & Focus Audit:** Audit color contrast and focus visibility on muted text, TOC links, tag pills, and hover/focus states.
- [x] **Mobile Menu A11y:** Add focus trapping while the menu is open and restore focus correctly. Test keyboard/screen-reader behavior.
- [ ] **Markdown A11y:** Review heading hierarchy, image alt text, and landmark structure inside the case-study markdown files.
- [x] **Deployment Config:** Verify production build settings, Node version compatibility, and asset path resolution.

