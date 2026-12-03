# active-memory handoff: Heritage Design Center website

**Handoff #1** · 2026-12-03 · Lineage: #1 (2026-12-03): audit + privacy page, speed/SEO/accessibility/security fixes, showroom photos, Builders & Trade Partners page, all on PR #1 awaiting Ben's review

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!").
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** Finish and polish the marketing website for Heritage Design Center (kitchen & bath showroom, Lacey, WA). Repo `HRIManage/Heritage-design-center`, Next.js 16 on Vercel.
- **Done looks like:** PR #1 reviewed in the Vercel preview by Ben, merged to `main`, and live at https://www.heritagedesignctr.com, with Google showing "Heritage Design Center" as the site name.
- **Why it matters / context:** The showroom is now open. The site must look professional, load fast, rank locally, and recruit trade partners (builders/contractors).

## 2. About the user (as relevant to this work)
- Owner/manager of Heritage Design Center; non-technical.
- Works partly from their phone (Claude app → Code).
- Sends requests both directly and via another Claude chat (cross-session messages relaying Ben's review decisions).
- Uses Vercel (project `heritage-design-center`, team `hri-manage`), GitHub, HoneyBook (booking/forms), Sanity CMS (optional), Vercel Analytics.

## 3. Style & communication
- **Language:** English.
- **Tone:** Plain English, no jargon. Concise. Explain what changed and why in simple terms.
- **Reply length:** Short summary plus one clear next step. For dashboards (Vercel, GitHub), say exactly where to click.
- **Formatting:** Short headings/bullets; bold key actions; links as full URLs. PR references as markdown links with full URL.
- **Working style:** Build exactly what's asked; don't over-engineer or change unrelated code. Verify visually (Playwright screenshots desktop 1440 + phone 390; before/after pixel comparisons) before reporting. Flag any copy or facts Claude invented as "please confirm".
- **Avoid:** Changing the visual design or layout unless asked; inventing business facts (prices, policies, timelines); merging PRs.

## 4. Hard rules (word for word)
1. "fix and improve anything you can without changing how it look"
2. "Do not modify the website's visual design or layout." (from the SEO request)
3. "Don't merge it: I want to review the preview before anything goes live." / "Do not merge; Ben wants to review it in the preview first." / "still don't merge"
4. "those are placeholder review can you leave them for now" (testimonials stay as is)
5. From project `claude.md`: "The owner is non-technical. … use plain English (no jargon), keep it concise, and give one clear next step. For anything involving external dashboards (Vercel, Sanity), walk through exactly where to click. Build exactly what's asked — don't over-engineer or change unrelated code."
6. Git: develop and push only on branch `claude/beautiful-bardeen-sh0oue`. Never put model names in commits/PRs. Commit messages end with the session's Co-Authored-By / Claude-Session lines.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Used `https://heritagedesignctr.com` (no www) as canonical domain | Vercel's primary is `www.heritagedesignctr.com` (bare domain 307-redirects to it) → all canonicals/sitemap/JSON-LD now use www |
| 2 | Proposed replacing the placeholder testimonials | Leave them for now |
| 3 | Trade page "Who It's For": General contractors · Remodeling contractors · Custom home builders · Kitchen & bath installers | "Builders, Contractors, Custom home builders" |
| 4 | Main-menu label "Trade Partners" (wrapped to 2 lines) | Self-fix: main menu says "Trade"; footer keeps "Trade Partners" |

## 6. Decisions
| Decision | Why |
|---|---|
| Showroom is open: promo bar badge "Now Open", "Our showroom in Lacey is now open.", hero pill "Showroom Now Open!" | User confirmed showroom open |
| Removed empty "Showroom Tour · Video Coming Soon" box | No video exists |
| Canonical domain = `https://www.heritagedesignctr.com` | Matches Vercel primary domain |
| Unused images moved to `_unused-images/` (not deleted; excluded via `.vercelignore`) | Keep originals, shrink deploy (197 MB → 24 MB) |
| Real showroom photos replace project photos on Showroom page + homepage "Visit the Design Center" slider; Gallery keeps customer projects | User asked to use showroom photos where they improve the site |
| Trade page at `/trade`; Apply buttons → existing HoneyBook trade form | User/Ben request; keeps applications in HoneyBook |
| Existing "Become a partner" buttons (home hero card, homepage builders card, Process page) → `/trade` | Explain the deal before the form |
| Nav: 961–1279px uses hamburger; 1280–1679px smaller logo (88px) + tighter links | Logo was squashing / CTA clipping below ~1536px (pre-existing bug) |
| Ben confirmed trade copy items: 24-hour follow-up, billing flow (Heritage sends contractor selections + material quote; contractor bills client), trade pricing, "we keep you in the loop" | Ben's review |

## 7. Changed / rejected
- `heritagedesignctr.com` canonical → `www.heritagedesignctr.com`
- "Coming Soon" messaging → "Now Open"
- Showroom grid with one oversized "wide" tile (left empty gap) → even 3×2 grid of 6 real showroom photos
- Homepage hero `/assets/hero-bg.jpg` → `/hero-showroom.jpg`; Showroom page hero `/hero-bathroom-custom.jpg` → `/showroom-walnut-bar.jpg`
- Trade "Who It's For" list (4 items) → Builders · Contractors · Custom home builders
- ❌ Replacing placeholder testimonials (user: leave for now)
- ❌ "Property developers & investors" in Who It's For (not requested)
- ❌ Merging PR #1 (Ben reviews first)

## 8. Data & facts (exact)
| Item | Value |
|---|---|
| Business name | Heritage Design Center |
| Alternate names (JSON-LD, Claude-chosen, not yet confirmed) | "Heritage Design Center Kitchen & Bath Showroom", "Heritage Design Ctr" |
| Address | 8695 Martin Way E #101, Lacey, WA 98516 |
| Phone | (360) 557-3441 · `tel:+13605573441` |
| Email | showroom@heritagedesignctr.com |
| Hours | Mon – Fri: 9:00 AM – 5:30 PM · Sat: By appointment only · Sun: Closed |
| Site URL | https://www.heritagedesignctr.com |
| Facebook | https://www.facebook.com/profile.php?id=61596543436948 |
| Instagram | https://www.instagram.com/heritagedesignctr/ |
| Booking (HoneyBook) | https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7 |
| Get Started (HoneyBook) | https://10daykitchens.hbportal.co/public/69936e5e0e854c002ad50a5f |
| Trade form (HoneyBook) | https://10daykitchens.hbportal.co/public/69f50cd056cf56fd0dd4c172/1-form |
| HoneyBook widget PID | 698386a789407f0007b175e0 |
| Brand colors | charcoal `#0f0e0d`, gold `#c9a84c`, off-white `#f5f0e8` (CSS vars in `app/globals.css`) |
| Fonts | Cormorant Garamond (display), Jost (body) |
| Repo / branch | `HRIManage/Heritage-design-center` · `claude/beautiful-bardeen-sh0oue` · base `main` |
| PR | https://github.com/HRIManage/Heritage-design-center/pull/1 (open, clean, not merged) |
| Latest preview | https://heritage-design-center-e4fbmkdkb-hri-manage.vercel.app (head `9d76a2e`) |
| Branch preview (always latest) | https://heritage-design-center-git-claude-beautiful-b-eeb7cc-hri-manage.vercel.app |
| Vercel domains | `heritagedesignctr.com` → 307 → `www.heritagedesignctr.com` (Production); `heritage-design-center.vercel.app`; bare domain shows "DNS Change Recommended" |
| Next.js | 16.5.0 (upgraded from 16.2.4); `npm audit` 0 vulnerabilities |

## 9. People, terms & names
- **People:** Ben: reviews/approves changes in the preview before merging. 10 Day Kitchens: sister company (HoneyBook portal is under `10daykitchens`).
- **Terms & nicknames:** "trade partner" = builder/contractor without a showroom who brings clients to Heritage; Heritage designs and supplies, contractor bills the client.
- **Names in use:** `src/seo.tsx` (SITE_URL, SITE_NAME, SOCIAL_LINKS, JSON-LD, `JsonLd`, `breadcrumbJsonLd`, `ogImage`); `app/trade/`, `app/privacy/`; `public/og/{home,showroom,process,gallery,collections,trade}.jpg`; showroom photos `public/hero-showroom.jpg`, `showroom-reception.jpg`, `showroom-walnut-bar.jpg`, `showroom-showplace-kitchen.jpg`, `showroom-rustic-oak.jpg`, `showroom-rustic-oak-tall.jpg`; `npm test` = `tsc --noEmit`; project notes in `claude.md`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Privacy Policy `/privacy` | done | `app/privacy/` | Lists HoneyBook, Vercel, Google Maps |
| Speed (images, lazy load, cache headers) | done | `public/`, `next.config.ts` | Unused images in `_unused-images/` |
| SEO (WebSite + HomeAndConstructionBusiness JSON-LD on home, breadcrumbs, og:site_name, favicons, share images, www canonicals) | done | `src/seo.tsx`, route `layout.tsx` files | |
| Accessibility + bug fixes (inert mobile menu, skip link, `<main>`, reduced motion, mobile overflow) | done | `components/NavBar.tsx`, `app/layout.tsx`, `globals.css` | |
| Showroom-open text, social links, showroom photos | done | `PromoBar`, `HeroSection`, `SiteFooter`, `ShowroomExp`, `app/showroom/page.tsx` | |
| Builders & Trade Partners `/trade` | done, copy approved by Ben | `app/trade/page.tsx` | Menu "Trade", footer "Trade Partners" |
| Nav fit at laptop widths | done | end of `app/globals.css` | |
| PR #1 | awaiting Ben's review/merge | link in §8 | Do not merge |
| Vercel 307→308 + DNS change | not started (user action in Vercel) | Settings → Domains | |

## 11. Next steps
1. **Next action:** Ask whether Ben has reviewed the preview (https://heritage-design-center-git-claude-beautiful-b-eeb7cc-hri-manage.vercel.app) and has any changes; apply them on branch `claude/beautiful-bardeen-sh0oue`, push to PR #1, share the new preview link. Do not merge.
2. When approved, the user (not Claude) taps "Merge pull request" on GitHub.
3. Walk the user through Vercel → Settings → Domains: change `heritagedesignctr.com` redirect 307 → 308 (Permanent); fix "DNS Change Recommended" at the domain registrar.
4. After live: Google Search Console → URL Inspection on homepage → Request indexing.

## 12. Open questions ⚠️
- Which company is the domain registered with (needed to walk through the DNS fix)?
- Are the alternate names "Heritage Design Center Kitchen & Bath Showroom" / "Heritage Design Ctr" OK?
- Should the booking buttons keep using the 10 Day Kitchens HoneyBook portal? (unconfirmed)
- Other tools to list in the privacy policy (newsletter, ad tracking, CRM)? (unanswered)
- Top Knobs logo file still missing (shows as text).
- Real testimonials to replace the placeholders, when ready.
- Google Business Profile / Houzz links for footer + `sameAs`? (only Facebook & Instagram given)

## 13. Re-attach checklist
- Nothing to attach. All work, including the showroom photos, is committed on branch `claude/beautiful-bardeen-sh0oue` in `HRIManage/Heritage-design-center`; the new chat needs that repo attached.

---
<sub>Audit: 13/13 sections · 6 rules · 4 corrections · 22 data points · secrets removed: none found · generated by active-memory</sub>
