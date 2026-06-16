# ContextOS PRD Summary

ContextOS is a privacy-first personal AI copilot for work applications. It connects authorized user sources, indexes them into a personal knowledge layer, and helps users search, prepare for meetings, track decisions, and identify action items.

## MVP Sources

- Google Calendar for meetings, attendees, descriptions, and links.
- Gmail for email requests, follow-ups, and urgent context.
- Google Drive, Google Docs, and PDF uploads for design documents and specifications.
- Jira for tickets, blockers, ownership, status, and project metadata.
- GitHub for pull requests, issues, implementation activity, and review needs.
- Approved or manually uploaded meeting transcripts for summaries, decisions, risks, and action items.

## Core Capabilities

1. Universal search across connected sources using keyword, semantic, metadata, and permission filters.
2. Chat-based question answering that retrieves relevant context, states uncertainty, and includes source citations.
3. Pre-meeting briefs that combine calendar metadata, linked documents, Jira tickets, GitHub activity, previous meetings, open risks, and suggested questions.
4. Transcript intelligence for approved uploads, including summaries, decisions, action items, owners, deadlines, blockers, and timestamp references when available.
5. Personal knowledge graph relationships across people, projects, documents, meetings, tickets, pull requests, decisions, and action items.
6. Daily work brief with upcoming meetings, important messages, pending action items, open tickets, PRs needing review, and suggested priorities.

## Safety and Privacy Requirements

- ContextOS must not secretly record meetings or capture audio without permission.
- Users must explicitly authorize every connected source.
- Users must be able to disconnect sources and delete raw content, chunks, embeddings, decisions, and action items.
- Answers must only use authorized and retained sources.
- Risky actions, such as sending emails or changing Jira status, require explicit confirmation.

## Technical Direction

The product should use a modular architecture with a web application, connector services, asynchronous ingestion workers, normalization and chunking, embedding generation, hybrid retrieval, a personal knowledge graph, assistant orchestration, and observability.

A practical MVP stack is Next.js or static React-style frontend, Node.js/TypeScript backend, PostgreSQL with pgvector or a vector store, Redis or BullMQ for background processing, object storage for uploaded files, structured logging, and OpenTelemetry-ready instrumentation.
