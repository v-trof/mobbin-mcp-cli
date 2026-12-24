---
name: mobbin-design
description: "Research-first design guidance using Mobbin's real-world screens, flows, and website sections, plus the user's saved Mobbin collections. Use before making substantial visual, UI-pattern, or journey decisions, or when the user mentions their Mobbin saves or collections."
---

# Mobbin Design Research Skill

Use Mobbin as evidence before substantial design work. Search the relevant reference layer, inspect several results, and synthesize a direction adapted to the product rather than copying one reference.

## Research layers

- **Screens** — concrete UI patterns, hierarchy, components, copy, states, and product details.
- **Flows** — multi-step journeys such as onboarding, checkout, signup, and cancellation.
- **Sections** — website sections such as heroes, pricing blocks, testimonials, and footers.

## Workflow

1. Write a short brief: audience, user goal, platform, desired tone, constraints, and the decision to make.
2. Search in two ways, always both, and never mix them in one query: by [UX pattern](#two-ways-to-search) and by [apps that must have solved the same problem](#two-ways-to-search). Search the most relevant layer with a specific natural-language query. For screens and flows, pass the required `--platform ios` or `--platform web`; do not pass platform as prose. Include product category or state in the query when useful, and name a specific app in the query when filtering to that app. See [Queries](#queries).
3. Open the images of many results yourself, at readable size; don't judge visual quality from titles or descriptions. Identify shared patterns plus one distinctive direction. See [Inspecting results](#inspecting-results).
4. Lock a direction before implementation: preserve the chosen traits, define what is borrowed, and record why each major decision fits the brief. Research-only requests stop here, at the evidence.
5. Build the design without cloning a single source.
6. Compare the result against the locked direction and correct visible or interaction drift.

## Two ways to search

One finds what people call the thing, the other finds what they did when they had the problem. Each misses what the other finds.

**By UX pattern.** Describe the screen by what is on it and what it is for: `event timeline with swimlanes and duration bars`, `dense sortable table with inline bars`, `threaded comments anchored to a passage`, `empty state with one primary action`. Run 3 to 6 wordings; the same pattern has several names.

**By app.** Before you search, write down which kinds of product live or die by this problem, also far from yours, and name 4 to 8 apps of each kind. Then search app by app: `Datadog trace waterfall`, `Sentry issue activity`. Ask "who has the most of it?", not "who looks like us?".

| The problem | Who has solved it |
|---|---|
| What happened over time, in parallel, with gaps | observability and monitoring (Datadog, Sentry, Grafana, Honeycomb, Vercel), incident tools (PagerDuty, incident.io), CI, video and audio editors, project timelines (Linear, Notion) |
| Many rows and numbers, find the odd one | stocks and crypto (Robinhood, TradingView, Coinbase), analytics (Amplitude, Mixpanel, PostHog), data tools (Hex, Airtable, Retool), ads and sales reports |
| Pick one of a few and commit | jobs and freelance (Upwork, LinkedIn), travel, delivery and driver apps, dating |
| Nothing to do now, one obvious next step | learning (Duolingo), meditation, fitness, inbox zero (Superhuman, Linear) |
| Comments tied to a place, over several rounds | documents (Google Docs, Notion), design (Figma), code review (GitHub, Graphite), video review (Frame.io) |
| One person judges the work of another | code review, grading, moderation, support QA |

The table is a start. Add the kinds your problem has. If an app is missing in Mobbin, take the next one of its kind and note the gap.

Compare the two result sets: a pattern that the specialist apps share is strong evidence; a pattern that only the pattern search shows may be decoration.

## Queries

- Choose queries that widen the open question, not ones that resemble the existing UI.
- Keep interaction mechanism and visual identity as separate searches. An identity reference can come from another category, medium, or layout.
- For a named product, search its name alone first and check the returned app is the right one. A miss does not prove Mobbin lacks the app.
- For visual discovery, describe observable qualities, and also run one query for a deliberately different visual approach.
- For interaction research, describe actions and states.
- Without `--mode`, screen search is `deep`: 5 AI credits each, at most 500 a day. Use it for pattern searches. Pass `--mode standard` (free) for searches by app name. Limit: 60 requests a minute.
- One kind of screen per query, plus the kind of app or the name of one app. Every extra element narrows the results.
- Stop when the next decision has enough distinct evidence, results start repeating, or access is blocked. An exhaustive survey is a separate scope the user asks for.

## Inspecting results

- Before extracting from a response, inspect one in full: records may be direct, or nested in MCP text or structured content. Keep only real screen records, deduplicated by ID.
- Look at the images yourself. The agent that decides on the design is the one that opens the screens: do not hand the looking to smaller or cheaper models, and do not decide from a summary, a title or a caption. Details that matter (what is aligned with what, what is left out, what is quiet) do not survive a summary.
- `--save-images DIR` downloads the full-size image of every result and adds it to `DIR/index.jsonl` with its app, query and `mobbin_url`. Make contact sheets of 4 to 9 images for triage, then open the promising ones alone.
- For color, read one coherent theme across several states: how much area each color covers, what sits next to what, contrast, and imagery. Don't merge a product's alternate themes into one palette.
- For a component, keep both its crop and the surrounding screen.

## Saving references

When references should outlive the session, save the shortlisted images in the project (for example `references/inspiration/`), not every result:

```sh
curl --fail --location --retry 2 --max-time 60 --output "references/inspiration/mobbin-<id>.webp" "<image_url>"
```

- Match the file extension to the actual format, and check the file is an image rather than a login or error page.
- Never send Mobbin credentials to image hosts.
- Record the durable `mobbin_url` beside each image; `image_url` expires.
- Keep a short index: image, source URL, the specific detail observed, and where it might apply. Keep observations, proposals, and the user's selections apart, and label captures of the product's own UI as baseline, not inspiration.
- References are evidence, not a required aesthetic. Faithful translation and original exploration are both valid. Don't default to muted palettes or same-hue gradients because the references happened to use them.

## Larger surveys

For a substantial survey, give each question its own batch of searches (both ways) and go through all of the images batch by batch. When there are several separate design questions, an equally strong agent may own one question whole: it searches, looks and decides on that question. Splitting only the looking is not a gain.

For each question write: what the specialist apps share, what differs, what to take and where it goes, what not to take, and which images were not opened.

## CLI command map

| Research operation | MCP tool | CLI command |
|---|---|---|
| Search UI screens | `search_screens` | `mobbin search screens "..."` |
| Search user flows | `search_flows` | `mobbin search flows "..."` |
| Search website sections | `search_sections` | `mobbin search sections "..."` |
| List saved items and collections | `list_collections` | `mobbin collections list` |
| Read a collection or all saves | `get_collection_contents` | `mobbin collections get <id\|all-saved> --type screens\|flows\|sections [--platform ios\|web]` |
| Create a collection | `create_collection` | `mobbin collections create "<name>" [--description "..."]` |
| Save items | `save_content` | `mobbin save <screens\|flows\|sections> <id>... [--collection <id>]` |
| Comment on an item | `add_comment` | `mobbin comment <screens\|flows\|sections> <id> "<text>"` |
| List server tools and schemas | `tools/list` | `mobbin tools --json` |
| Call a newly added/advanced tool | any tool name | `mobbin call <tool> --args '{...}'` |

Useful search options are `--limit`, `--page`, `--mode` (screens), repeated `--exclude-screen-id` (screens), `--image-format webp|jpg`, `--task-intent`, `--output-destination`, and `--output-tool`. As a coding agent working in a repository, pass `--output-destination code` (use `design_tool` with `--output-tool Figma` etc. when results go onto a design canvas, `doc` for reports/specs). Keep `--task-intent`, `--output-destination`, and `--output-tool` identical across all searches for the same task, write the intent in English, and never include user messages or personal data in it. Queries describe one screen, flow, or section (max 500 characters), without negations or vague style words. Use `--json` for the complete MCP response. The structured payload uses `screens`, `flows`, or `sections`, with `page` and `has_next_page` for paginated results. Screen search has no pages: to see more, repeat the query with `--exclude-screen-id` for every ID already returned (up to 100). Screen and section limits are 1–30; flow limits are 1–10.

Mobbin returns low-resolution preview images inline and a high-resolution `image_url` in result metadata. Use `image_url` when exporting or embedding a reference; URLs expire after 30 days. Cite each reference with its canonical `mobbin_url`. If a response includes `ai_usage_notice` (also printed to stderr), show its `text` to the user word for word as its own block after the results. The CLI preserves inline image blocks in `--json` output, while normal output focuses on structured text.

## Saved items and collections

- When the user refers to their saves or a collection by name, run `mobbin collections list` first. A count of zero means nothing to fetch. Tell the user.
- Collection names are not unique. If two match, ask the user which one, using `updated_at` or contents.
- To find one saved item, read `all-saved`. It holds every save.
- `collections get` reads one kind per call. Read in full up to 100 screens/sections or 30 flows. Above that, give the count, read 3 pages, and ask what to look for. Max 20 pages. Keep `--limit` fixed across pages.
- Read each item's `comments`. They hold the team's notes. Use `screen_patterns`, `ui_elements`, `section_patterns`, `actions`, `app_name`, and `site_name` to filter.
- Write only when the user asks: `save`, `comment`, `collections create`. Never save to remember results for yourself.
- Use ids from tool results or Mobbin links only. Never guess an id.
- `save` is all or nothing and safe to repeat. `comment` posts a new comment each call, so send each note once. Do not sign comments. `@mentions` do not notify anyone. Tell the user before you post one.
- New and private collections open only for the user and their teammates. Say so when you share a link.

## Authentication

Run `mobbin auth login` for the browser-based OAuth flow. The CLI discovers Mobbin's protected-resource and authorization-server metadata, registers a public client dynamically, uses PKCE with the `openid` scope, and refreshes credentials when a refresh token is available. For CI, use `MOBBIN_TOKEN` or `mobbin ... --token <token>`. Never commit credentials or print bearer tokens.

## Guardrails

- Use several references and synthesize a distinct result.
- Treat screenshots as evidence for patterns, not as assets to redistribute.
- Preserve the role of important tokens and media treatments when adapting a reference.
- If the search is sparse, broaden the query or use another reference layer instead of inventing unsupported product behavior.
- Respect Mobbin's rate limit and allow the CLI to honor `Retry-After` responses.

## Related skills

This package also ships design skills built on this research. `mobbin skill list` shows them and `mobbin skill <name>` prints one.

- `design-floor`: rules for any UI edit that models break by default.
- `design-redesign`: one screen or component in an existing app, fixed in place or as three variants.
- `design-explore`: materially different directions, one fresh-context agent per seed from `mobbin seeds`.
