// Sync verified contact form leads into self-hosted Twenty CRM (admin.mohammadrony.com)

export function isTwentyConfigured(): boolean {
  return Boolean(process.env.TWENTY_API_URL && process.env.TWENTY_API_KEY);
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { firstName: parts[0] || 'Contact', lastName: '' };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

export async function pushLeadToTwenty(input: {
  name: string;
  email: string;
  company: string;
  message: string;
}): Promise<boolean> {
  const baseUrl = process.env.TWENTY_API_URL?.replace(/\/+$/, '');
  const apiKey = process.env.TWENTY_API_KEY;
  if (!baseUrl || !apiKey) return false;

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };

  const { firstName, lastName } = splitName(input.name);

  // 1. Create Person record in Twenty CRM
  const personRes = await fetch(`${baseUrl}/rest/people`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: { firstName, lastName },
      emails: { primaryEmail: input.email },
      jobTitle: input.company ? `Contact at ${input.company}` : 'Website Inquiry',
    }),
  });

  if (!personRes.ok) {
    throw new Error(`Twenty /rest/people failed with HTTP ${personRes.status}`);
  }

  const personData = (await personRes.json()) as {
    data?: { createPerson?: { id?: string } };
  };
  const personId = personData?.data?.createPerson?.id;

  // 2. Create Note with the inquiry details
  const noteBody = [
    `Source: mohammadrony.com/contact`,
    input.company ? `Company: ${input.company}` : '',
    `Email: ${input.email}`,
    '',
    input.message,
  ]
    .filter(Boolean)
    .join('\n');

  const noteRes = await fetch(`${baseUrl}/rest/notes`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      title: `Website Inquiry: ${input.name}`,
      bodyV2: { markdown: noteBody },
    }),
  });

  if (!noteRes.ok) {
    return true;
  }

  const noteData = (await noteRes.json()) as {
    data?: { createNote?: { id?: string } };
  };
  const noteId = noteData?.data?.createNote?.id;

  // 3. Link Note to Person when both IDs are returned
  if (personId && noteId) {
    await fetch(`${baseUrl}/rest/noteTargets`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        noteId,
        personId,
      }),
    });
  }

  return true;
}
