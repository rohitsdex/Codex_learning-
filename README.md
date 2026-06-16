# ContextOS — Static Prototype

ContextOS is a personal AI copilot concept for searching, preparing, remembering, and acting across authorized work apps.

## Run the prototype

```bash
npm start
```

Open <http://localhost:4173> to view the static product prototype.

## Check the prototype

```bash
npm run check
```

The check verifies that required prototype files exist and that the page includes the core ContextOS product claims, supported sources, and safety boundary language.

## Output preview

The prototype renders a stakeholder-friendly ContextOS dashboard with these visible sections:

1. Hero section with the positioning statement: “Search, prepare, remember, and act across your work apps.”
2. Ask-anything input prefilled with “What is blocking Project Atlas?”
3. Cited answer card explaining the Project Atlas blocker with Jira, GitHub, and design-doc citations.
4. MVP source strip for Gmail, Calendar, Drive/PDF, Jira, GitHub, and approved transcripts.
5. Daily work brief with recommended focus, pending action items, and tracked decisions.
6. Payments Retry Design Review meeting brief with suggested technical questions.
7. Backend architecture pipeline from connectors through cited assistant output.
8. Privacy section emphasizing no covert recording and no risky actions without explicit approval.

A text-only walkthrough of the expected rendered output is available in [`docs/prototype-output.md`](docs/prototype-output.md).
