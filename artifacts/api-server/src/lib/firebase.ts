import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

if (!getApps().length) {
  initializeApp({
    projectId: "soulmate-9d2e0"
  });
}

export const adminAuth = getAuth();
