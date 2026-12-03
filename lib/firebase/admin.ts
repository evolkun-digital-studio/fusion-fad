import "server-only";

import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

export function getFirebaseAdminAuth() {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId) {
    throw new Error("Firebase project ID is not configured.");
  }
  if (Boolean(clientEmail) !== Boolean(privateKey)) {
    throw new Error("Firebase Admin credentials are incomplete. Set both the client email and private key.");
  }

  const app = getApps().length
    ? getApp()
    : initializeApp({
        projectId,
        // ID-token verification uses Google's public certificates. Credentials are
        // only needed for privileged Auth API calls, such as managing users.
        ...(clientEmail && privateKey ? { credential: cert({ projectId, clientEmail, privateKey }) } : {}),
      });

  return getAuth(app);
}

