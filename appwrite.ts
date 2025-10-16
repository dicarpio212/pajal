import { Client, Account, Databases, Storage, ID, Query } from "appwrite";

// ================== Appwrite Configuration ==================

// Appwrite endpoint dan project ID kamu (cek di Appwrite Console → Settings)
const APPWRITE_ENDPOINT = "https://cloud.appwrite.io/v1";
const APPWRITE_PROJECT_ID = "68ef9f1000305edffab9";

// ID database utama (cek di Appwrite Console → Databases)
export const APPWRITE_DATABASE_ID = "pajal_db";

// ================== Collection & Bucket IDs ==================

// Collections
export const USERS_COLLECTION_ID = "users";
export const CLASSES_COLLECTION_ID = "classes";
export const NOTIFICATIONS_COLLECTION_ID = "notifications";
export const PREFERENCES_COLLECTION_ID = "user_preferences";

// Bucket (untuk gambar profil)
export const PROFILE_PIC_BUCKET_ID = "profile_pics";

// ================== Client Setup ==================
const client = new Client();

client
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);

// ================== Export Instances ==================
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export { ID, Query };

// =======================================================
// ⚠️ Catatan:
// File ini hanya perlu dibuat satu kali di root proyek,
// lalu diimport di file lain, misalnya di App.tsx:
// 
// import { account, databases, ID } from "./appwrite";
// =======================================================
