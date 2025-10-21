export type GetTokenOpts = { template?: string };

export async function getToken(opts?: GetTokenOpts): Promise<string | null> {
  const clerk = (globalThis as any).Clerk;
  if (!clerk) return null;
  if (!clerk.loaded) await clerk.load();
  return (await clerk.session?.getToken(opts)) ?? null;
}
