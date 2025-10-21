import { auth } from '@clerk/nextjs/server';

export type GetTokenOpts = { template?: string };

export async function getToken(opts?: GetTokenOpts) {
  const { getToken: clerkGetToken } = await auth();
  return (await clerkGetToken(opts)) ?? null;
}
