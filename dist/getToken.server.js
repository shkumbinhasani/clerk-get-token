// src/getToken.server.ts
import { auth } from "@clerk/nextjs/server";
async function getToken(opts) {
  const { getToken: clerkGetToken } = await auth();
  return await clerkGetToken(opts) ?? null;
}
export {
  getToken
};
