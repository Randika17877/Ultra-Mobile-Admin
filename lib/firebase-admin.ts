import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { getStorage } from "firebase-admin/storage";
import { getMessaging } from "firebase-admin/messaging";
import fs from "fs";
import path from "path";

if (!getApps().length) {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const serviceAccountPath = path.join(process.cwd(), "service-account.json");

  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    initializeApp({
      credential: cert(serviceAccount),
      projectId: "ultra-mobile-652ff",
      storageBucket: "ultra-mobile-652ff.firebasestorage.app",
    });
  } else if (projectId && clientEmail && privateKey) {
    initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
      projectId,
      storageBucket: `${projectId}.firebasestorage.app`,
    });
  } else if (fs.existsSync(serviceAccountPath)) {
    initializeApp({
      credential: cert(serviceAccountPath),
      projectId: "ultra-mobile-652ff",
      storageBucket: "ultra-mobile-652ff.firebasestorage.app",
    });
  }
}

const isInitialized = getApps().length > 0;

export const adminDb = isInitialized
  ? getFirestore()
  : (null as unknown as ReturnType<typeof getFirestore>);
export const adminAuth = isInitialized
  ? getAuth()
  : (null as unknown as ReturnType<typeof getAuth>);
export const adminStorage = isInitialized
  ? getStorage()
  : (null as unknown as ReturnType<typeof getStorage>);
export const adminMessaging = isInitialized
  ? getMessaging()
  : (null as unknown as ReturnType<typeof getMessaging>);
