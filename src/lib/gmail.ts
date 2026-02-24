import type { GmailMessage } from './types';

function decodeBase64Url(str: string): string {
  if (!str) return '';
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  try {
    return decodeURIComponent(
      atob(s)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  } catch {
    try {
      return atob(s);
    } catch {
      return str;
    }
  }
}

function extractBody(payload: any): string {
  if (payload?.body?.data) return decodeBase64Url(payload.body.data);
  if (payload?.parts) {
    const textPart = payload.parts.find((p: any) => p.mimeType === 'text/plain');
    if (textPart?.body?.data) return decodeBase64Url(textPart.body.data);
    const htmlPart = payload.parts.find((p: any) => p.mimeType === 'text/html');
    if (htmlPart?.body?.data) return decodeBase64Url(htmlPart.body.data);
    for (const part of payload.parts) {
      const nested = extractBody(part);
      if (nested) return nested;
    }
  }
  return '';
}

function stripHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
}

function getHeader(headers: any[], name: string): string {
  return headers?.find((h: any) => h.name.toLowerCase() === name.toLowerCase())?.value || '';
}

export function extractFromName(from: string): string {
  const match = from.match(/^"?([^"<]+)"?\s*<?/);
  return match ? match[1].trim() : from.split('@')[0];
}

export function truncate(str: string, len = 200): string {
  if (!str) return '';
  const clean = str.replace(/\s+/g, ' ').trim();
  return clean.length > len ? clean.slice(0, len) + '…' : clean;
}

export function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d`;
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export async function fetchGmailMessages(
  accessToken: string,
  count: number = 20
): Promise<GmailMessage[]> {
  const listRes = await fetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=${count}`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (!listRes.ok) throw new Error('Failed to fetch emails. Please re-authenticate.');

  const listData = await listRes.json();
  const messages = listData.messages || [];

  const detailed = await Promise.all(
    messages.map(async (m: any) => {
      const res = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages/${m.id}?format=full`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      return res.json();
    })
  );

  return detailed.map((msg: any) => {
    const headers = msg.payload?.headers || [];
    const rawBody = extractBody(msg.payload);
    const body = stripHtml(rawBody);
    const from = getHeader(headers, 'From');

    return {
      id: msg.id,
      threadId: msg.threadId,
      subject: getHeader(headers, 'Subject') || '(No subject)',
      from,
      fromName: extractFromName(from),
      to: getHeader(headers, 'To'),
      date: getHeader(headers, 'Date'),
      timestamp: parseInt(msg.internalDate),
      snippet: msg.snippet,
      body,
      labels: msg.labelIds || [],
      isUnread: msg.labelIds?.includes('UNREAD'),
    };
  });
}

export async function fetchUserProfile(accessToken: string) {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error('Failed to fetch user info');
  return res.json();
}
