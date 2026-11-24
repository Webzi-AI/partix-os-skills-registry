---
name: financy
description: Reading the company's finances in Financy through the project's tools, read only - bank and card accounts, balances, transactions, categories, and connected business systems (invoicing documents, customers, receivables, payables, supplier bills, orders, inventory, general ledger, card clearing and card transactions). Use when a task asks about a bank balance, cash flow, expenses, income, an invoice or receipt, who owes us, what we owe suppliers, card payouts or a financial report.
---

# Financy (read only)

Financy gathers the company's bank and card data and its business systems (invoicing,
ERP, card clearing) in one place. Here it is **read only**: you answer questions and build
reports. Creating customers, drafts or documents is done in Financy by a person.

## How to reach it

- It is the app `financy` in the MCP server `tools`.
- Find a tool with `search` (namespace `financy`), read its input with `describe`, then
  `call` it, or write an `execute` program to page through results and sum them.
- A call's input is `{ accountId, input: { ... } }`. Take `accountId` from `search` or
  `describe` every time; never write one into a file or a skill.
- A big export goes to a file: call it from the shell with the skill `partix-os-tools`.

## Its tools, by job

**Bank and cards**
- `get_status`: how fresh each connection's data is (data-through date, consent expiry).
  Call it first.
- `list_connections`, `get_connection`: the bank and card connections.
- `list_accounts`, `get_account`: accounts with balances (CHECKING, CARD, LOAN, SAVINGS,
  SECURITY).
- `list_transactions`, `get_transaction`: transactions by dates, account, connection, type.
  `get_transaction` takes the `SK` key from the list, not the short `id`.
- `list_categories`: the category taxonomy (English and Hebrew) and the company's own ones.
- `list_providers`, `list_bank_branches`: reference data to resolve ids.

**Business systems**
- `list_integrations`, `get_integration`: the connected systems, their category
  (invoicing, erp, clearing) and freshness. Call it first; most tools below need one
  integration's id.
- Invoicing: `list_invoicing_documents`, `get_invoicing_document`,
  `list_invoicing_customers`, `get_receivables` (who owes us, aged).
- ERP: `get_payables` (what we owe suppliers, aged), `list_bills`, `list_suppliers`,
  `list_orders`, `list_inventory`, `list_ledger_balances`.
- Clearing: `list_clearing_settlements` (card payouts), `list_card_transactions`.

## Forbidden here

Never call these, even when asked:

- `create_customer`
- `create_integration_link`
- every `draft_*` tool (`draft_invoice`, `draft_invoice_receipt`, `draft_receipt`,
  `draft_credit_note`)
- every `issue_*` tool (`issue_tax_invoice`, `issue_invoice_receipt`, `issue_receipt`,
  `issue_credit_note`)

Asked to create a customer, connect a system or issue a document: say that a person does
it in Financy, and offer the numbers they need (from the read tools).

## When to use it, and when not

- Use it for the company's own money: balances, spending, income, invoices, debts, payouts.
- Not for public financial data about other companies: that is `firecrawl`.

## The usual workflow

1. Bank questions: `get_status`, then `list_accounts` or `list_transactions` with `from`
   and `to` (YYYY-MM-DD). Say the data-through date in the answer.
2. Business questions: `list_integrations`, pick the integration by category, then the
   tool for the question.
3. Page with `limit` and `cursor` until there is no next cursor before you total anything.
4. Report totals per currency, with the period and the source.

## Rules and pitfalls

- **Amounts are integers in minor units** (agorot, cents): divide by 100 to show them.
- **Never add amounts in different currencies** together. Report each currency apart.
- **Freshness**: data is only as new as its connection. A stale or expired connection:
  say so instead of presenting old numbers as today's.
- Financial data is the company's private data: put in files only what the task asks for,
  and never in commits, knowledge or public places.
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
