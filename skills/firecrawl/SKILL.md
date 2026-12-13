---
name: firecrawl
description: Getting data from the web with Firecrawl through the project's tools - web search, scraping a page, mapping or crawling a site, parsing a PDF or document, multi-site research, browser interaction, code/legal/paper search, job postings, people and company lookup and enrichment, page monitors and credit usage. Use when a task needs to search the web, scrape or crawl a website, read a URL or a document, research companies or people, find jobs, or watch a page for changes.
---

# Firecrawl

Firecrawl reads the web for you: search results, the content of a page, every URL of a
site, structured data assembled across sites, and curated data sources. Every call spends
Firecrawl credits; pick the cheapest tool that answers the task.

## How to reach it

- It is the app `firecrawl` in the MCP server `tools`.
- Find a tool with `search` (namespace `firecrawl`), read its input with `describe`, then
  `call` it, or write an `execute` program when one result feeds the next call.
- A call's input is `{ accountId, input: { ... } }`. Take `accountId` from `search` every
  time; never write one into a file or a skill.
- A big answer (a crawl, a long page, a dataset) goes to a file: call it from the shell with
  the skill `spacework-tools`, then read the file.

## Its tools, by job

**Find and read**
- `firecrawl_search`: web search with operators (`site:`, quotes, `-term`), optional
  categories `research`, `pdf`, `developer`, `gov`. Start here when you do not know the URL.
- `firecrawl_scrape`: one known URL as markdown, HTML, links, a screenshot, branding or a
  targeted answer.
- `firecrawl_parse`: one document (PDF, Word, spreadsheet…) to markdown, a summary or JSON.
- `firecrawl_map`: the list of URLs of one site, without their content.
- `firecrawl_crawl` / `firecrawl_check_crawl_status`: many pages of one site, bounded.
- `firecrawl_agent` / `firecrawl_agent_status` / `firecrawl_agent_activity`: research across
  several unknown sites that returns structured JSON (a job; poll its status).
- `firecrawl_interact` / `firecrawl_interact_stop`: a live browser session to click, fill
  forms or run code on a page; always stop the session when done.

**Special indexes**
- `firecrawl_developer_search`: public repositories, issues, pull requests and docs.
- `firecrawl_gov_search`: US statutes, regulations, court opinions.
- `firecrawl_research_search_papers`, `firecrawl_research_inspect_paper`,
  `firecrawl_research_read_paper`, `firecrawl_research_related_papers`,
  `firecrawl_research_lookup_protein`: scientific papers and proteins.
- `alexandria_library_search` / `alexandria_library_read`, `firecrawl_provider_directory`,
  `firecrawl_recommended_providers`: the Alexandria library of typed, sourced data providers.

**People, companies, jobs**
- `people_company_enrich`: a person or company you can name (name with company or domain,
  LinkedIn URL, email) to a profile, firmographics or contact fields.
- `people_company_search`: find people or companies you do not know yet, by filters.
- `jobs_search`: job postings by role and place, and whether a posting is still open.

**Monitors** (recurring checks that compare a page, crawl or search with the last run)
- Read: `firecrawl_monitor_list`, `firecrawl_monitor_get`, `firecrawl_monitor_checks`,
  `firecrawl_monitor_check`.
- Change: `firecrawl_monitor_create`, `firecrawl_monitor_update`, `firecrawl_monitor_run`,
  `firecrawl_monitor_delete`.

**Account**
- `firecrawl_credit_usage`: credits left in the billing period, or what was spent on what.
- `firecrawl_usage_dashboard`: opens Firecrawl's sidebar view; not needed by agents.
- `firecrawl_feedback`, `firecrawl_search_feedback`: report a wrong or missing result.

## When to use it, and when not

- Use it for anything on the open web: facts that may have changed, a page's content, a
  site's structure, research, leads.
- Not for UI components or design inspiration: those are `cue-components`, `jiro-build`,
  `landingfolio` and `reui`. Not for the company's money: `financy`.
- To look at the project's own app, use the machine's browser, not Firecrawl.

## The usual workflow

1. Plan the calls the task needs, cheapest first, and check `firecrawl_credit_usage`
   (free).
2. **Ask a person** with the plan, its rough cost in credits and the credits left. Run
   nothing that spends credits before they agreed; their agreement covers that plan, not
   more.
3. Unknown URL: `firecrawl_search`. Known URL: `firecrawl_scrape`. A document:
   `firecrawl_parse`.
4. Need the pages of one site: `firecrawl_map` first and pick the URLs, then
   `firecrawl_scrape` them, or `firecrawl_crawl` with `limit`, `includePaths` and
   `maxDiscoveryDepth` set.
5. The answer spans several unknown sites: `firecrawl_agent` with a `prompt`, a JSON
   `schema` and `maxCredits`; read `firecrawl_agent_status` until `completed` or `failed`.
6. The plan has to grow (more pages, another tool): ask again before you spend more.
7. Keep the sources (URLs) with what you report.

## Rules and pitfalls

- **Cheapest first**: search or scrape before map, map before crawl, crawl before agent.
- **Bound every crawl** with `limit` (and paths or depth). Never crawl a whole domain
  "to see what is there".
- **No credits spent without a person's agreement.** Every call that spends credits
  (search, scrape, map, parse, crawl, agent, interact, the special indexes, enrichment,
  people and jobs search) runs only after a person agreed to the plan and its rough cost.
  Free reads need no agreement: `firecrawl_credit_usage`, the status tools
  (`firecrawl_check_crawl_status`, `firecrawl_agent_status`, `firecrawl_agent_activity`)
  and reading monitors.
- **Monitors**: create, update, run or delete one only after a person agreed to it. A
  monitor runs on a schedule and keeps spending; deleting one cannot be undone.
- **Personal data** from `people_company_enrich` or `people_company_search` is used only for
  the task at hand: never write it into files, commits or knowledge. Ask for `mobile` only
  when a phone number is truly needed; it is the costliest field. An email with
  `employer_mismatch` is unconfirmed.
- Never call `firecrawl_save_skill`: our skills live in the skills registry, not in
  Firecrawl.
- Stop every `firecrawl_interact` session with `firecrawl_interact_stop`.
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
