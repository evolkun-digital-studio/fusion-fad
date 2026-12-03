import "server-only";

import type { DecodedIdToken } from "firebase-admin/auth";
import { getFirebaseAdminAuth } from "@/lib/firebase/admin";
import { DatabaseUnavailableError } from "@/lib/errors";

export async function requireUser(request: Request): Promise<DecodedIdToken> {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) throw new Error("UNAUTHORIZED");

  try {
    return await getFirebaseAdminAuth().verifyIdToken(authorization.slice(7));
  } catch {
    throw new Error("UNAUTHORIZED");
  }
}

export function authError(error: unknown) {
  if (error instanceof Error && error.message === "UNAUTHORIZED") {
    return Response.json({ error: "Please sign in with Google." }, { status: 401 });
  }
  console.error(error);
  if (error instanceof DatabaseUnavailableError) {
    return Response.json({ error: "Account services are temporarily unavailable. Please try again later." }, { status: 503 });
  }
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}

