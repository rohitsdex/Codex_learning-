const answers = {
  atlas: {
    title: 'Project Atlas is blocked by retry ownership and payment event idempotency.',
    body: 'I found a Jira blocker, a GitHub PR waiting on review, and a design-doc gap around DLQ replay ownership. Confidence is medium because no final transcript confirms the decision.',
    citations: ['JIRA-182 — Retry behavior is marked blocked', 'PR #431 — Kafka publishing review pending', 'Retry Architecture Doc — DLQ owner is listed as TBD']
  },
  meeting: {
    title: 'Your next meeting needs alignment on ownership, failure modes, and launch criteria.',
    body: 'The strongest preparation path is to review the retry design, confirm the idempotency plan, and ask who owns replay operations after launch.',
    citations: ['Calendar — Payments Retry Design Review today', 'Drive — Retry Architecture Doc', 'Transcript — Previous concern about duplicate events']
  },
  actions: {
    title: 'You have three likely action items from the indexed context.',
    body: 'Confirm the idempotency key strategy, review PR #431, and send a follow-up question about DLQ replay ownership before the design review.',
    citations: ['Gmail — Rahul requested review', 'GitHub — PR #431 assigned reviewer', 'Meeting notes — Follow-up questions section']
  }
};

function renderAnswer(answer) {
  document.querySelector('#answer-title').textContent = answer.title;
  document.querySelector('#answer-body').textContent = answer.body;
  document.querySelector('#citations').innerHTML = answer.citations.map((citation) => `<li>${citation}</li>`).join('');
}

function classifyQuery(query) {
  const normalized = query.toLowerCase();
  if (normalized.includes('meeting') || normalized.includes('prepare')) return answers.meeting;
  if (normalized.includes('action') || normalized.includes('assigned')) return answers.actions;
  return answers.atlas;
}

document.querySelector('#ask-form').addEventListener('submit', (event) => {
  event.preventDefault();
  renderAnswer(classifyQuery(document.querySelector('#ask-input').value));
});

document.querySelectorAll('[data-question]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#ask-input').value = button.dataset.question;
    renderAnswer(answers.meeting);
    document.querySelector('.answer-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

renderAnswer(answers.atlas);
