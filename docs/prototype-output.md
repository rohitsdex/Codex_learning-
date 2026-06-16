# ContextOS Prototype Output

This document captures the expected output of the static ContextOS prototype for environments where a browser screenshot is unavailable.

## Page Header

- Product name: **ContextOS**
- Navigation links: **Daily brief**, **Meeting prep**, **Privacy**
- Eyebrow: **Privacy-first personal work memory**
- Main headline: **Search, prepare, remember, and act across your work apps.**
- Supporting copy: ContextOS connects Gmail, Calendar, Drive, PDFs, Jira, GitHub, and approved meeting transcripts into a cited AI copilot for engineers and knowledge workers.

## Ask-Anything Experience

Initial prompt:

```text
What is blocking Project Atlas?
```

Initial answer:

```text
Project Atlas is blocked by retry ownership and payment event idempotency.

I found a Jira blocker, a GitHub PR waiting on review, and a design-doc gap around DLQ replay ownership. Confidence is medium because no final transcript confirms the decision.
```

Initial citations:

- JIRA-182 — Retry behavior is marked blocked
- PR #431 — Kafka publishing review pending
- Retry Architecture Doc — DLQ owner is listed as TBD

## Supported MVP Sources

- Gmail: urgent asks and follow-ups
- Calendar: meeting context and attendees
- Drive/PDF: design docs and uploaded specs
- Jira: tickets, blockers, owners
- GitHub: pull requests, reviews, implementation
- Transcripts: approved meeting memory

## Daily Work Brief

Recommended focus:

1. Resolve JIRA-182 retry design questions.
2. Review PR #431 before the architecture review.
3. Draft a follow-up asking for DLQ replay ownership.

Pending action items:

- Confirm idempotency key strategy — owner: you
- Share observability checklist — owner: Priya
- Update payment retry doc — owner: Rahul

Tracked decisions:

- Use Kafka for payment status events.
- Do not auto-send external replies without approval.
- Manual transcript upload is MVP-safe.

## Meeting Prep Output

Meeting: **Payments Retry Design Review**

Brief:

```text
Purpose: align on retry, idempotency, failure recovery, and operational ownership for payments.
Related context: JIRA-182, PR #431, Retry Architecture Doc, prior transcript notes.
```

Suggested questions:

- How are retries made idempotent?
- What happens if Kafka publish succeeds but the database update fails?
- Who owns DLQ replay and auditability?

## Architecture Output

The prototype presents this backend pipeline:

```text
Connectors → Async ingestion → Normalize + chunk → Hybrid retrieval → Knowledge graph → Cited assistant
```

## Privacy and Safety Output

The privacy section displays:

- No covert recording.
- No risky actions without approval.
- Explicit connector authorization and disconnect controls.
- Deletion controls for raw files, chunks, embeddings, decisions, and action items.
- Answers only from authorized and retained sources.
- Assistant drafts actions but waits for confirmation before sending or changing work systems.
