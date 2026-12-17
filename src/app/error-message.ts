export function errorMessage(err: any): string {
  const body = err?.error;
  if (typeof body === 'string') return body;
  if (body?.errors) return (Object.values(body.errors).flat() as string[]).join(' ');
  if (body?.title) return body.title;
  return 'Request failed.';
}
