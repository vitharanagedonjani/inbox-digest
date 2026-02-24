import type { GmailMessage, EmailSummary } from './types';
import { truncate } from './gmail';

const API_URL = '/api/summarize';

export async function summarizeAllEmails(
  emails: GmailMessage[]
): Promise<Record<string, EmailSummary>> {
  const emailDigest = emails
    .map(
      (e) =>
        `<email id="${e.id}">
FROM: ${e.fromName}
SUBJECT: ${e.subject}
DATE: ${e.date}
BODY: ${truncate(e.body, 400)}
</email>`
    )
    .join('\n\n');

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: `You are an email triage assistant. Analyze these emails and return ONLY valid JSON (no markdown, no backticks, no explanation). Return an array of objects:
- "id": the email id attribute
- "summary": a concise 1-2 sentence summary
- "category": one of "urgent", "action", "info", "social", "promo", "other"
- "priority": 1 (highest) to 5 (lowest)

Emails:
${emailDigest}

Return ONLY the JSON array.`,
    }),
  });

  if (!res.ok) throw new Error('Summarization failed');

  const data = await res.json();
  const summaryMap: Record<string, EmailSummary> = {};
  (data.results as EmailSummary[]).forEach((s) => {
    summaryMap[s.id] = s;
  });
  return summaryMap;
}

export async function summarizeSingleEmail(
  email: GmailMessage
): Promise<EmailSummary> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: `Summarize this email in 1-2 sentences. Categorize as one of: urgent, action, info, social, promo, other. Rate priority 1-5 (1=highest). Return ONLY valid JSON: { "summary": "...", "category": "...", "priority": N }

FROM: ${email.fromName}
SUBJECT: ${email.subject}
DATE: ${email.date}
BODY: ${truncate(email.body, 800)}`,
    }),
  });

  if (!res.ok) throw new Error('Summarization failed');

  const data = await res.json();
  return { id: email.id, ...data.results };
}
